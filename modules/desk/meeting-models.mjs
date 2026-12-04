import { fail } from './meeting.mjs';

export const sameModel = (a, b) => a?.provider === b?.provider && a?.model === b?.model;
const route = ({ provider, model }) => ({ provider, model });
const DISCOVERY_TIMEOUT = 3000;

export function createMeetingModels(ctx) {
  const pending = new Map();
  const providers = () => ctx.llm.listProviders();
  const current = () => ctx.agentDefaultModel.currentSelection();
  function models(provider) {
    if (pending.has(provider)) return pending.get(provider);
    let timer;
    const result = Promise.race([
      Promise.resolve().then(() => ctx.llm.listModels(provider)),
      new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('model directory timeout')), DISCOVERY_TIMEOUT); timer.unref?.(); }),
    ]).finally(() => { clearTimeout(timer); pending.delete(provider); });
    pending.set(provider, result);
    return result;
  }
  return {
    async list() {
      try {
        const defaultRoute = route(current());
        const groups = await Promise.all(providers().map(async provider => {
          try {
            return { id:provider.id, name:provider.name || provider.id, models:(await models(provider.id)).map(m=>({ id:m.id, name:m.name || m.id })) };
          } catch { return { id:provider.id, name:provider.name || provider.id, models:[], unavailable:true }; }
        }));
        return { default:defaultRoute, providers:groups };
      } catch { fail('MODEL_CATALOG_FAILED','暂时无法读取 DSH 模型列表，请重试。'); }
    },
    async resolve(choice, expectedDefault) {
      if (!choice) {
        let selection;
        try { selection = current(); }
        catch { fail('MODEL_UNAVAILABLE','无法读取 DSH 默认模型，请检查 DSH 模型设置。'); }
        if (expectedDefault && !sameModel(selection, expectedDefault)) fail('MODEL_CHANGED','DSH 默认模型已变更，请刷新模型列表并重新确认。');
        return selection;
      }
      let available;
      try {
        available = providers().some(p=>p.id === choice.provider) && (await models(choice.provider)).some(m=>m.id === choice.model);
      } catch { fail('MODEL_UNAVAILABLE','暂时无法确认所选模型是否可用，请重试或重新选择。'); }
      if (!available) fail('MODEL_UNAVAILABLE','所选模型不在 DSH 的可选模型列表中，请重新选择。');
      return route(choice);
    },
  };
}
