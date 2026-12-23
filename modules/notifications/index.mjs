import z from 'zod';
import { createReminderSync } from './core.mjs';

const entrySchema = z.object({
  key: z.string(),
  scope: z.enum(['personal', 'work']),
  planner_id: z.string(),
  kind: z.enum(['events', 'tasks']),
  owner_id: z.string(),
  title: z.string(),
  run_at: z.string(),
  start: z.string(),
  offset_minutes: z.number().int().nonnegative(),
});
const stateSchema = z.object({
  version: z.literal(1).optional(),
  entries: z.array(entrySchema),
});

const DEFAULT_INTERVAL_MS = 30_000;

/**
 * Optional Host adapter: when dsh-notify-bell is installed and provides the
 * `notifyBell` service, mirror planner reminders into its notification center.
 * Without the service this is a silent no-op and the rest of the workspace
 * continues to work normally.
 */
export async function setupNotifications(
  ctx,
  { planner, timezone = 'Asia/Shanghai', intervalMs = DEFAULT_INTERVAL_MS, log = console } = {},
) {
  if (!planner || typeof ctx?.inject !== 'function' || typeof ctx?.storageDomain?.open !== 'function') return;

  const domain = await ctx.storageDomain.open({
    name: 'workspace_notify_state',
    version: 1,
    layout: 'single',
    tables: { state: { valueSchema: stateSchema } },
  });
  const table = domain.table('state');
  const state = {
    async load() {
      const value = await table.get('current');
      return value && typeof value === 'object' ? value : { version: 1, entries: [] };
    },
    async save(value) {
      await table.put('current', value);
    },
  };

  let stopScheduler = null;
  ctx.effect(() => async () => {
    try {
      await stopScheduler?.();
    } finally {
      await domain.close?.();
    }
  });

  ctx.inject(['notifyBell'], (notifyCtx) => {
    const bell = notifyCtx.notifyBell ?? notifyCtx.get?.('notifyBell');
    if (!bell || typeof bell.upsert !== 'function' || typeof bell.removeByKey !== 'function') return;

    const sync = createReminderSync({ planner, bell, state, timezone });
    let timer = null;
    let chain = Promise.resolve();
    let closed = false;
    let running = false;
    let lastWarning = { message: '', at: 0 };

    const report = (error) => {
      const message = error?.message || String(error);
      if (message === lastWarning.message && Date.now() - lastWarning.at < 10 * 60_000) return;
      lastWarning = { message, at: Date.now() };
      const write = log?.warn || log?.info || console.warn;
      write.call(log || console, '[personal-workspace] Notification sync failed:', message);
    };
    const run = () => {
      if (closed || running) return;
      running = true;
      chain = chain
        .then(() => (closed ? null : sync.syncOnce()))
        .catch(report)
        .finally(() => {
          running = false;
        });
    };
    const dispose = async () => {
      if (closed) return;
      closed = true;
      if (timer) clearInterval(timer);
      timer = null;
      await chain;
      if (stopScheduler === dispose) stopScheduler = null;
    };

    run();
    timer = setInterval(run, intervalMs);
    timer.unref?.();
    stopScheduler = dispose;
    if (typeof notifyCtx.effect === 'function') notifyCtx.effect(() => dispose);
  });
}
