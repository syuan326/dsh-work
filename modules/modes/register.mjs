import { presetAllowed } from '../mail/tool-gate.mjs';

// Register only from a preset child. DSH 0.4 has no register(tool, { when }).
// Check the calling Agent again before touching a business service.
export function registerScoped(ctx, space, tool) {
  if (space !== 'personal' && space !== 'work') throw new Error('Invalid workspace');
  const allowed = [`${space}-mode`];
  ctx.effect(() => ctx.tools.register({
    ...tool,
    async execute(args, exec) {
      if (!presetAllowed(ctx, allowed, exec?.agent)) throw new Error('当前 Agent 预设无权调用该空间工具');
      return tool.execute(args, exec);
    },
  }));
}
