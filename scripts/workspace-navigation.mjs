export function createWorkspaceNavigation(now = Date.now) {
  let pending = null;
  let pendingArea = null;
  const listeners = new Map();
  const areaListeners = new Map();
  const embedded = {
    'work-mail': ['work-desk', 'mail'],
    'work-calendar': ['work-desk', 'calendar'],
    'work-tasks': ['work-desk', 'tasks'],
    'work-plans': ['work-desk', 'plans'],
    'work-notes': ['work-desk', 'notes'],
    'personal-mail': ['personal-desk', 'mail'],
    'personal-calendar': ['personal-desk', 'calendar'],
    'personal-tasks': ['personal-desk', 'tasks'],
    'personal-plans': ['personal-desk', 'plans'],
    'personal-notes': ['personal-desk', 'notes'],
  };
  return {
    open(layout, panel, intent = {}) {
      if (!layout?.selectPanel) throw new Error('Workspace navigation is unavailable');
      const host = embedded[panel];
      const targetPanel = host ? host[0] : panel;
      const expires = now() + 15_000;
      const entry = { panel, intent: { ...intent }, expires };
      const areaEntry = host ? { panel: host[0], area: host[1], expires } : null;
      pending = entry;
      pendingArea = areaEntry;
      try { layout.selectPanel(targetPanel); }
      catch (error) {
        if (pending === entry) pending = null;
        if (pendingArea === areaEntry) pendingArea = null;
        throw error;
      }
      if (host) for (const listener of areaListeners.get(host[0]) || []) listener();
      for (const listener of listeners.get(panel) || []) listener();
    },
    take(panel) {
      if (!pending || pending.expires <= now()) { pending = null; return null; }
      if (pending.panel !== panel) return null;
      const { intent } = pending;
      pending = null;
      return intent;
    },
    takeArea(panel) {
      if (!pendingArea || pendingArea.expires <= now()) { pendingArea = null; return null; }
      if (pendingArea.panel !== panel) return null;
      const { area } = pendingArea;
      pendingArea = null;
      return area;
    },
    subscribe(panel, listener) {
      const group = listeners.get(panel) || new Set();
      listeners.set(panel, group);
      group.add(listener);
      return () => { group.delete(listener); if (!group.size) listeners.delete(panel); };
    },
    subscribeArea(panel, listener) {
      const group = areaListeners.get(panel) || new Set();
      areaListeners.set(panel, group);
      group.add(listener);
      return () => { group.delete(listener); if (!group.size) areaListeners.delete(panel); };
    },
  };
}
