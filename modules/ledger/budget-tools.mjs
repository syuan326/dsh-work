import { createToolDefinitions } from './tools.mjs';
import { registerScoped } from '../modes/register.mjs';

export const name = 'personal-budget-tools';
export const inject = ['tools', 'personalLedger', 'agentPresets'];

export function apply(ctx) {
  const call = (action, args) => ctx.personalLedger.call(action, args);
  for (const definition of [...createToolDefinitions(call), ...createToolDefinitions(call, { budgetOnly: true })]) {
    registerScoped(ctx, 'personal', definition);
  }
}
