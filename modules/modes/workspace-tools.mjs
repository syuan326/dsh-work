import { toolDefinition as notes } from '../notes/tools.mjs';
import { toolDefinition as plans } from '../plans/tools.mjs';
import { toolDefinition as planner } from '../planner/tools.mjs';
import { toolDefinitions as desk } from '../desk/index.mjs';
import { registerMailTools } from '../mail/tools.mjs';
import { registerScoped } from './register.mjs';

export const name = 'workspace-tools';
export const inject = ['tools', 'agentPresets', 'splitNotes', 'splitPlans', 'splitPlanner', 'workspaceDesk', 'splitMail'];

export function apply(ctx, { space }) {
  if (space !== 'personal' && space !== 'work') throw new Error('Invalid workspace');
  const definitions = [
    notes(ctx.splitNotes, space), plans(ctx.splitPlans, space), planner(ctx.splitPlanner, space),
    ...desk(ctx.workspaceDesk, space),
  ];
  for (const tool of definitions) registerScoped(ctx, space, tool);
  registerMailTools(ctx, ctx.splitMail.toolConfig[space], space);
}
