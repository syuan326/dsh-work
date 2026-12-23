import { dsh } from './modules/mail/runtime.mjs';
import { apply as mail } from './modules/mail/index.mjs';
import { apply as planner } from './modules/planner/index.mjs';
import { apply as plans } from './modules/plans/index.mjs';
import { apply as notes } from './modules/notes/index.mjs';
import { apply as ledger } from './modules/ledger/index.js';
import { apply as desk } from './modules/desk/index.mjs';
import { registerMailTools, Config as MailConfig } from './modules/mail/tools.mjs';
import { backupDirectory, startBackup } from './modules/backup/index.mjs';
import { setupNotifications } from './modules/notifications/index.mjs';

const { default: Schema } = await dsh('@deepseek-ai/schemastery');
export const name = 'personal-workspace';
export const inject = ['storageDomain', 'credentials', 'llm', 'agentDefaultModel', 'connection', 'webServer', 'configEditor', 'agentPresets', 'tools'];
export const Config = Schema.object({
  timezone: Schema.string().default('Asia/Shanghai'),
  personalMail: MailConfig.default({}),
  workMail: MailConfig.default({}),
  backup: Schema.object({
    enabled: Schema.boolean().default(false),
    directory: Schema.string(),
  }).default({}),
  notifications: Schema.object({
    enabled: Schema.boolean().default(true),
  }).default({}),
});

export async function apply(ctx, config) {
  config = Config(config ?? {});
  // Validate before opening any existing domain. No data migration is needed:
  // all original storage names, record versions, routes and service keys remain.
  new Intl.DateTimeFormat('en', { timeZone: config.timezone });
  await mail(ctx, config);
  await planner(ctx, { timezone: config.timezone });
  await plans(ctx, { timezone: config.timezone });
  await notes(ctx);
  await ledger(ctx);
  await desk(ctx, { timezone:config.timezone, planner:ctx.splitPlanner, notes:ctx.splitNotes, plans:ctx.splitPlans });
  registerMailTools(ctx, config.personalMail, 'personal');
  registerMailTools(ctx, config.workMail, 'work');
  if (config.backup.enabled) {
    try {
      const directory = backupDirectory(config.backup.directory, ctx.get?.('profileContext'));
      ctx.effect(() => startBackup({
        directory,
        storageDomain: ctx.storageDomain,
        onSaved: day => console.info(`[personal-workspace] Saved daily backup for ${day}`),
        onError: error => console.warn('[personal-workspace] Daily backup failed; will retry:', error.code || error.message),
      }));
    } catch (error) {
      // A backup configuration mistake must not take down the workspace.
      console.warn('[personal-workspace] Daily backup could not start:', error.message);
    }
  }
  // 日程/待办提醒 → dsh-notify-bell（可选依赖，未安装时静默跳过）。
  if (config.notifications?.enabled !== false) {
    try {
      await setupNotifications(ctx, { planner: ctx.splitPlanner, timezone: config.timezone });
    } catch (error) {
      // A notification-state problem must not take down the workspace.
      console.warn('[personal-workspace] Notification adapter could not start:', error?.message || error);
    }
  }
}
