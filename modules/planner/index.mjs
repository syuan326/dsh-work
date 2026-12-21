import z from 'zod';
import { createPlannerCore } from './core.mjs';
import { createUiHandler } from './ui-api.mjs';
import { toolDefinition } from './tools.mjs';

export const name = 'split-planner';
export const inject = ['storageDomain', 'connection', 'webServer'];

export async function apply(ctx, { timezone = 'Asia/Shanghai' } = {}) {
  new Intl.DateTimeFormat('en', { timeZone: timezone });
  const domains = [];
  const stores = {};
  let core;
  ctx.effect(() => async () => { await core?.close(); await Promise.all(domains.map(domain => domain.close())); });
  for (const scope of ['work', 'personal']) {
    const domain = await ctx.storageDomain.open({
      name: `split_planner_${scope}`, version: 1, layout: 'per-record',
      tables: {
        events: { valueSchema: z.object({ id: z.string(), version: z.number().int().positive(), title: z.string() }).passthrough() },
        tasks: { valueSchema: z.object({ id: z.string(), version: z.number().int().positive(), title: z.string() }).passthrough() },
        save_receipts: { valueSchema: z.object({ kind: z.enum(['events', 'tasks']), fingerprint: z.string().regex(/^[a-f0-9]{64}$/), id: z.string().min(1), version: z.number().int().positive(), committed: z.boolean() }) },
      },
    });
    domains.push(domain);
    stores[scope] = { events: domain.table('events'), tasks: domain.table('tasks'), receipts: domain.table('save_receipts') };
  }
  core = createPlannerCore({ stores, timezone });
  ctx.effect(() => ctx.provide('splitPlanner', core));
  ctx.effect(() => ctx.webServer.register({
    kind: 'prefix', path: '/api/split-planner',
    auth: 'required',
    handler: createUiHandler({ connection: ctx.connection, core }),
  }));
  ctx.inject(['tools'], scoped => {
    for (const scope of ['work', 'personal']) {
      scoped.effect(() => scoped.tools.register(toolDefinition(core, scope)));
    }
  });
}
