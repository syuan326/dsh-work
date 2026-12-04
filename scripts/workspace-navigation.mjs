export function createWorkspaceNavigation(now = Date.now) {
  let pending = null;
  const listeners = new Map();
  return {
    open(layout, panel, intent = {}) {
      if (!layout?.selectPanel) throw new Error('Workspace navigation is unavailable');
      const entry = { panel, intent: { ...intent }, expires: now() + 15_000 };
      pending = entry;
      try { layout.selectPanel(panel); }
      catch (error) { if (pending === entry) pending = null; throw error; }
      for (const listener of listeners.get(panel) || []) listener();
    },
    take(panel) {
      if (!pending || pending.expires <= now()) { pending = null; return null; }
      if (pending.panel !== panel) return null;
      const { intent } = pending;
      pending = null;
      return intent;
    },
    subscribe(panel, listener) {
      const group = listeners.get(panel) || new Set();
      listeners.set(panel, group);
      group.add(listener);
      return () => { group.delete(listener); if (!group.size) listeners.delete(panel); };
    },
  };
}
