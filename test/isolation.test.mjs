import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dsh } from '../modules/mail/runtime.mjs';
import { createToolAccess } from '../modules/mail/tool-access.mjs';
import { apply as host } from '../index.mjs';

const { Context } = await dsh('@deepseek-ai/cordis');
const { ToolsService, defineTool } = await dsh('@deepseek-ai/dsh-tools');
const { createScope, bindScopeParent, scopeOf, scopeParentOf } = await dsh('@deepseek-ai/dsh-scope');
const native = await dsh('@deepseek-ai/dsh-tool-registry-native');
const { parse } = await dsh('yaml');
const [root, work, personal] = parse(readFileSync(new URL('../cordis.patch.yml', import.meta.url), 'utf8'))[0].insert;

// Never open the profile's storage, mail transport, or HTTP routes in these tests.
function memoryDomain(spec) {
  let value = structuredClone(spec.global?.initial);
  const tables = new Map();
  return {
    global: { get: () => value, set: async v => { value = v; } },
    table(name) {
      if (!tables.has(name)) {
        const data = new Map();
        tables.set(name, { get: k => data.get(k), entries: () => data.entries(), values: () => data.values(),
          put: async (k, v) => data.set(k, v), delete: async k => data.delete(k) });
      }
      return tables.get(name);
    },
    async close() {},
  };
}

async function fixture(t, options = {}) {
  const ctx = new Context(), ids = new Map(), routes = [];
  ctx.provide('systemPrompt', { tools() {} });
  ctx.provide('storageDomain', { open: memoryDomain });
  ctx.provide('webServer', { register(row) { routes.push(row.path); return () => {}; } });
  ctx.provide('connection', {});
  ctx.provide('agentPresets', { composedPreset(c) { return ids.get(scopeParentOf(scopeOf(c))); } });
  new ToolsService(ctx);
  native.apply(ctx, {});
  const hostScope = createScope(ctx, {});
  t.after(() => hostScope.dispose());
  await host(hostScope.ctx, { ...root.config, backup: { enabled: false }, notifications: { enabled: false }, ...options });
  assert.equal(routes.length, 6);
  assert.deepEqual(hostScope.ctx.tools.getAll(), []);
  assert.deepEqual(ctx.tools.getAll(), []);
  const unrelated = name => defineTool({ name, description: 'unrelated', parameters: {},
    output: { schema: { type: 'string' }, render: () => [] }, async execute() { return 'ok'; } });
  ctx.tools.register(unrelated('bash'));
  function agent(parent) {
    const a = {}, scope = createScope(ctx, a);
    a.ctx = scope.ctx;
    if (parent) bindScopeParent(a, parent);
    t.after(() => scope.dispose());
    return a;
  }
  async function mount(row) {
    const key = {}, scope = createScope(ctx, key);
    ids.set(key, row.config.id);
    t.after(() => scope.dispose());
    for (const plugin of row.config.plugins) {
      if (plugin.id === 'tool-registry-native') native.apply(scope.ctx, native.Config(plugin.config));
      else if (plugin.name.startsWith(`${root.name}/`)) {
        const mod = await import(plugin.name);
        for (const dep of mod.inject) assert.ok(scope.ctx.get(dep), `missing ${dep}`);
        const fiber = scope.ctx.plugin(mod, plugin.config);
        await fiber.await();
      } else assert.ok(['compaction', 'persona', 'time-context'].includes(plugin.id), plugin.id);
    }
    const a = agent(key);
    a.ctx.tools.register(unrelated('late_registration'));
    return a;
  }
  return { ctx, agent, mount, names: a => ctx.tools.getAll(a).map(tool => tool.name).sort() };
}

test('host has no workspace tools; native preset scopes expose exactly 24 and 39, even after late registration', async t => {
  const { ctx, mount, agent, names } = await fixture(t);
  const w = await mount(work), p = await mount(personal), other = agent();
  const get = (a, name) => ctx.tools.get(name, a);
  assert.deepEqual(names(other), ['bash']);
  for (const [a, b, row, count] of [[w, p, work, 24], [p, w, personal, 39]]) {
    const allow = row.config.plugins.find(r => r.id === 'tool-registry-native').config.allow;
    assert.equal(names(a).length, count);
    assert.deepEqual(names(a), [...allow].sort());
    for (const name of names(a)) {
      assert.equal(get(b, name), undefined);
      assert.equal(get(other, name), undefined);
      for (const caller of [b, other, undefined]) await assert.rejects(get(a, name).execute({}, { agent: caller }), /无权/);
    }
  }
  assert.equal(names(p).filter(n => n.includes('ledger')).length, 15);
  assert.equal(names(w).filter(n => n.includes('ledger')).length, 0);
  const options = await get(p, 'ledger_options').execute({}, { agent: p });
  assert.ok(options.expense_categories.length > 0);
  for (const [a, space] of [[w, 'work'], [p, 'personal']]) {
    const list = await get(a, `notes_${space}`).execute({ action: 'list' }, { agent: a });
    assert.notEqual(list.ok, false);
    await get(a, `${space}_mail_accounts`).execute({}, { agent: a });
  }
});

test('mail settings can narrow a mode but not assign a different mode', async t => {
  const { mount, names } = await fixture(t, { personalMail: { presets: ['standard', 'work-mode'] },
    workMail: { presets: ['work-mode', 'standard'], enabledTools: ['list'] } });
  assert.deepEqual(names(await mount(personal)).filter(n => n.includes('_mail_')), []);
  assert.deepEqual(names(await mount(work)).filter(n => n.includes('_mail_')), ['work_mail_list']);
  const access = createToolAccess({ fiber: { entry: {} }, configEditor: { configuration: () => [] },
    agentPresets: { list: () => [{id:'work-mode'}, {id:'standard'}] } }, root.config);
  const state = await access.toolAccess();
  assert.deepEqual(state.presets.map(r => r.id), ['work-mode']);
  assert.deepEqual(state.personal, []);
  for (const id of ['personal-mode', 'standard', 'custom']) {
    assert.equal((await access.saveToolAccess({ personal: [], work: [id] })).error.code, 'INVALID_PRESET');
  }
});
