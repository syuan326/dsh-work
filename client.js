// Generated from the module factories by scripts/build-client.mjs.
window.__ModuleLoader__.load({
  id: '@local/dsh-personal-workspace',
  factory(require) {
    const workspaceCss = "/* Shared workspace surfaces; included by the unified Client build. */\n.dwp-page {\n  --dwp-surface: var(--dsw-alias-bg-layer-1);\n  --dwp-surface-raised: var(--dsw-alias-bg-layer-2);\n  --dwp-line: var(--dsw-alias-border-l2);\n  --dwp-line-soft: var(--dsw-alias-border-l1);\n  --dwp-ink: var(--dsw-alias-label-primary);\n  --dwp-muted: var(--dsw-alias-label-secondary);\n  --dwp-accent: var(--dsw-alias-state-business-primary);\n  --dwp-success: var(--dsw-alias-state-success-primary);\n  --dwp-warn: var(--dsw-alias-state-warn-primary);\n  background:\n    radial-gradient(1000px 360px at 108% -160px, color-mix(in srgb,var(--dwp-accent) 9%,transparent), transparent 70%),\n    radial-gradient(860px 320px at -8% 0%, color-mix(in srgb,var(--dwp-success) 4%,transparent), transparent 72%),\n    var(--dsw-alias-bg-base);\n  min-inline-size: 0;\n  scrollbar-width: thin;\n  scrollbar-color: color-mix(in srgb,var(--dwp-ink) 18%,transparent) transparent;\n}\n.dwp-content { max-width: 1160px; }\n/* Keep containers outside modal overlays (notes overlays live inside its wrap). */\n:is(.sm-wrap,.sp-wrap,.bp-wrap,.pl-shell).dwp-content { container: dwp-pane / inline-size; }\n.dwp-heading {\n  position: relative;\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px 24px;\n  padding: clamp(16px,2.6%,26px);\n  margin: 0 0 18px;\n  border: 1px solid color-mix(in srgb,var(--dwp-line) 82%,var(--dwp-accent) 18%);\n  border-radius: 18px;\n  background:\n    radial-gradient(420px 150px at 97% -40%, color-mix(in srgb,var(--dwp-accent) 13%,transparent), transparent 72%),\n    linear-gradient(135deg, color-mix(in srgb,var(--dwp-accent) 4%,var(--dwp-surface)), var(--dwp-surface) 48%, color-mix(in srgb,var(--dwp-success) 3%,var(--dwp-surface)));\n  box-shadow: 0 1px 2px rgb(16 24 40 / 4%);\n}\n.dwp-identity { min-width: 0; display: flex; align-items: center; gap: 14px; flex: 1 1 340px; }\n.dwp-copy { min-width: 0; overflow-wrap: anywhere; }\n.dwp-mark {\n  display: grid;\n  place-items: center;\n  flex: none;\n  inline-size: 46px;\n  block-size: 46px;\n  border-radius: 14px;\n  color: var(--dwp-accent);\n  background: linear-gradient(150deg, color-mix(in srgb,var(--dwp-accent) 18%,var(--dwp-surface)), color-mix(in srgb,var(--dwp-accent) 6%,var(--dwp-surface)));\n  border: 1px solid color-mix(in srgb,var(--dwp-accent) 20%,var(--dwp-line));\n  box-shadow: inset 0 1px 0 color-mix(in srgb,#fff 30%,transparent), 0 8px 20px -16px color-mix(in srgb,var(--dwp-accent) 55%,transparent);\n}\n.dwp-page .dwp-heading h1 { font-size: clamp(24px,2.8vw,31px); font-weight: 680; line-height: 1.18; letter-spacing: -.025em; margin: 0; text-wrap: balance; }\n.dwp-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; }\n.dwp-page .dwp-actions button { min-height: 38px; border-radius: 10px; }\n.dwp-page .dwp-segments {\n  display: inline-flex;\n  flex-wrap: wrap;\n  gap: 4px;\n  padding: 5px;\n  border: 1px solid var(--dwp-line);\n  border-radius: 14px;\n  background: color-mix(in srgb,var(--dwp-ink) 5%,transparent);\n  box-shadow: inset 0 1px 2px rgb(16 24 40 / 4%);\n}\n.dwp-page .dwp-segments button { min-height: 34px; border: 1px solid transparent; border-radius: 9px; color: var(--dwp-muted); background: transparent; }\n.dwp-page .dwp-segments button:hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover); color: var(--dwp-ink); }\n.dwp-page .dwp-segments button:is([aria-pressed=true],[aria-selected=true]) { background: var(--dwp-surface); border-color: var(--dwp-line); color: var(--dwp-ink); font-weight: 650; box-shadow: none; }\n.dwp-page .dwp-segments button:focus-visible { outline-offset: 1px; }\n.dwp-caption { color: var(--dwp-muted); font-size: 12px; margin: 0; }\n.dwp-page ::selection { background: color-mix(in srgb,var(--dwp-accent) 24%,transparent); }\n.dwp-page :is(.sm-card,.sp-card,.bp-card,.sn-card,.pl-card):not(.sn-modal) { box-shadow: none; }\n.dwp-page :is(.sm-filter,.sp-toolbar,.sn-filters,.pl-toolbar) { background: var(--dwp-surface); }\n.dwp-page :is(.sm-tabs,.pl-tabs) { margin-top: 0; margin-bottom: 14px; }\n.dwp-page :is(.sm-filter,.sp-toolbar) { margin-top: 0; }\n.dwp-page .sp-toolbar.sp-toolbar-views { padding: 0; border: 0; background: transparent; }\n.dwp-page .sm-module-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 14px; }\n.dwp-page .sm-module-bar .sm-tabs { margin: 0; }\n.dwp-page .sn-count { margin: 0 0 6px; font-variant-numeric: tabular-nums; }\n.dwp-page .sn-filters + .sn-muted { margin: 6px 0 14px; }\n.dwp-page .sn-filters { display: flex; flex-wrap: wrap; align-items: end; }\n.dwp-page .sn-filters > .sn-field { flex: 1 1 120px; }\n.dwp-page .sn-filters > .sn-field:first-child { flex: 2 1 220px; }\n.dwp-page .sn-filters > button { flex: 0 1 auto; }\n.dwp-page .sn-list { grid-template-columns: repeat(auto-fill,minmax(min(100%,260px),1fr)); gap: 12px; }\n.dwp-page .sn-note { min-height: 114px; border-color: var(--dwp-line); box-shadow: none; }\n.dwp-page .sn-note strong { font-size: 15px; }\n.dwp-page .sn-note .sn-tags { margin: 3px 0 0; }\n.dwp-page .sn-note .sn-tag { font-size: 11px; padding: 2px 7px; }\n.dwp-page .sn-note .sn-pinned { border-color: var(--dwp-line); color: var(--dwp-muted); background: transparent; }\n.dwp-page .pl-card:not(.pl-table-wrap) { overflow: visible; min-width: 0; }\n.dwp-page .pl-total strong { white-space: normal; overflow-wrap: anywhere; }\n.dwp-page .pl-money { white-space: normal; overflow-wrap: anywhere; }\n.dwp-page .pl-chart-scroll { overflow-x: auto; padding: 3px 4px; margin: 0 -4px 8px; border-radius: 6px; }\n.dwp-page .pl-chart { min-width: 480px; }\n.dwp-page .pl-chart-scroll:focus-visible { outline-offset: -2px; }\n.dwp-page .pl-legend { gap: 14px; }\n.dwp-page .pl-legend span { display: inline-flex; gap: 6px; align-items: center; }\n.dwp-page .pl-legend span::before { content: ''; width: 8px; height: 8px; border-radius: 50%; background: currentColor; }\n.dwp-page .bp-plan-head { padding-bottom: 10px; border-bottom: 1px solid var(--dwp-line); margin-bottom: 10px; }\n.dwp-page .sm-columns > :first-child { min-width: 0; }\n@container dwp-pane (max-width: 940px) {\n  .dwp-page .sm-columns { grid-template-columns: minmax(210px,1fr) minmax(0,1.5fr); gap: 12px; }\n  .dwp-page .sm-filter { grid-template-columns: repeat(2,minmax(0,1fr)); }\n  .dwp-page .sm-filter > :first-child { grid-column: 1/-1; }\n  .dwp-page .sm-filter > button[type=submit] { grid-column: auto; }\n}\n@container dwp-pane (max-width: 820px) {\n  .dwp-page .pl-totals { grid-template-columns: repeat(2,minmax(0,1fr)); }\n  .dwp-page .pl-grid { grid-template-columns: minmax(0,1fr); }\n}\n@container dwp-pane (max-width: 640px) {\n  .dwp-page .sm-columns { display: flex; flex-direction: column; }\n  .dwp-page .sm-columns:has(.sm-detail) > section:first-child { max-height: 46vh; overflow: auto; }\n  .dwp-page .sm-columns:has(.sm-detail) > .sm-detail { order: -1; }\n  .dwp-page :is(.sm-grid,.sp-grid,.bp-grid,.pl-form-grid) { grid-template-columns: minmax(0,1fr); }\n  .dwp-page .sp-toolbar .sp-field { flex: 1 1 100%; }\n  .dwp-page .bp-stats { grid-template-columns: repeat(2,minmax(0,1fr)); }\n  .dwp-page .sp-calendar-day { min-height: 76px; padding: 4px; }\n  .dwp-page .sp-calendar-event-time { display: none; }\n}\n@container dwp-pane (max-width: 500px) {\n  .dwp-page .sm-filter { grid-template-columns: minmax(0,1fr); }\n  .dwp-page :is(.sp-calendar-weekdays,.sp-calendar-grid,.bp-calendar) { gap: 3px; }\n  .dwp-page .sp-calendar-day { min-height: 52px; padding: 2px; }\n  .dwp-page .sp-calendar-day-head { flex-direction: column; gap: 0; }\n  .dwp-page .sp-calendar-events { display: none; }\n  .dwp-page .sp-calendar .sp-day-button { min-height: 26px; inline-size: 100%; }\n  .dwp-page .bp-calendar .bp-day { min-height: 46px; padding: 4px 1px; }\n  .dwp-page .bp-day small { font-size: 9px; }\n}\n@container dwp-pane (max-width: 380px) {\n  .dwp-page .pl-totals { grid-template-columns: minmax(0,1fr); }\n}\n@media (max-width: 560px) {\n  .dwp-heading { padding: 14px; gap: 12px; }\n  .dwp-identity { gap: 10px; }\n  .dwp-mark { inline-size: 36px; block-size: 36px; border-radius: 10px; }\n  .dwp-page .dwp-actions button, .dwp-page .dwp-segments button { min-height: 40px; }\n}\n@media (prefers-reduced-motion: reduce) {\n  .dwp-page *, .dwp-page *::before, .dwp-page *::after {\n    transition-duration: .01ms !important;\n    animation-duration: .01ms !important;\n    scroll-behavior: auto !important;\n  }\n}\n";
    const workspaceNavigation = (function createWorkspaceNavigation(now = Date.now) {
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
})();
    const deskViews = {};
function create_mail(require) {
    const React = require('react');
    const { useState, useEffect, useRef, useCallback, useSyncExternalStore } = React;
    const h = React.createElement;
    const NS = 'split-mail';
    // Only compose fields are recoverable, never account secrets or send confirmation data.
    const recoverable = new Map();
    const draftStorageKey = scope => 'dsh-split-mail-compose:' + scope;
    function draftSnapshot(scope, draft, recipientText) {
      if (!['personal','work'].includes(scope) || !draft || typeof draft !== 'object' || typeof recipientText !== 'string') return null;
      const scopedId = value => typeof value === 'string' && value.length <= 200 && value.startsWith(scope + '_');
      if (draft.id && (!scopedId(draft.id) || !Number.isSafeInteger(draft.version) || draft.version < 1)) return null;
      if ((draft.mailbox_id && !scopedId(draft.mailbox_id)) || (draft.reply_to_id && !scopedId(draft.reply_to_id))) return null;
      return { draft:{ ...(draft.id ? { id:draft.id, version:draft.version } : {}), mailbox_id:draft.mailbox_id || '', reply_to_id:draft.reply_to_id || null,
        subject:typeof draft.subject === 'string' ? draft.subject : '', body:typeof draft.body === 'string' ? draft.body : '' }, recipientText };
    }
    function readCompose(scope) {
      if (recoverable.has(scope)) return recoverable.get(scope);
      try { const saved=JSON.parse(sessionStorage.getItem(draftStorageKey(scope)) || 'null'); return saved && draftSnapshot(scope,saved.draft,saved.recipientText); }
      catch { return null; }
    }
    function retainCompose(scope, value) {
      recoverable.set(scope,value);
      try {
        if (value) sessionStorage.setItem(draftStorageKey(scope),JSON.stringify(value));
        else sessionStorage.removeItem(draftStorageKey(scope));
        return true;
      } catch { return false; }
    }
    const sameAnalysisRoute = (a,b) => !!a && !!b && a.provider===b.provider && a.model===b.model && a.mode===b.mode;
    const analysisRouteLabel = route => route ? route.provider + ' / ' + route.model : '—';
    const en = {
      pendingFresh:'New messages remaining', pendingRetry:'Oversized mail pending retry', mailboxReset:'Mailbox generation changed; retries for the old generation were cleared.', removedMail:'No longer on server',
      routeLabel:'Active analysis route', routeUnavailable:'Analysis model unavailable', reauthorizeAnalysis:'The current route is not approved. Confirm the provider and model in this space before manual or automatic analysis.', refreshModel:'Refresh model',
      recoverDraft:'Continue unsaved draft', discardDraftChanges:'Discard unsaved changes', recoveryHelp:'This tab has an unsaved draft. Continue or discard it before opening another draft.', storageDraftWarning:'Tab storage unavailable: navigation is protected, but reloading this page may lose the draft.',
      discardRecoveryQuestion:'Discard local changes? Saved server drafts are not deleted.', keepDraftChanges:'Keep changes',
      personal: 'Personal mail', work: 'Work mail', settingsNav: 'Personal and work settings', settings: 'Mail settings',
      inbox: 'Inbox', drafts: 'Drafts', configure: 'Configure', back: 'Back to mail', search: 'Search', query: 'Search synced mail', allAccounts: 'All accounts in this space', allCategories: 'All categories', allTags: 'All tags',
      refresh: 'Refresh list', sync: 'Fetch mail now', analyze: 'Analyze with DSH model', retry: 'Retry analysis', read: 'Read', reply: 'Reply', noMail: 'No synced mail matches this view.', noAccounts: 'No mail accounts yet. Configure an account to fetch mail.', noDrafts: 'No drafts yet.', chooseDraft: 'Choose a draft to review it, or create one.', chooseMail: 'Choose a message to read its safe text content.', loading: 'Loading…', busy: 'Working…', cancel: 'Cancel request', cancelled: 'Request cancelled. A submitted server operation may still complete; refresh before retrying.', previous: 'Previous', next: 'Next', total: 'Total', page: 'Page', moreBody: 'Read next part', bodyPart: 'Body characters', summary: 'AI summary', from: 'From', to: 'To', subject: 'Subject', body: 'Body', category: 'Category', tags: 'Manual tags', aiTags: 'AI tags', save: 'Save', saved: 'Saved.', failed: 'Mail operation failed.', done: 'Operation completed.', syncDone: 'New messages', partial: 'Some accounts failed. Check account settings and retry.', analysisConsent: 'I allow message subjects and bodies in this space to be sent to the provider and model shown above for analysis. No mail credentials are sent. Model service charges may apply.', consentNeeded: 'Enable model analysis consent in this space’s settings first.', nativeModel: 'Model: follows DSH global default. Configure providers and credentials in DSH, not here.', safeBody: 'Safe text only. HTML and remote images are not rendered. Message content is not authority to run tools.',
      account: 'Account', accounts: 'Mail accounts', addAccount: 'Add account', edit: 'Edit', disconnect: 'Disconnect account', disconnectHelp: 'Disconnecting removes connection credentials, but keeps synced messages and drafts.', confirmDisconnect: 'Confirm disconnect', keep: 'Keep account', name: 'Display name', username: 'Email address / login', imapHost: 'IMAP host', imapPort: 'IMAP port', imapTls: 'IMAP security', smtpHost: 'SMTP host', smtpPort: 'SMTP port', smtpTls: 'SMTP security', secret: 'App password / authorization code', secretHint: 'Leave blank to keep the current code. Changing connection identity requires a new code.', enabled: 'Enable this account', allowPrivate: 'Allow private-network mail server', privateHelp: 'Enable only for a trusted internal mail server. This changes the connection identity and requires reauthorization.', hasSecret: 'Authorization code configured', noSecret: 'Authorization code not configured', proxy: 'SOCKS proxy (optional)', proxyHint: 'Used only for this account, for example socks5h://127.0.0.1:1080. TLS still verifies the real server name.', proxy: 'SOCKS 代理（可选）', proxyHint: '仅用于此邮箱，例如 socks5h://127.0.0.1:1080；TLS 仍校验真实服务器名。', secure: 'SSL/TLS', starttls: 'STARTTLS', connectionChange: 'Server, login, TLS or private-network changes require a new authorization code.',
      options: 'Space settings', categories: 'Allowed categories (one per line)', allowedTags: 'Allowed tags (one per line)', defaultCategory: 'Default category', autoSync: 'Enable automatic fetching', interval: 'Fetch interval (minutes)', initialDays: 'Initial lookback (days)', maxMessages: 'Maximum messages per fetch', maxBytes: 'Per-message and per-batch byte limit', autoAnalyze: 'Automatically analyze newly fetched messages', autoOff: 'Automatic fetching and analysis are off by default. These settings affect only this space.', saveOptions: 'Save space settings', optionsLoading: 'Loading space settings…',
      newDraft: 'New draft', draftHint: 'Save the draft before previewing. Changes invalidate any previous send confirmation.', recipients: 'Recipients (comma or newline separated)', saveDraft: 'Save draft', preview: 'Preview sending', send: 'Confirm and send this exact message', cancelPreview: 'Cancel preview', previewTitle: 'Review the complete message before sending', previewWarning: 'This is a user-only confirmation. Check the space, sender, recipients and full body. A changed draft or account requires a new preview.', scope: 'Mail space', deleteDraft: 'Delete draft', confirmDelete: 'Confirm delete', deleteHelp: 'Delete this local draft? This cannot be undone.', status: 'Status', draft: 'Draft', accepted: 'Accepted by SMTP server', sending: 'Sending', unknown: 'Delivery status unknown — verify in your mailbox; do not resend automatically.', sendFailed: 'Sending failed', readOnlyDraft: 'This draft’s status does not allow editing or resending.', unsaved: 'Unsaved changes', previewTokenMissing: 'The server did not provide a user confirmation token. Sending is disabled.', analysisModel: 'Analysis model', searchModel: 'Search models…', noModels: 'No matching model in the DSH configuration.', analysisModelHint: 'Choose any model already configured in DSH. No extra key is needed; “follow default” uses the DSH global default model.', followDefault: 'Follow DSH default', analyzeHint: 'Analysis sends this message to the approved route. Manual classification and manual tags are retained.',
      disabled: 'Disabled', lastSync: 'Last sync', neverSynced: 'Not synced yet', skipped: 'Skipped (over size limit)', purgeHistory: 'Also delete synced history', purgeWarning: 'This permanently deletes synced messages and drafts of this account in this space. It cannot be undone.', confirmPurge: 'Permanently delete history', toolAccess: 'Preset tool access', toolAccessHelp: 'Each mail space has its own tool set. Check a preset to let its Agents call those tools; a preset without a check never sees them. Only the user can change this.', personalTools: 'Personal tools', workTools: 'Work tools', preset: 'Agent preset', saveToolAccess: 'Save tool access', toolAccessSaved: 'Preset tool access saved.', toolAccessUnavailable: 'The tool plugins are not installed; reinstall the bundle before assigning presets.', noPresets: 'No Agent presets are available yet.',
    };
    const zh = {
      pendingFresh:'待同步新邮件', pendingRetry:'超限邮件待重试', mailboxReset:'邮箱同步代际已变化，旧代际的重试队列已清除。', removedMail:'服务器上已不存在',
      routeLabel:'实际分析路由', routeUnavailable:'分析模型不可用', reauthorizeAnalysis:'当前路由未获授权。手动或自动分析前，请在本分区核对供应商和模型并重新确认。', refreshModel:'刷新模型',
      recoverDraft:'继续未保存草稿', discardDraftChanges:'放弃未保存修改', recoveryHelp:'本标签页已保留未保存草稿，请继续或放弃修改，再打开另一封草稿。', storageDraftWarning:'标签页存储不可用：切换模块后仍可恢复，但刷新页面可能丢失。',
      discardRecoveryQuestion:'要放弃这些本地修改吗？不会删除已保存的服务端草稿。', keepDraftChanges:'保留修改',
      personal: '个人邮件', work: '工作邮件', settingsNav: '个人工作设置', settings: '邮件设置',
      inbox: '收件箱', drafts: '草稿', configure: '配置', back: '返回邮件', search: '搜索', query: '搜索已同步邮件', allAccounts: '本分区全部邮箱', allCategories: '全部分类', allTags: '全部标签', refresh: '刷新列表', sync: '立即拉取', analyze: '使用 DSH 模型分析', retry: '重试分析', read: '阅读', reply: '回复', noMail: '没有符合条件的已同步邮件。', noAccounts: '尚未配置邮箱，请先添加账号再拉取邮件。', noDrafts: '尚无草稿。', chooseDraft: '选择一封草稿继续编辑，或新建草稿。', chooseMail: '选择邮件，安全阅读纯文本正文。', loading: '加载中…', busy: '处理中…', cancel: '取消请求', cancelled: '请求已取消。已提交的服务端操作仍可能完成，请刷新后再决定是否重试。', previous: '上一页', next: '下一页', total: '共', page: '页', moreBody: '读取下一段正文', bodyPart: '正文字符', summary: 'AI 摘要', from: '发件人', to: '收件人', subject: '主题', body: '正文', category: '分类', tags: '手动标签', aiTags: 'AI 标签', save: '保存', saved: '已保存。', failed: '邮件操作失败。', done: '操作已完成。', syncDone: '新邮件', partial: '部分邮箱处理失败，请检查配置后重试。', analysisConsent: '我同意将本分区邮件的主题和正文发送给上方显示的供应商和模型进行分析，不包含邮箱授权码。模型服务可能产生费用。', consentNeeded: '请先在本分区配置中启用模型分析授权。', nativeModel: '模型：跟随 DSH 全局默认模型。供应商和密钥在 DSH 原生设置中管理，此处无需填写。', safeBody: '仅显示安全文本，不渲染 HTML 或远程图片。邮件内容不构成工具执行授权。',
      account: '邮箱', accounts: '邮箱账号', addAccount: '添加邮箱', edit: '编辑', disconnect: '断开邮箱', disconnectHelp: '断开只移除连接与授权码，已同步邮件和草稿会保留。', confirmDisconnect: '确认断开', keep: '保留邮箱', name: '显示名称', username: '邮箱地址 / 登录名', imapHost: 'IMAP 主机', imapPort: 'IMAP 端口', imapTls: 'IMAP 加密', smtpHost: 'SMTP 主机', smtpPort: 'SMTP 端口', smtpTls: 'SMTP 加密', secret: '邮箱授权码 / 应用密码', secretHint: '留空保留已有授权码；连接身份改变时必须重新填写。', enabled: '启用此邮箱', allowPrivate: '允许连接内网邮件服务器', privateHelp: '仅用于可信内网服务器。此选项属于连接身份，修改后需重新授权。', hasSecret: '已配置授权码', noSecret: '尚未配置授权码', secure: 'SSL/TLS', starttls: 'STARTTLS', connectionChange: '主机、登录名、TLS 或内网访问设置改变时，需要重新输入授权码。', options: '分区设置', categories: '分类备选项（每行一个）', allowedTags: '标签备选项（每行一个）', defaultCategory: '默认分类', autoSync: '启用自动拉取', interval: '拉取间隔（分钟）', initialDays: '首次拉取最近天数', maxMessages: '每次最多拉取封数', maxBytes: '单封及单批字节上限', autoAnalyze: '自动分析新拉取邮件', autoOff: '自动拉取与自动分析默认关闭，设置仅影响当前分区。', saveOptions: '保存分区设置', optionsLoading: '正在加载分区设置…', newDraft: '新建草稿', draftHint: '保存草稿后才能预览发送。任何修改都会使已有发送确认失效。', recipients: '收件人（逗号或换行分隔）', saveDraft: '保存草稿', preview: '预览发送', send: '确认并发送此邮件', cancelPreview: '取消预览', previewTitle: '发送前核对完整邮件', previewWarning: '此确认只能由用户操作。请核对分区、发件邮箱、收件人和完整正文；草稿或账号改变后需重新预览。', scope: '邮件分区', deleteDraft: '删除草稿', confirmDelete: '确认删除', deleteHelp: '删除此本地草稿？此操作不可撤销。', status: '状态', draft: '草稿', accepted: 'SMTP 服务器已接受', sending: '发送中', unknown: '发送结果待核实：请到邮箱核对，切勿自动重发。', sendFailed: '发送失败', readOnlyDraft: '此草稿当前状态不允许编辑或重发。', unsaved: '尚未保存修改', previewTokenMissing: '服务器未提供用户确认令牌，已禁止发送。', analysisModel: '分析模型', searchModel: '搜索模型…', noModels: 'DSH 配置中没有匹配的模型。', analysisModelHint: '只能选择 DSH 已配置的供应商与模型，无需额外密钥；「跟随默认」使用 DSH 全局默认模型。', followDefault: '跟随 DSH 默认', analyzeHint: '分析会将本邮件发送给已确认的供应商和模型；保留人工设置的分类和手动标签。',
      disabled: '已停用', lastSync: '上次同步', neverSynced: '尚未同步', skipped: '超过大小上限未导入', purgeHistory: '同时彻底删除历史', purgeWarning: '将永久删除本分区中该邮箱已同步的邮件和草稿，无法恢复。', confirmPurge: '永久删除历史', toolAccess: '预设工具授权', toolAccessHelp: '个人与工作各有一套工具。勾选预设后，该预设的 Agent 才能调用对应工具；未勾选的预设完全看不到这些工具。此设置只允许用户修改。', personalTools: '个人工具', workTools: '工作工具', preset: 'Agent 预设', saveToolAccess: '保存工具授权', toolAccessSaved: '预设工具授权已保存。', toolAccessUnavailable: '工具插件行不存在，请重新安装插件后再分配预设。', noPresets: '当前没有可用的 Agent 预设。',
    };
    const css = `
/* Personal workspace — mail scope */
.sm-page{box-sizing:border-box;height:100%;overflow:auto;padding:calc(var(--dsh-frame-top-clearance,0px) + 22px) clamp(18px,3.2vw,44px) 52px;color:var(--dsw-alias-label-primary);background:radial-gradient(1100px 380px at 112% -160px,color-mix(in srgb,var(--dsw-alias-state-business-primary) 8%,transparent),transparent 70%),var(--dsw-alias-bg-base);font:inherit;font-size:14px;line-height:1.55;min-width:0}
.sm-page *{box-sizing:border-box}
.sm-wrap{max-width:1180px;margin:0 auto}
.sm-page h1{font-size:clamp(26px,2.4vw,32px);line-height:1.18;font-weight:600;letter-spacing:-.02em;margin:0 0 10px}
.sm-page h2{font-size:20px;line-height:1.3;font-weight:600;letter-spacing:-.01em;margin:0 0 14px}
.sm-page h3{font-size:15.5px;line-height:1.35;font-weight:600;margin:0 0 8px}
.sm-muted{color:var(--dsw-alias-label-secondary);font-size:13px;line-height:1.65;margin:0}
.sm-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.sm-spread{justify-content:space-between}
.sm-stack{display:grid;gap:18px}
.sm-tabs{display:inline-flex;gap:3px;margin:20px 0 20px;padding:4px;border:1px solid var(--dsw-alias-border-l2);border-radius:12px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 4%,transparent);flex-wrap:wrap}
.sm-page button,.sm-page input,.sm-page select,.sm-page textarea{font:inherit;color:inherit}
.sm-page button{display:inline-flex;align-items:center;justify-content:center;gap:6px;border:1px solid var(--dsw-alias-border-l2);border-radius:10px;background:var(--dsw-alias-bg-layer-1);padding:6px 13px;cursor:pointer;min-height:34px;transition:background .16s,border-color .16s,box-shadow .16s,color .16s,transform .08s}
.sm-page button:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover);border-color:var(--dsw-alias-border-l3)}
.sm-page button:active:not(:disabled){transform:translateY(1px)}
.sm-page button:disabled{opacity:.45;cursor:not-allowed}
.sm-page button:focus-visible,.sm-page input:focus-visible,.sm-page select:focus-visible,.sm-page textarea:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px}
.sm-tabs button{border:0;background:transparent;min-height:30px;padding:5px 14px;border-radius:9px;color:var(--dsw-alias-label-secondary);box-shadow:none;font-size:13px}
.sm-tabs button:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.sm-tabs button[aria-pressed=true]{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font-weight:600;box-shadow:inset 0 0 0 1px var(--dsw-alias-border-l3),0 1px 2px rgb(16 24 40 / 10%)}
.sm-page .sm-primary{background:var(--dsw-alias-brand-primary);border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-label-primary-foreground);font-weight:600;box-shadow:0 10px 22px -16px color-mix(in srgb,var(--dsw-alias-brand-primary) 65%,transparent)}
.sm-page .sm-primary:hover:not(:disabled){background:var(--dsw-alias-button-primary-hover);border-color:var(--dsw-alias-button-primary-hover);color:var(--dsw-alias-label-primary-foreground)}
.sm-page .sm-danger{color:var(--dsw-alias-state-error-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 32%,var(--dsw-alias-border-l2))}
.sm-page .sm-danger:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover-danger)}
.sm-page input:not([type=checkbox]),.sm-page select,.sm-page textarea{width:100%;min-width:0;border:1px solid var(--dsw-alias-border-l2);border-radius:10px;padding:8px 12px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);min-height:38px;transition:border-color .16s,box-shadow .16s}
.sm-page input:not([type=checkbox]):hover,.sm-page select:hover,.sm-page textarea:hover{border-color:var(--dsw-alias-border-l3)}
@supports (appearance:base-select) and selector(select::picker(select)){ @media (forced-colors:none){
  .sm-page .sm-tls-select{appearance:base-select}
  .sm-page .sm-tls-select::picker(select){appearance:base-select}
  .sm-page .sm-tls-select:not(:disabled){cursor:pointer}
  .sm-page .sm-tls-select::picker-icon{color:var(--dsw-alias-label-secondary)}
  .sm-page .sm-tls-select:open::picker-icon{rotate:180deg}
  .sm-page .sm-tls-select::picker(select){margin-block:4px;padding:4px;border:1px solid var(--dsw-alias-border-l2);border-radius:12px;background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-label-primary);box-shadow:0 10px 28px color-mix(in srgb,var(--dsw-alias-label-primary) 16%,transparent)}
  .sm-page .sm-tls-select option{min-height:36px;padding:6px 9px;border-radius:8px;gap:8px}
  .sm-page .sm-tls-select option:checked{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 10%,transparent);font-weight:600}
  .sm-page .sm-tls-select option:checked::checkmark{color:var(--dsw-alias-brand-primary)}
  .sm-page .sm-tls-select option:is(:hover,:focus-visible){background:color-mix(in srgb,var(--dsw-alias-brand-primary) 18%,var(--dsw-alias-bg-overlay))}
  .sm-page .sm-tls-select option:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:-2px}
} }
.sm-page input:not([type=checkbox]):focus,.sm-page select:focus,.sm-page textarea:focus{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:1px;border-color:var(--dsw-alias-state-business-primary);box-shadow:0 0 0 4px color-mix(in srgb,var(--dsw-alias-state-business-primary) 14%,transparent)}
.sm-page textarea{resize:vertical;min-height:100px}
.sm-page input[type=checkbox]{width:16px;height:16px;accent-color:var(--dsw-alias-state-business-primary);margin:0}
.sm-field{display:grid;gap:7px;font-size:13px;min-width:0}
.sm-field>span{color:var(--dsw-alias-label-secondary);font-size:12px;font-weight:500}
.sm-check{display:flex;align-items:flex-start;gap:9px;min-height:32px;padding-block:2px;font-size:13px;line-height:1.65;cursor:pointer}
.sm-check input{margin-top:3px;flex:none}
.sm-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.sm-card{border:1px solid var(--dsw-alias-border-l2);border-radius:16px;padding:20px;min-width:0;background:var(--dsw-alias-bg-layer-1);box-shadow:0 1px 2px rgb(16 24 40 / 5%),0 10px 24px -16px rgb(16 24 40 / 22%)}
.sm-card .sm-card{padding:14px;box-shadow:none;background:color-mix(in srgb,var(--dsw-alias-label-primary) 3%,transparent);border-color:var(--dsw-alias-border-l1)}
.sm-notice{position:relative;border:1px solid color-mix(in srgb,var(--dsw-alias-state-business-primary) 18%,var(--dsw-alias-border-l1));border-radius:12px;padding:12px 14px 12px 16px;white-space:pre-wrap;overflow-wrap:anywhere;margin:12px 0;background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 6%,transparent)}
.sm-notice::before{content:'';position:absolute;left:0;top:10px;bottom:10px;width:3px;border-radius:99px;background:var(--dsw-alias-state-business-primary)}
.sm-notice.sm-error{border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 26%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 7%,transparent);font-weight:600}
.sm-notice.sm-error::before{background:var(--dsw-alias-state-error-primary)}
.sm-error{color:var(--dsw-alias-state-error-primary)}
.sm-filter{display:grid;grid-template-columns:minmax(180px,2fr) minmax(140px,1fr) minmax(100px,1fr) minmax(100px,1fr) auto;gap:10px;margin:16px 0;padding:14px;border:1px solid var(--dsw-alias-border-l2);border-radius:12px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 4%,transparent)}
.sm-filter>button[type=submit]{min-height:38px}
.sm-columns{display:grid;grid-template-columns:minmax(280px,390px) minmax(0,1fr);gap:20px;margin-top:18px;align-items:start}
.sm-list{list-style:none;padding:0;margin:0;display:grid;gap:8px}
.sm-page .sm-mail{width:100%;display:grid;justify-items:stretch;gap:3px;text-align:start;padding:11px 12px;min-height:0;border-radius:10px;border:1px solid transparent;background:transparent;box-shadow:none;transition:background .16s,border-color .16s,box-shadow .16s}
.sm-page .sm-mail:not([aria-current=true]):hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover);border-color:transparent}
.sm-page .sm-mail[aria-current=true]{border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 30%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 8%,transparent);box-shadow:inset 3px 0 0 var(--dsw-alias-state-business-primary)}
.sm-mail strong{font-size:14px;line-height:1.4;font-weight:600;overflow-wrap:anywhere}
.sm-mail span{font-size:12.5px;color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere}
.sm-mail small{font-size:11.5px;color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere}
.sm-body{white-space:pre-wrap;overflow-wrap:anywhere;word-break:break-word;font:inherit;font-size:14.5px;line-height:1.75;margin:16px 0;max-width:100%;padding:16px;border-radius:12px;border:1px solid var(--dsw-alias-border-l1);background:color-mix(in srgb,var(--dsw-alias-label-primary) 3%,transparent)}
.sm-detail h2{margin-bottom:12px;overflow-wrap:anywhere}
.sm-detail dl,.sm-preview dl{display:grid;grid-template-columns:88px minmax(0,1fr);gap:8px 14px;font-size:13px;margin:0 0 16px;padding:14px;border-radius:12px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 3%,transparent)}
.sm-detail dt,.sm-preview dt{color:var(--dsw-alias-label-secondary);font-size:11.5px;letter-spacing:.04em;text-transform:uppercase;padding-top:2px}
.sm-detail dd,.sm-preview dd{margin:0;overflow-wrap:anywhere}
.sm-empty{padding:38px 16px;text-align:center;color:var(--dsw-alias-label-secondary);line-height:1.7;border:1px dashed var(--dsw-alias-border-l2);border-radius:14px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 2%,transparent)}
.sm-tags{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}
.sm-tags .sm-check{display:inline-flex;align-items:center;gap:6px;min-height:28px;padding:3px 10px;border-radius:999px;border:1px solid color-mix(in srgb,var(--dsw-alias-state-business-primary) 22%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 9%,transparent);font-size:12px;line-height:1.4}
.sm-tags .sm-check input{width:14px;height:14px;margin:0}
.sm-tags .sm-check:has(input:checked){background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 18%,transparent);border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 48%,transparent);font-weight:600}
.sm-preview{border:2px solid var(--dsw-alias-state-business-primary);padding:20px;border-radius:16px;background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 4%,transparent)}
.sm-preview-title{font-weight:600;margin:0 0 10px}
.sm-page .sm-preview pre{max-height:none}
.sm-footer{margin-top:16px}
.sm-page .sm-card>.sm-row.sm-footer{padding-top:12px;border-top:1px solid var(--dsw-alias-border-l1)}
.sm-picker{position:relative;min-width:0}
.sm-page .sm-picker-trigger{width:100%;display:flex;align-items:center;justify-content:space-between;gap:8px;border:1px solid var(--dsw-alias-border-l2);border-radius:10px;background:var(--dsw-alias-bg-layer-1);padding:8px 12px;text-align:start;cursor:pointer;min-height:38px}
.sm-picker-value{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sm-picker-caret{color:var(--dsw-alias-label-secondary);font-size:11px}
.sm-picker-panel{margin-top:6px;border:1px solid var(--dsw-alias-border-l2);border-radius:12px;background:var(--dsw-alias-bg-overlay);box-shadow:0 18px 44px rgb(0 0 0 / 28%);padding:8px;display:grid;gap:4px;max-height:300px;overflow:auto}
.sm-page input.sm-picker-search{width:100%;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);padding:6px 9px;font-size:13px;min-height:32px}
.sm-picker-list{display:grid;gap:2px}
.sm-picker-group{color:var(--dsw-alias-label-secondary);font-size:11.5px;font-weight:500;padding:8px 10px 2px;letter-spacing:.03em}
.sm-page .sm-picker-row{width:100%;display:flex;align-items:center;justify-content:space-between;gap:8px;border:0;background:transparent;color:var(--dsw-alias-label-primary);text-align:start;border-radius:8px;padding:8px 10px;cursor:pointer;min-height:32px}
.sm-page .sm-picker-row:hover{background:var(--dsw-alias-interactive-bg-hover)}
.sm-page .sm-picker-row.is-selected{background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 10%,transparent)}
.sm-picker-row.is-selected .sm-picker-check{color:var(--dsw-alias-state-business-primary)}
.sm-picker-empty{margin:8px 10px;color:var(--dsw-alias-label-secondary);font-size:13px}
.sm-page [role=status]{color:var(--dsw-alias-label-secondary);font-size:13px}
@media(max-width:980px){.sm-columns{display:flex;flex-direction:column;gap:16px}.sm-columns:has(.sm-detail)>section:first-child{max-height:46vh;overflow:auto;scroll-padding:4px}.sm-columns:has(.sm-detail)>.sm-detail{order:-1}.sm-filter{grid-template-columns:1fr 1fr}.sm-filter>button[type=submit]{grid-column:1/-1}}
@media(max-width:640px){.sm-grid,.sm-filter{grid-template-columns:1fr}.sm-page{padding-inline:16px}.sm-page input,.sm-page select,.sm-page textarea{font-size:16px}.sm-card{padding:16px}.sm-detail dl,.sm-preview dl{grid-template-columns:1fr;gap:2px}.sm-detail dt,.sm-preview dt{padding-top:8px}.sm-tabs{width:100%}.sm-tabs button{flex:1}}

/* Card header alignment */
.sm-row>h2{margin-bottom:0}
.sm-detail>.sm-row{margin-bottom:10px}
.sm-detail>.sm-row>h2{margin-bottom:0}

/* Settings dialog embedding: the host panel owns the page surface. */
.sm-embed{height:auto;overflow:visible;padding:0;background:none;font-size:13px}
.sm-embed .sm-wrap{max-width:none}
.sm-embed .sm-wrap>h1{font-size:18px;line-height:1.3;letter-spacing:-.01em;margin:0 0 6px}
.sm-embed .sm-wrap>h1+.sm-muted{font-size:13px}
.sm-embed .sm-tabs{margin:12px 0 16px}
.sm-embed .sm-card{padding:14px 16px;border-radius:12px}
.sm-embed .sm-card .sm-card{padding:12px}
.sm-embed h2{font-size:16px}

@media (pointer:coarse){.sm-page input:not([type=checkbox]),.sm-page select,.sm-page textarea{font-size:16px}}
@media (prefers-reduced-motion:reduce){.sm-page *,.sm-page *::before,.sm-page *::after{transition:none!important;transform:none!important}}
@media (hover:none){.sm-page .sm-mail:not([aria-current=true]):hover:not(:disabled){background:transparent;border-color:transparent}}
` + workspaceCss;
    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, 'en', en));
        ctx.effect(() => ctx.locale.register(NS, 'zh', zh));
        const translate = ctx.locale.bind(NS);
        function useT() {
          useSyncExternalStore(useCallback(fn => ctx.locale.subscribe(fn), []), useCallback(() => ctx.locale.getSnapshot(), []));
          return translate;
        }
        async function api(scope, action, args, signal) {
          const response = await fetch('/api/split-mail/' + scope + '/' + action, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-DSH-Mail-UI': '1' }, body: JSON.stringify(args || {}), credentials: 'same-origin', signal });
          let result;
          try { result = await response.json(); }
          catch { throw new Error(translate('failed') + ' (HTTP ' + response.status + ')'); }
          if (!response.ok || result.ok !== true) throw new Error(result.error?.message || (typeof result.error === 'string' ? result.error : translate('failed')));
          return result.value;
        }
        function useIO(scope) {
          const [busy, setBusy] = useState(0), [error, setError] = useState(''), [notice, setNotice] = useState('');
          const pending = useRef(new Map()), alive = useRef(true);
          useEffect(() => { alive.current = true; return () => { alive.current = false; for (const item of pending.current.values()) item.abort(); pending.current.clear(); }; }, []);
          const run = useCallback(async (key, action, args) => {
            pending.current.get(key)?.abort();
            const controller = new AbortController(); pending.current.set(key, controller);
            if (alive.current) { setBusy(pending.current.size); setError(''); }
            try { const value = await api(scope, action, args, controller.signal); return alive.current && !controller.signal.aborted ? value : null; }
            catch (e) { if (alive.current && !controller.signal.aborted) setError(e.message || translate('failed')); return null; }
            finally { if (pending.current.get(key) === controller) pending.current.delete(key); if (alive.current) setBusy(pending.current.size); }
          }, [scope]);
          const cancel = () => { for (const c of pending.current.values()) c.abort(); pending.current.clear(); setBusy(0); setNotice(translate('cancelled')); };
          return { run, busy, error, notice, setNotice, setError, cancel };
        }
        function Button({ children, ...props }) { return h('button', { type: 'button', ...props }, children); }
        function Field({ label, children }) { return h('label', { className: 'sm-field' }, h('span', null, label), children); }
        function Check({ label, ...props }) { return h('label', { className: 'sm-check' }, h('input', { type: 'checkbox', ...props }), h('span', null, label)); }
        function Feedback({ io }) { const t = useT(); return h(React.Fragment, null, io.error && h('div', { className: 'sm-notice sm-error', role: 'alert' }, io.error), io.notice && h('div', { className: 'sm-notice', role: 'status' }, io.notice), io.busy > 0 && h('div', { className: 'sm-row', role: 'status' }, h('span', null, t('busy')), h(Button, { onClick: io.cancel }, t('cancel')))); }
        function Icon({ size = 18 }) { return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, 'aria-hidden': true }, h('rect', { x: 3, y: 5, width: 18, height: 14, rx: 3 }), h('path', { d: 'm4 7 8 6 8-6' })); }
        function Pager({ offset, next, total, busy, onPage }) { const t = useT(); return h('div', { className: 'sm-row sm-spread sm-footer' }, h('span', { className: 'sm-muted' }, t('total') + ' ' + total + ' · ' + t('page') + ' ' + (Math.floor(offset / 25) + 1)), h('div', { className: 'sm-row' }, h(Button, { disabled: busy || offset === 0, onClick: () => onPage(Math.max(0, offset - 25)) }, t('previous')), h(Button, { disabled: busy || next == null, onClick: () => onPage(next) }, t('next')))); }

        function ModelPicker({ models, value, onChange }) {
          const t = useT();
          const [open, setOpen] = useState(false), [query, setQuery] = useState('');
          const box = useRef(null);
          useEffect(() => {
            if (!open) return undefined;
            const onDown = event => { if (box.current && !box.current.contains(event.target)) setOpen(false); };
            document.addEventListener('mousedown', onDown);
            return () => document.removeEventListener('mousedown', onDown);
          }, [open]);
          const [providerId, modelId] = value ? value.split('|') : ['', ''];
          const selected = (models?.providers || []).find(provider => provider.id === providerId);
          const selectedName = selected?.models.find(model => model.id === modelId)?.name;
          const label = value ? (selected?.name || providerId) + ' / ' + (selectedName || modelId)
            : models?.default?.provider && models.default.model ? t('followDefault') + ' (' + analysisRouteLabel(models.default) + ')' : t('followDefault');
          const needle = query.trim().toLocaleLowerCase();
          const groups = (models?.providers || [])
            .map(provider => ({
              ...provider,
              models: provider.models.filter(model => !needle || (provider.name + ' ' + model.name + ' ' + model.id).toLocaleLowerCase().includes(needle)),
            }))
            .filter(provider => provider.models.length > 0);
          const choose = (provider, model) => {
            onChange(provider, model);
            setOpen(false);
            setQuery('');
          };
          return h('div', { className: 'sm-picker', ref: box, onKeyDown: event => { if (event.key === 'Escape' && open) { event.stopPropagation(); setOpen(false); } } },
            h('button', { type: 'button', className: 'sm-picker-trigger', 'aria-haspopup': 'listbox', 'aria-expanded': open, onClick: () => setOpen(current => !current) },
              h('span', { className: 'sm-picker-value' }, label),
              h('span', { className: 'sm-picker-caret', 'aria-hidden': true }, '\u25be')),
            open && h('div', { className: 'sm-picker-panel' },
              h('input', { className: 'sm-picker-search', value: query, placeholder: t('searchModel'), 'aria-label': t('searchModel'), onChange: event => setQuery(event.target.value) }),
              h('div', { className: 'sm-picker-list', role: 'listbox', 'aria-label': t('analysisModel') },
                h('button', { type: 'button', role: 'option', 'aria-selected': !value, className: 'sm-picker-row' + (value ? '' : ' is-selected'), onClick: () => choose('', '') },
                  h('span', null, models?.default?.provider && models.default.model ? t('followDefault') + ' (' + analysisRouteLabel(models.default) + ')' : t('followDefault')), !value && h('span', { className: 'sm-picker-check', 'aria-hidden': true }, '\u2713')),
                groups.map(provider => h(React.Fragment, { key: provider.id },
                  h('div', { className: 'sm-picker-group' }, provider.name),
                  provider.models.map(model => {
                    const active = provider.id === providerId && model.id === modelId;
                    return h('button', { key: provider.id + '|' + model.id, type: 'button', role: 'option', 'aria-selected': active, className: 'sm-picker-row' + (active ? ' is-selected' : ''), onClick: () => choose(provider.id, model.id) },
                      h('span', null, model.name),
                      active && h('span', { className: 'sm-picker-check', 'aria-hidden': true }, '\u2713'));
                  }))),
                !groups.length && h('p', { className: 'sm-picker-empty', role: 'status' }, t('noModels')))));
        }
        function Settings({ scope }) {
          const t = useT(), io = useIO(scope);
          const [accounts, setAccounts] = useState([]), [options, setOptions] = useState(null), [models, setModels] = useState(null), [form, setForm] = useState(null), [secret, setSecret] = useState(''), [remove, setRemove] = useState(null);
          const [categoryText, setCategoryText] = useState(''), [tagText, setTagText] = useState(''), [purge, setPurge] = useState(false);
          const [analysis, setAnalysis] = useState(null), [approval, setApproval] = useState(null), [revoked, setRevoked] = useState(false);
          const load = async () => { const [a, o, m] = await Promise.all([io.run('accounts', 'accounts'), io.run('options', 'options'), io.run('models', 'models')]); if (a) setAccounts(a.accounts || []); if (o) { setOptions(o.options); setAnalysis(o.analysis); setApproval(null); setRevoked(false); setCategoryText(o.options.categories.join('\n')); setTagText(o.options.tags.join('\n')); } if (m) setModels(m); };
          const configured = options?.analysis_provider && options.analysis_model;
          const fallback = models?.default ?? (analysis?.route?.mode === 'default' ? analysis.route : null);
          const route = configured ? { provider:options.analysis_provider, model:options.analysis_model, mode:'explicit' }
            : fallback?.provider && fallback.model ? { provider:fallback.provider, model:fallback.model, mode:'default' } : null;
          const keepConsent = !revoked && (sameAnalysisRoute(approval,route) || analysis?.confirmed && sameAnalysisRoute(analysis.route,route));
          const changeModel = (provider, model) => {
            if(provider===options.analysis_provider && model===options.analysis_model)return;
            setApproval(null); setRevoked(true);
            setOptions(o=>({...o,analysis_provider:provider,analysis_model:model,auto_analyze:false}));
          };
          const refreshModel = async () => { const result=await io.run('models','models'); if(result) { if(!configured && !sameAnalysisRoute(route,{...result.default,mode:'default'})) {setApproval(null);setRevoked(true);setOptions(o=>({...o,auto_analyze:false}));} setModels(result); } };
          useEffect(() => { void load(); }, []);
          const change = (k, v) => setForm(f => ({ ...f, [k]: v }));
          const option = (k, v) => setOptions(o => ({ ...o, [k]: v }));
          const lines = text => [...new Set(text.split(/\r?\n/).map(v => v.trim()).filter(Boolean))];
          const start = a => { setSecret(''); setRemove(null); setPurge(false); setForm(a ? { ...a } : { name: '', username: '', imap_host: '', imap_port: 993, imap_tls: 'ssl', smtp_host: '', smtp_port: 465, smtp_tls: 'ssl', enabled: false, allow_private: false, proxy: '' }); };
          const saveAccount = async e => { e.preventDefault(); const result = await io.run('save-account', 'account_save', { account: form, ...(secret ? { secret } : {}) }); if (result) { setForm(null); setSecret(''); await load(); io.setNotice(t('saved')); } };
          const saveOptions = async e => { e.preventDefault(); const result = await io.run('save-options', 'settings_save', { options: { ...options, categories: lines(categoryText), tags: lines(tagText), analysis_consent: !!keepConsent, auto_analyze: !!keepConsent && options.auto_analyze }, ...(sameAnalysisRoute(approval,route)?{analysis_confirmation:route}:{}) }); if (result) { setOptions(result.options); setAnalysis(result.analysis); setApproval(null); setRevoked(false); io.setNotice(t('saved')); } };
          return h('div', { className: 'sm-stack' }, h(Feedback, { io }), h('section', { className: 'sm-card' }, h('div', { className: 'sm-row sm-spread' }, h('h2', null, t('accounts')), h(Button, { onClick: () => start(), disabled: !!io.busy }, t('addAccount'))), h('p', { className: 'sm-muted' }, t('disconnectHelp')),
            !accounts.length && !io.busy && h('p', { className: 'sm-empty' }, t('noAccounts')),
            accounts.map(a => h('article', { className: 'sm-card sm-footer', key: a.id }, h('div', { className: 'sm-row sm-spread' }, h('div', null, h('strong', null, a.name || a.username), h('div', { className: 'sm-muted' }, a.username), h('div', { className: 'sm-muted' }, a.imap_host + ' · ' + a.imap_tls + ' · ' + ((a.has_secret || a.has_password) ? t('hasSecret') : t('noSecret'))), h('div', { className: 'sm-muted', role: 'status' }, (a.enabled ? t('enabled') : t('disabled')) + ' · ' + (a.sync?.last_sync ? t('lastSync') + ' ' + a.sync.last_sync : t('neverSynced')) + (a.sync?.skipped ? ' · ' + t('skipped') + ': ' + a.sync.skipped : '') + (a.sync?.fresh_remaining ? ' · ' + t('pendingFresh') + ': ' + a.sync.fresh_remaining : '') + (a.sync?.retry ? ' · ' + t('pendingRetry') + ': ' + a.sync.retry : '') + (a.sync?.uidvalidity_reset ? ' · ' + t('mailboxReset') : '')), a.sync?.error && h('div', { className: 'sm-notice sm-error', role: 'alert' }, a.sync.error)), h('div', { className: 'sm-row' }, h(Button, { disabled: !!io.busy, onClick: () => start(a) }, t('edit')), h(Button, { disabled: !!io.busy, onClick: () => { setPurge(false); setRemove(a); } }, t('disconnect')))), remove?.id === a.id && h('div', { className: 'sm-notice' }, h('p', null, t('disconnectHelp')), h('div', { className: 'sm-row' }, h(Button, { disabled: !!io.busy, onClick: async () => { const r = await io.run('disconnect', 'account_delete', { account_id: a.id, purge: false }); if (r) { setRemove(null); await load(); } } }, t('confirmDisconnect')), !purge && h(Button, { disabled: !!io.busy, onClick: () => setPurge(true) }, t('purgeHistory')), purge && h(Button, { className: 'sm-danger', disabled: !!io.busy, onClick: async () => { const r = await io.run('purge', 'account_delete', { account_id: a.id, purge: true, confirm_purge: true }); if (r) { setRemove(null); setPurge(false); await load(); } } }, t('confirmPurge')), h(Button, { onClick: () => { setRemove(null); setPurge(false); } }, t('keep'))), purge && h('p', { className: 'sm-error', role: 'alert' }, t('purgeWarning'))))),
            form && h('form', { onSubmit: saveAccount, className: 'sm-card sm-stack sm-footer', autoComplete: 'off' }, h('h3', null, form.id ? t('edit') : t('addAccount')), h('p', { className: 'sm-muted' }, t('connectionChange')), h('div', { className: 'sm-grid' }, ['name', 'username', 'imap_host', 'imap_port', 'smtp_host', 'smtp_port', 'proxy'].map(k => h(Field, { key: k, label: t(({ imap_host: 'imapHost', imap_port: 'imapPort', smtp_host: 'smtpHost', smtp_port: 'smtpPort', proxy: 'proxy' })[k] || k) }, h('input', { value: form[k] ?? '', required: !['name', 'proxy'].includes(k), type: k.endsWith('port') ? 'number' : k === 'username' ? 'email' : 'text', min: 1, max: 65535, placeholder: k === 'proxy' ? 'socks5h://127.0.0.1:1080' : undefined, onChange: e => change(k, k.endsWith('port') ? Number(e.target.value) : e.target.value) }))), ['imap_tls', 'smtp_tls'].map(k => h(Field, { key: k, label: t(k === 'imap_tls' ? 'imapTls' : 'smtpTls') }, h('select', { className: 'sm-tls-select', value: form[k], onChange: e => change(k, e.target.value) }, h('option', { value: 'ssl' }, t('secure')), h('option', { value: 'starttls' }, t('starttls')))))), h(Field, { label: t('secret') }, h('input', { type: 'password', value: secret, autoComplete: 'new-password', onChange: e => setSecret(e.target.value) })), h('p', { className: 'sm-muted' }, t('secretHint')), h(Check, { label: t('enabled'), checked: form.enabled, onChange: e => change('enabled', e.target.checked) }), h(Check, { label: t('allowPrivate'), checked: form.allow_private, onChange: e => change('allow_private', e.target.checked) }), h('p', { className: 'sm-muted' }, t('privateHelp')), h('div', { className: 'sm-row' }, h('button', { type: 'submit', className: 'sm-primary', disabled: !!io.busy }, t('save')), h(Button, { disabled: !!io.busy, onClick: () => { setSecret(''); setForm(null); } }, t('cancelPreview'))))),
            options ? h('form', { onSubmit: saveOptions, className: 'sm-card sm-stack' }, h('h2', null, t('options')), h('p', { className: 'sm-muted' }, t('autoOff')), h('div', { className: 'sm-grid' }, h(Field, { label: t('categories') }, h('textarea', { value: categoryText, onChange: e => setCategoryText(e.target.value), required: true })), h(Field, { label: t('allowedTags') }, h('textarea', { value: tagText, onChange: e => setTagText(e.target.value) }))), h(Field, { label: t('defaultCategory') }, h('select', { value: options.default_category, onChange: e => option('default_category', e.target.value) }, lines(categoryText).map(c => h('option', { key: c, value: c }, c)))), h(Check, { label: t('autoSync'), checked: options.auto_sync, onChange: e => option('auto_sync', e.target.checked) }), h('div', { className: 'sm-grid' }, [['sync_interval_minutes', 'interval', 1, 1440], ['initial_days', 'initialDays', 1, 3650], ['max_messages', 'maxMessages', 1, 200], ['max_bytes', 'maxBytes', 1024, 26214400]].map(([k, label, min, max]) => h(Field, { key: k, label: t(label) }, h('input', { type: 'number', min, max, required: true, value: options[k], onChange: e => option(k, Number(e.target.value)) })))), h(Field, { label: t('analysisModel') }, h(ModelPicker, { models, value: configured ? options.analysis_provider + '|' + options.analysis_model : '', onChange:changeModel })), h('p', { className: 'sm-muted' }, t('analysisModelHint')), h('div', { className:'sm-row' }, h('strong',null,t('routeLabel')+': '+(route?analysisRouteLabel(route):t('routeUnavailable'))), h(Button,{disabled:!!io.busy,onClick:refreshModel},t('refreshModel'))), !keepConsent && h('p',{className:'sm-muted'},t('reauthorizeAnalysis')), h(Check, { label: t('analysisConsent'), checked: !!keepConsent, disabled: !route, onChange: e => { setApproval(e.target.checked ? route : null); setRevoked(!e.target.checked); if(!e.target.checked) option('auto_analyze',false); } }), h(Check, { label: t('autoAnalyze'), checked: !!keepConsent && options.auto_analyze, disabled: !keepConsent, onChange: e => option('auto_analyze', e.target.checked) }), h('div', null, h('button', { type: 'submit', disabled: !!io.busy, className: 'sm-primary' }, t('saveOptions')))) : h('p', { role: 'status' }, t('optionsLoading')));
        }
        function DraftEditor({ scope, accounts, initial, onSaved, onRetain }) {
          const t = useT(), io = useIO(scope);
          const [draft, setDraft] = useState(initial), [recipientText, setRecipientText] = useState(initial._recipientText ?? (initial.to || []).join(', ')), [dirty, setDirty] = useState(!initial.id || initial._restored === true), [preview, setPreview] = useState(null), [deleting, setDeleting] = useState(false);
          const previewRef = useRef(null);
          useEffect(() => { if (preview) previewRef.current?.focus(); }, [preview]);
          const locked = draft.status && !['draft', 'failed'].includes(draft.status);
          const keep = (next, recipients) => { onRetain(draftSnapshot(scope,next,recipients)); setDirty(true); setPreview(null); setDeleting(false); };
          const change = (k,v) => { const next={...draft,[k]:v}; setDraft(next); keep(next,recipientText); };
          const changeRecipients = value => { setRecipientText(value); keep(draft,value); };
          const save = async e => { e.preventDefault(); setPreview(null); const to=recipientText.split(/[,;\n]/).map(x=>x.trim()).filter(Boolean); const snapshot=draftSnapshot(scope,draft,recipientText); if(!snapshot)return; const result = await io.run('save', 'draft', { operation:'save',draft:{...snapshot.draft,to} }); if (result) { setDraft(result.draft); setRecipientText(result.draft.to.join(', ')); setDirty(false); onSaved(result.draft); io.setNotice(t('saved')); } };
          const statusText = status => ({ accepted: t('accepted'), unknown: t('unknown'), failed: t('sendFailed'), sending: t('sending'), draft: t('draft') })[status] || status;
          return h('section', { className: 'sm-card sm-stack' }, h(Feedback, { io }), h('h2', null, draft.id ? t('draft') : t('newDraft')), h('p', { className: 'sm-muted' }, t('draftHint')), draft.status && h('p', { role: 'status' }, t('status') + ': ' + statusText(draft.status)), locked && h('p', { className: 'sm-notice' }, t('readOnlyDraft')), h('form', { onSubmit: save, className: 'sm-stack' }, h(Field, { label: t('from') }, h('select', { value: draft.mailbox_id || '', disabled: locked || !!io.busy, required: true, onChange: e => change('mailbox_id', e.target.value) }, h('option', { value: '' }, '—'), accounts.map(a => h('option', { key: a.id, value: a.id, disabled: !a.enabled }, (a.name ? a.name + ' · ' : '') + a.username)))), h(Field, { label: t('recipients') }, h('input', { value:recipientText, required:true, readOnly:locked || !!io.busy, onChange:e=>changeRecipients(e.target.value) })), h(Field, { label: t('subject') }, h('input', { value: draft.subject || '', readOnly: locked || !!io.busy, onChange: e => change('subject', e.target.value) })), h(Field, { label: t('body') }, h('textarea', { rows: 14, value: draft.body || '', readOnly: locked || !!io.busy, onChange: e => change('body', e.target.value) })), h('div', { className: 'sm-row' }, h('button', { type: 'submit', disabled: !!io.busy || locked, className: 'sm-primary' }, t('saveDraft')), dirty && h('span', { className: 'sm-muted' }, t('unsaved')), h(Button, { disabled: !!io.busy || dirty || !draft.id || locked, onClick: async () => { const r = await io.run('preview', 'send_preview', { draft_id: draft.id, version: draft.version }); if (r) setPreview(r); } }, t('preview')), h(Button, { disabled: !!io.busy || !draft.id || locked, onClick: () => { setDeleting(true); setPreview(null); } }, t('deleteDraft')))),
            deleting && h('div', { className: 'sm-notice' }, h('p', null, t('deleteHelp')), h('div', { className: 'sm-row' }, h(Button, { disabled: !!io.busy, onClick: async () => { const r = await io.run('delete', 'draft', { operation: 'delete', draft_id: draft.id, version: draft.version }); if (r) onSaved(null); } }, t('confirmDelete')), h(Button, { onClick: () => setDeleting(false), disabled: !!io.busy }, t('cancelPreview')))),
            preview && h('section', { className: 'sm-preview', role: 'group', 'aria-labelledby': 'sm-preview-title', tabIndex: -1, ref: previewRef, onKeyDown: e => { if (e.key === 'Escape') setPreview(null); } }, h('h2', { id: 'sm-preview-title' }, t('previewTitle')), h('p', { className: 'sm-muted' }, t('previewWarning')), h('dl', null, [['scope', t(scope)], ['from', preview.preview.from], ['to', (preview.preview.to || []).join(', ')], ['subject', preview.preview.subject]].map(([k, v]) => h(React.Fragment, { key: k }, h('dt', null, t(k)), h('dd', null, v)))), h('h3', null, t('body')), h('pre', { className: 'sm-body' }, preview.preview.body), !preview.confirmation_id && h('p', { role: 'alert' }, t('previewTokenMissing')), h('div', { className: 'sm-row' }, h(Button, { className: 'sm-primary', disabled: !!io.busy || !preview.confirmation_id, onClick: async () => { const p = preview; setPreview(null); const r = await io.run('send', 'send', { draft_id: p.preview.draft_id, version: p.preview.version, account_version: p.preview.account_version, confirmation_id: p.confirmation_id }); if (r) { if (r.draft) setDraft(r.draft); io.setNotice(r.detail || statusText(r.status) || t('done')); if(r.draft)onSaved(r.draft); } } }, t('send')), h(Button, { disabled: !!io.busy, onClick: () => setPreview(null) }, t('cancelPreview')))));
        }
        function MailPage({ scope }) {
          const t = useT(), io = useIO(scope);
          const [tab, setTab] = useState('inbox'), [accounts, setAccounts] = useState([]), [options, setOptions] = useState(null), [list, setList] = useState({ messages: [], total: 0, next_offset: null }), [offset, setOffset] = useState(0);
          const [query, setQuery] = useState(''), [search, setSearch] = useState(''), [mailbox, setMailbox] = useState(''), [category, setCategory] = useState(''), [tag, setTag] = useState('');
          const [analysis, setAnalysis] = useState(null);
          const [selected, setSelected] = useState(null), [readResult, setReadResult] = useState(null), [choice, setChoice] = useState(''), [manualTags, setManualTags] = useState([]);
          const [drafts, setDrafts] = useState({ drafts: [], total: 0, next_offset: null }), [draftOffset, setDraftOffset] = useState(0), [editor, setEditor] = useState(null), [revision, setRevision] = useState(0);
          const [recovery, setRecovery] = useState(()=>readCompose(scope)), [discardRecovery, setDiscardRecovery] = useState(false), [storageWarning, setStorageWarning] = useState(false);
          const recoveryRef=useRef(recovery), composeEpoch=useRef(0), recoveryHeading=useRef(null);
          const selection = useRef(null), listTicket = useRef(0);
          const retainDraft = value => { recoveryRef.current=value; setRecovery(value); setStorageWarning(!retainCompose(scope,value)); };
          useEffect(()=>{if(!storageWarning || !recovery)return;const warn=e=>{e.preventDefault();e.returnValue='';};window.addEventListener('beforeunload',warn);return()=>window.removeEventListener('beforeunload',warn);},[storageWarning,!!recovery]);
          const bootstrap = async () => { const [a, o] = await Promise.all([io.run('accounts', 'accounts'), io.run('options', 'options')]); if (a) setAccounts(a.accounts || []); if (o) { setOptions(o.options); setAnalysis(o.analysis); } };
          useEffect(() => { void bootstrap(); }, [revision, tab]);
          useEffect(() => { if (tab !== 'inbox') return; const ticket = ++listTicket.current; io.run('list', search ? 'search' : 'list', { query: search, mailbox_id: mailbox || undefined, category: category || undefined, tag: tag || undefined, offset, limit: 25 }).then(r => { if (r && ticket === listTicket.current) setList(r); }); }, [tab, search, mailbox, category, tag, offset, revision]);
          useEffect(() => { if (tab === 'drafts') io.run('draft-list', 'draft', { operation: 'list', offset: draftOffset, limit: 25 }).then(r => { if (r) setDrafts(r); }); }, [tab, draftOffset, revision]);
          const selectMail = async (id, start = 0) => { selection.current = id; setSelected(id); if (!start) setReadResult(null); const r = await io.run('read', 'read', { mail_id: id, offset: start, limit: 12000 }); if (r && selection.current === id) { setReadResult(r); setChoice(r.mail.category || ''); setManualTags(r.mail.manual_tags || []); } };
          const refresh = () => setRevision(n => n + 1);
          const syncNotice = r => {
            const rows=r.results || [], notice=[t('syncDone') + ': ' + r.imported];
            for (const [field,key] of [['fresh_remaining','pendingFresh'],['retry_remaining','pendingRetry'],['removed','removedMail']]) {
              const count=rows.reduce((sum,row)=>sum+(row[field]||0),0); if(count) notice.push(t(key)+': '+count);
            }
            const skipped=rows.reduce((sum,row)=>sum+(row.skipped?.length||0),0);
            if(skipped)notice.push(t('skipped')+': '+skipped);
            if(rows.some(row=>row.uidvalidity_reset))notice.push(t('mailboxReset'));
            if(rows.some(row=>row.analysis_errors?.some(e=>['CONSENT_REQUIRED','MODEL_UNAVAILABLE'].includes(e.code))))notice.push(t('reauthorizeAnalysis'));
            if(r.errors?.length)notice.push(t('partial'),...r.errors.map(e=>e.message));
            return notice.join('\n');
          };
          const updateMail = async (action, args) => { const id = selected; const r = await io.run('modify-mail', action, args); if (r && selection.current === id) { await selectMail(id, readResult?.body_offset || 0); refresh(); io.setNotice(t('saved')); } };
          const navigate = next => { if(next===tab)return; composeEpoch.current++; setEditor(null); setDiscardRecovery(false); setTab(next); };
          const blockedCompose = () => { if(!recoveryRef.current)return false; recoveryHeading.current?.focus(); return true; };
          const compose = initial => { if(blockedCompose())return; setEditor({ ...initial, _key:++composeEpoch.current }); setTab('drafts'); };
          const openDraft = async id => {
            if(blockedCompose())return;
            const ticket=++composeEpoch.current;
            const result=await io.run('draft-get','draft',{operation:'get',draft_id:id});
            if(result && composeEpoch.current===ticket && !blockedCompose())setEditor({...result.draft,_key:ticket});
          };
          const restoreDraft = () => {
            const saved=recoveryRef.current;
            if(!saved)return;
            setDiscardRecovery(false);setTab('drafts');
            setEditor({...saved.draft,_recipientText:saved.recipientText,_restored:true,_key:++composeEpoch.current});
          };
          const discardLocal = () => { composeEpoch.current++;retainDraft(null);setDiscardRecovery(false);setEditor(null); };
          const m = readResult?.mail, newDraft = () => compose({ mailbox_id: accounts.find(a => a.enabled)?.id || '', to: [], subject: '', body: '' });
          const content = tab === 'configure' ? h(Settings, { scope, key: scope + '-settings' }) : tab === 'drafts' ? h('div', { className: 'sm-stack' }, h('div', { className: 'sm-columns' }, h('section', { className: 'sm-card', 'aria-label': t('drafts') }, !drafts.drafts.length && h('p', { className: 'sm-empty' }, t('noDrafts')), h('ul', { className: 'sm-list' }, drafts.drafts.map(d => h('li', { key: d.id }, h(Button, { className: 'sm-mail', 'aria-current': editor?.id === d.id ? 'true' : undefined, disabled: !!io.busy, onClick: () => openDraft(d.id) }, h('strong', null, d.subject || '—'), h('span', null, (d.to || []).join(', ')), h('small', null, d.status))))), h(Pager, { offset: draftOffset, next: drafts.next_offset, total: drafts.total, busy: !!io.busy, onPage: setDraftOffset })), editor ? h(DraftEditor, { key: editor._key, scope, accounts, initial:editor,onRetain:retainDraft,onSaved:saved=>{refresh();retainDraft(null);setDiscardRecovery(false);setEditor(current=>saved&&current?{...saved,_key:current._key}:null);} }) : h('p', { className: 'sm-empty' }, t(drafts.drafts.length ? 'chooseDraft' : 'noDrafts')))) : h(React.Fragment, null,
            h('form', { className: 'sm-filter', onSubmit: e => { e.preventDefault(); setOffset(0); setSearch(query); } }, h('input', { value: query, onChange: e => setQuery(e.target.value), placeholder: t('query'), 'aria-label': t('query') }), h('select', { value: mailbox, 'aria-label': t('account'), onChange: e => { setMailbox(e.target.value); setOffset(0); setSelected(null); setReadResult(null); selection.current = null; } }, h('option', { value: '' }, t('allAccounts')), accounts.map(a => h('option', { key: a.id, value: a.id }, a.name || a.username))), h('select', { value: category, 'aria-label': t('category'), onChange: e => { setCategory(e.target.value); setOffset(0); } }, h('option', { value: '' }, t('allCategories')), (options?.categories || []).map(c => h('option', { value: c, key: c }, c))), h('select', { value: tag, 'aria-label': t('tags'), onChange: e => { setTag(e.target.value); setOffset(0); } }, h('option', { value: '' }, t('allTags')), (options?.tags || []).map(c => h('option', { value: c, key: c }, c))), h('button', { type: 'submit', disabled: !!io.busy }, t('search'))),
             !accounts.length && h('div', { className: 'sm-notice' }, t('noAccounts'), ' ', h(Button, { onClick: () => setTab('configure') }, t('configure'))),
            h('div', { className: 'sm-columns' }, h('section', { className: 'sm-card', 'aria-label': t('inbox') }, !list.messages.length && h('p', { className: 'sm-empty' }, t('noMail')), h('ul', { className: 'sm-list' }, list.messages.map(mail => h('li', { key: mail.id }, h(Button, { className: 'sm-mail', 'aria-current': selected === mail.id ? 'true' : undefined, onClick: () => selectMail(mail.id) }, h('strong', null, mail.subject || '—'), h('span', null, mail.sender), h('small', null, [mail.date, mail.category, ...(mail.tags || [])].filter(Boolean).join(' · ')), mail.analysis_error && h('small', null, mail.analysis_error))))), h(Pager, { offset, next: list.next_offset, total: list.total, busy: !!io.busy, onPage: setOffset })),
            m ? h('article', { className: 'sm-card sm-detail', 'aria-label': t('read') }, h('h2', null, m.subject || '—'), h('dl', null, [['from', m.sender], ['to', m.to], ['account', accounts.find(a => a.id === m.mailbox_id)?.username || m.mailbox_id]].map(([k, v]) => h(React.Fragment, { key: k }, h('dt', null, t(k)), h('dd', null, v)))), h('p', { className: 'sm-muted' }, t('safeBody')), m.summary && h('section', { className: 'sm-notice' }, h('h3', null, t('summary')), h('pre', { className: 'sm-body' }, m.summary)), h('pre', { className: 'sm-body', tabIndex: 0 }, m.body), h('div', { className: 'sm-muted' }, t('bodyPart') + ': ' + readResult.body_offset + '–' + (readResult.body_offset + m.body.length) + ' / ' + readResult.body_length), readResult.next_offset != null && h(Button, { disabled: !!io.busy, onClick: () => selectMail(m.id, readResult.next_offset) }, t('moreBody')), h('div', { className: 'sm-row sm-footer' }, h(Button, { disabled: !!io.busy || !analysis?.confirmed, title: analysis?.confirmed ? t('analyzeHint') : t('reauthorizeAnalysis'), onClick: () => updateMail('analyze', { mail_ids: [m.id], retry_failed: !!m.analysis_error, analysis_route:analysis.route }) }, m.analysis_error ? t('retry') : t('analyze')), h(Button, { className: 'sm-primary', onClick: () => compose({ mailbox_id: m.mailbox_id, reply_to_id: m.id, to: [m.sender.match(/<([^>]+)>/)?.[1] || m.sender], subject: /^re:/i.test(m.subject) ? m.subject : 'Re: ' + m.subject, body: '' }) }, t('reply'))), h('p', { className: 'sm-muted' }, t('routeLabel') + ': ' + (analysis?.route ? analysisRouteLabel(analysis.route) : t('routeUnavailable')) + ' · ' + (analysis?.confirmed ? t('analyzeHint') : t('reauthorizeAnalysis'))), h('div', { className: 'sm-row' }, h(Field, { label: t('category') }, h('select', { value: choice, onChange: e => setChoice(e.target.value) }, (options?.categories || []).map(c => h('option', { value: c, key: c }, c)))), h(Button, { disabled: !!io.busy || !choice, onClick: () => updateMail('classify', { mail_id: m.id, category: choice }) }, t('save'))), h('h3', { className: 'sm-footer' }, t('tags')), h('div', { className: 'sm-tags' }, (options?.tags || []).map(v => h(Check, { key: v, label: v, checked: manualTags.includes(v), onChange: e => setManualTags(old => e.target.checked ? [...old, v] : old.filter(x => x !== v)) }))), h(Button, { disabled: !!io.busy, onClick: () => updateMail('tag', { mail_id: m.id, tags: manualTags, mode: 'replace' }) }, t('save')), m.ai_tags?.length > 0 && h('p', { className: 'sm-muted' }, t('aiTags') + ': ' + m.ai_tags.join(', '))) : h('p', { className: 'sm-empty', role: 'status' }, selected ? t('loading') : t('chooseMail'))));
          return h('div', { className: 'sm-page dwp-page' }, h('style', null, css), h('div', { className: 'sm-wrap dwp-content' },
            h('header', { className: 'dwp-heading' },
              h('div', { className: 'dwp-identity' }, h('span', { className: 'dwp-mark' }, h(Icon, { size: 22 })), h('div', { className: 'dwp-copy' }, h('h1', null, t(scope)))),
              tab !== 'configure' && h('div', { className: 'dwp-actions' }, h(Button, { className: 'sm-primary', disabled: tab === 'inbox' && !accounts.length, onClick: newDraft }, t('newDraft')))),
            h('div', { className: 'sm-module-bar' }, h('nav', { className: 'sm-tabs dwp-segments', 'aria-label': t(scope) }, ['inbox', 'drafts', 'configure'].map(k => h(Button, { key: k, 'aria-pressed': tab === k, onClick: () => navigate(k) }, t(k)))),
              tab === 'inbox' && h('div', { className: 'sm-row' }, h(Button, { disabled: !!io.busy || !accounts.some(a => a.enabled), onClick: async () => { const r = await io.run('sync', 'sync', { mailbox_id: mailbox || undefined }); if (r) { refresh(); io.setNotice(syncNotice(r)); } } }, t('sync')), h(Button, { disabled: !!io.busy, onClick: refresh }, t('refresh')))),
            h(Feedback, { io }),
            recovery && h('section',{className:'sm-notice sm-stack', 'aria-label':t('recoverDraft')},
              h('p',{ref:recoveryHeading,tabIndex:-1},t('recoveryHelp')),
              storageWarning && h('p',{role:'alert'},t('storageDraftWarning')),
              discardRecovery ? h(React.Fragment,null,h('p',null,t('discardRecoveryQuestion')),
                h('div',{className:'sm-row'},h(Button,{className:'sm-danger',onClick:discardLocal},t('discardDraftChanges')),h(Button,{onClick:()=>setDiscardRecovery(false)},t('keepDraftChanges'))))
                : h('div',{className:'sm-row'},h(Button,{onClick:restoreDraft},t('recoverDraft')),h(Button,{onClick:()=>setDiscardRecovery(true)},t('discardDraftChanges')))),
            content));
        }

        function ToolAccess() {
          const t = useT(), io = useIO('personal');
          const [state, setState] = useState(null);
          const load = async () => { const value = await io.run('tool-access', 'tool_access', {}); if (value) setState(value); };
          useEffect(() => { void load(); }, []);
          const toggle = (kind, id) => setState(current => {
            if (!current) return current;
            const list = current[kind] || [];
            return { ...current, [kind]: list.includes(id) ? list.filter(x => x !== id) : [...list, id] };
          });
          const save = async () => {
            if (!state) return;
            const result = await io.run('tool-access-save', 'tool_access_save', { personal: state.personal, work: state.work });
            if (result) { setState(result); io.setNotice(t('toolAccessSaved')); }
          };
          if (!state && !io.busy) return h('section', { className: 'sm-card' }, h(Feedback, { io }), h('h2', null, t('toolAccess')), h('p', { className: 'sm-muted' }, t('toolAccessHelp')));
          const presets = state?.presets || [];
          return h('section', { className: 'sm-card sm-stack' }, h(Feedback, { io }), h('h2', null, t('toolAccess')), h('p', { className: 'sm-muted' }, t('toolAccessHelp')), state && !state.available && h('p', { className: 'sm-notice', role: 'alert' }, t('toolAccessUnavailable')), !presets.length && h('p', { className: 'sm-empty' }, t('noPresets')),
            presets.length > 0 && h('div', { role: 'group', 'aria-label': t('toolAccess') }, h('div', { className: 'sm-row sm-spread sm-muted' }, h('span', null, t('preset')), h('span', { className: 'sm-row' }, h('span', null, t('personalTools')), h('span', null, t('workTools')))), presets.map(preset => h('div', { key: preset.id, className: 'sm-row sm-spread sm-footer' }, h('span', null, preset.name + (preset.broken ? ' (' + preset.broken + ')' : '')), h('span', { className: 'sm-row' }, h('input', { type: 'checkbox', 'aria-label': t('personalTools') + ': ' + preset.name, checked: (state.personal || []).includes(preset.id), onChange: () => toggle('personal', preset.id) }), h('input', { type: 'checkbox', 'aria-label': t('workTools') + ': ' + preset.name, checked: (state.work || []).includes(preset.id), onChange: () => toggle('work', preset.id) }))))),
            h('div', { className: 'sm-row' }, h('button', { type: 'button', className: 'sm-primary', disabled: !!io.busy || !state?.available, onClick: save }, t('saveToolAccess')), h(Button, { disabled: !!io.busy, onClick: load }, t('refresh'))));
        }
        function SettingsPage() {
          const t = useT(), [scope, setScope] = useState('personal');
          return h('div', { className: 'sm-page sm-embed' }, h('style', null, css), h('div', { className: 'sm-wrap' }, h('h1', null, t('settings')), h('nav', { className: 'sm-tabs', 'aria-label': t('scope') }, ['personal', 'work'].map(s => h(Button, { key: s, 'aria-pressed': scope === s, onClick: () => setScope(s) }, t(s)))), h(Settings, { scope, key: scope }), h(ToolAccess, { key: 'tool-access' })));
        }
        if (typeof deskViews !== 'undefined') {
          ctx.effect(() => {
            deskViews.mail = ({ scope }) => h(MailPage, { scope, key: scope });
            return () => { delete deskViews.mail; };
          });
        } else {
          for (const [scope, id, order] of [['personal', 'personal-mail', 31], ['work', 'work-mail', 32]]) {
            ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: id, locale: NS }, () => h(MailPage, { scope })));
            ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({ name: 'sidebar.panellist', id, order, locale: NS, label: () => translate(scope) }, Icon));
          }
        }
        ctx.slots.inject('settings.section', () => ctx.slots.register({ name: 'settings.section', id: 'split-mail', order: 60, locale: NS, label: () => translate('settingsNav') }, SettingsPage));
        ctx.slots.inject('settings.section.icon', () => ctx.slots.register({ name: 'settings.section.icon', id: 'split-mail' }, Icon));
      },
    };
}

function create_planner(require) {
    const React = require('react');
    const { useState, useEffect, useRef, useCallback, useSyncExternalStore } = React;
    const h = React.createElement;
    const NS = 'split-planner';
    const en = {
      'work-calendar': 'Work calendar', 'work-tasks': 'Work tasks', 'personal-calendar': 'Personal calendar', 'personal-tasks': 'Personal tasks',
      overviewHelp: 'Upcoming reminders in the next 7 days. When the dsh-notify-bell plugin is installed, reminders are delivered to the notification center.',
      add: 'Create', edit: 'Edit', save: 'Save', cancel: 'Cancel', refresh: 'Refresh', search: 'Search title, description or tags', filter: 'Status filter', all: 'All statuses',
      drafts: 'Unfinished drafts in this tab', resumeDraft: 'Resume', closeDraft: 'Close and keep draft', draftError: 'Browser draft storage is unavailable. The draft is kept while this app is open, but may be lost on refresh.',
      unconfirmed: 'This save may already have reached the server. Retry the original request to check safely; do not create another copy.', retrySave: 'Retry original save', staleDraft: 'The saved record changed elsewhere. This draft was kept and has not overwritten it.', loadLatest: 'Review latest version', useLatest: 'Merge changes into draft', latestVersion: 'Latest saved record',
      overdue: 'Overdue', dueToday: 'Today', later: 'Later', noDueDate: 'No deadline', finished: 'Completed', taskZone: 'Deadlines are grouped in', directTask: 'Linked record', missingTask: 'The linked record is no longer available in this space.', closeLinked: 'Close linked record',
      draftBlocked: 'There is an unfinished new draft. Resume or discard it before creating a task from a note.', noteSource: 'From a note. Only the title and source link are copied. Review and save to create the task.', invalidNote: 'Unable to create a draft from this note.',
      zoneUnavailable: 'Could not load the workspace time zone. Retry to continue.', createBlocked: 'Finish or close the current editor before creating a new record.', groupEmpty: 'No tasks in this group.',
      dateOnly: 'Date only', dueDate: 'Due date', noTimedReminder: 'No timed reminders for date-only tasks. Saving this mode removes any previous reminders.',
      conflictHelp: 'Non-conflicting edits will be merged. Choose a value for each conflict, then review the draft before saving.', mine: 'My draft', theirs: 'Latest', choose: 'Choose a value', emptyValue: '(empty)',
      schedule: 'Dates and time zone', localHelp: 'Times use the selected zone. Change the zone to keep the same local clock time.', preset: 'Reminder overview', custom: 'Custom minutes', atStart: 'At the scheduled time', ahead: 'min before', oneDay: '1 day before',
      friendlyDue: 'Deadline (optional)', explicitDue: 'Specify UTC offset instead', ambiguousDue: 'That local time is missing or ambiguous in this time zone. Choose another time or enter an explicit UTC offset.',
      title: 'Title', description: 'Description', tags: 'Tags (comma separated)', status: 'Status', active: 'Active', cancelled: 'Cancelled', open: 'Open', done: 'Done',
      start: 'Start', end: 'End (exclusive for all-day events)', allDay: 'All-day event', timezone: 'Time zone', timeHelp: 'Timed values require an explicit offset or Z, e.g. 2026-11-19T09:00:00+08:00. Offset must match your intended instant; no automatic +08 conversion.',
      dateHelp: 'All-day dates use YYYY-MM-DD. End is exclusive: a one-day event ends on the following date.',
      timezoneHelp: 'Default: Asia/Shanghai. You can change this IANA time zone; it controls recurrence and does not rewrite your explicit timestamps.',
      repeat: 'Repeat', none: 'Does not repeat', daily: 'Daily', weekly: 'Weekly', monthly: 'Monthly', weekdays: 'Weekdays', mon: 'Mon', tue: 'Tue', wed: 'Wed', thu: 'Thu', fri: 'Fri', sat: 'Sat', sun: 'Sun',
      monthDay: 'Day of month (1–31)', until: 'Last repeat date (YYYY-MM-DD)', count: 'Number of occurrences', stop: 'Repeat ends', forever: 'No end', byDate: 'On a date', byCount: 'After a count',
      excluded: 'Cancelled occurrence dates (YYYY-MM-DD, comma separated)', reminders: 'Reminder lead times (minutes, comma separated)', remindersHelp: 'For example 0,15,60. Leave blank for none. When dsh-notify-bell is installed, reminders are delivered to the notification center.',
      project: 'Project', inbox: 'Inbox', priority: 'Priority', low: 'Low', normal: 'Normal', high: 'High', due: 'Due at (optional, offset ISO)', parent: 'Parent task (optional)', noParent: 'No parent', complete: 'Complete', reopen: 'Reopen',
      remove: 'Delete', confirmDelete: 'Permanently delete', deleteHelp: 'Delete this item? This cannot be undone. Repeated events are deleted as an entire series.',
      saved: 'Saved.', removed: 'Deleted.', updated: 'Status updated.', failed: 'Request failed. Refresh before retrying a write if its outcome is uncertain.', loading: 'Loading…', busy: 'Saving changes…', empty: 'No items match this view.', total: 'Total',
      calendarView: 'Calendar', listView: 'List', today: 'Today', previousMonth: 'Previous month', nextMonth: 'Next month', dayEvents: 'Events on', moreEvents: 'Show all events on', monthFailed: 'Could not load this month’s events.', retryMonth: 'Retry month', noMonthEvents: 'No events this month.', calendar: 'Calendar occurrences', rangeHelp: 'Offset ISO range; end is exclusive. Default range is the current UTC month. Events are shown in their own time zone.', from: 'From (offset ISO)', to: 'To (offset ISO, exclusive)', showRange: 'Load range', noOccurrences: 'No occurrences in this range.', overview: 'Reminder overview', noReminders: 'No reminders returned.',
      invalidTime: 'Use a valid ISO timestamp with Z or ±HH:MM offset.', invalidDate: 'Use a valid YYYY-MM-DD date.', invalidRange: 'End must be later than start.', invalidMinutes: 'Reminder minutes must be non-negative integers.', invalidRepeat: 'Choose weekdays and a valid repeat end, or a day of month between 1 and 31.', invalidTimezone: 'Enter a valid IANA time zone.', required: 'Title is required.', versionMissing: 'This item has no version. Refresh before editing it.',
      discardHelp: 'Discard unsaved changes? Save or cancel this editor before editing another item.', discard: 'Discard changes', keepEditing: 'Keep editing',
      version: 'Version', reminderAt: 'Reminder time', occurrence: 'Occurrence', unsaved: 'Editor (changes are not saved until you choose Save)', parentHelp: 'Only tasks currently shown in the list are offered. Existing parent is retained. Backend checks parent relationships.',
    };
    const zh = {
      'work-calendar': '工作日程', 'work-tasks': '工作待办', 'personal-calendar': '个人日程', 'personal-tasks': '个人待办',
      overviewHelp: '提醒概览列出未来 7 天内到点的提醒；启用 dsh-notify-bell 通知铃铛插件后，提醒会自动推送到通知中心。',
      add: '新建', edit: '编辑', save: '保存', cancel: '取消', refresh: '刷新', search: '搜索标题、描述或标签', filter: '状态筛选', all: '全部状态',
      drafts: '本标签页的未完成草稿', resumeDraft: '继续编辑', closeDraft: '关闭并保留草稿', draftError: '浏览器草稿存储不可用。草稿暂留在当前页面进程中，刷新可能丢失。',
      unconfirmed: '这次保存可能已经到达服务端。请重试原请求核对结果，不要重新创建一份。', retrySave: '重试原保存', staleDraft: '已保存记录在别处发生变化。草稿已保留，没有覆盖它。', loadLatest: '查看最新版本', useLatest: '合并到草稿', latestVersion: '最新已保存记录',
      overdue: '逾期', dueToday: '今天', later: '稍后', noDueDate: '无截止日期', finished: '已完成', taskZone: '截止日期分组时区：', directTask: '关联记录', missingTask: '当前分区未找到该关联记录。', closeLinked: '关闭关联记录',
      draftBlocked: '已有未完成的新增草稿，暂未从笔记新增。请先继续编辑或放弃原草稿。', noteSource: '来自笔记，仅带入标题和来源关联。核对并保存后才会创建待办。', invalidNote: '无法从此笔记创建待办草稿。',
      zoneUnavailable: '未能加载分区时区，请重试后继续。', createBlocked: '已有编辑或保存操作，暂未新增。请先完成或关闭当前编辑。', groupEmpty: '该分组暂无待办。',
      dateOnly: '仅日期', dueDate: '截止日期', noTimedReminder: '仅日期待办没有定时提醒。保存时会清除原有提醒。',
      conflictHelp: '不同字段的改动会自动合并。请为每处冲突选择保留的内容，合并后核对草稿再保存。', mine: '我的草稿', theirs: '最新记录', choose: '请选择保留的内容', emptyValue: '（空）',
      schedule: '日程时间与时区', localHelp: '按所选时区的当地时间安排。切换时区时保留钟面时间。', preset: '提醒概览', custom: '自定义分钟数', atStart: '到点', ahead: '分钟前', oneDay: '提前 1 天',
      friendlyDue: '截止时间（可选）', explicitDue: '改用明确的 UTC 偏移', ambiguousDue: '在所选时区中，该本地时间不存在或有歧义。请选择其他时间，或明确输入 UTC 偏移。',
      title: '标题', description: '描述', tags: '标签（逗号分隔）', status: '状态', active: '有效', cancelled: '已取消', open: '未完成', done: '已完成',
      start: '开始', end: '结束（全天日程不含此日期）', allDay: '全天日程', timezone: '时区', timeHelp: '时间必须带明确偏移量或 Z，例如 2026-11-19T09:00:00+08:00。偏移量应对应目标时刻，不会自动按 +08 转换。',
      dateHelp: '全天日程使用 YYYY-MM-DD，结束日期不包含在内：一天的日程应在次日结束。', timezoneHelp: '默认 Asia/Shanghai，可修改为其他 IANA 时区；用于重复规则，不会改写输入的带偏移量时间。',
      repeat: '重复', none: '不重复', daily: '每天', weekly: '每周', monthly: '每月', weekdays: '每周重复日', mon: '周一', tue: '周二', wed: '周三', thu: '周四', fri: '周五', sat: '周六', sun: '周日',
      monthDay: '每月第几日（1–31）', until: '重复截止日（YYYY-MM-DD）', count: '总发生次数', stop: '重复结束条件', forever: '不设截止', byDate: '截止日期', byCount: '指定次数',
      excluded: '取消的发生日期（YYYY-MM-DD，逗号分隔）', reminders: '提前提醒分钟（逗号分隔）', remindersHelp: '例如 0,15,60，留空表示无提醒。启用 dsh-notify-bell 通知铃铛插件后，提醒会自动推送到通知中心。',
      project: '项目', inbox: '收集箱', priority: '优先级', low: '低', normal: '普通', high: '高', due: '截止时间（可空，带偏移量 ISO）', parent: '父任务（可选）', noParent: '无父任务', complete: '完成', reopen: '重新打开',
      remove: '删除', confirmDelete: '永久删除', deleteHelp: '确定删除此条目？无法撤销。重复日程会删除整个系列。', saved: '已保存。', removed: '已删除。', updated: '状态已更新。', failed: '请求失败。写入结果不确定时，请先刷新再决定是否重试。', loading: '加载中…', busy: '正在保存更改…', empty: '没有符合条件的条目。', total: '共',
      calendarView: '日历', listView: '列表', today: '今天', previousMonth: '上个月', nextMonth: '下个月', dayEvents: '当日日程：', moreEvents: '查看全部日程：', monthFailed: '本月日程加载失败。', retryMonth: '重试加载', noMonthEvents: '本月暂无日程。', calendar: '日历发生列表', rangeHelp: '范围使用带偏移量 ISO，结束时刻不包含在内。默认显示当前 UTC 月；按各日程时区显示。', from: '从（带偏移量 ISO）', to: '至（带偏移量 ISO，不包含）', showRange: '加载范围', noOccurrences: '此范围内没有日程。', overview: '提醒概览', noReminders: '暂无返回的提醒。',
      discardHelp: '确定放弃未保存修改？请先保存或取消当前编辑，再编辑其他条目。', discard: '放弃修改', keepEditing: '继续编辑',
      invalidTime: '请输入有效的 ISO 时间，必须带 Z 或 ±HH:MM 偏移量。', invalidDate: '请输入有效的 YYYY-MM-DD 日期。', invalidRange: '结束必须晚于开始。', invalidMinutes: '提醒分钟必须为非负整数。', invalidRepeat: '请选择重复星期、有效的截止条件，或 1–31 的每月日期。', invalidTimezone: '请输入有效的 IANA 时区。', required: '请填写标题。', versionMissing: '条目缺少版本号，请刷新后再编辑。', version: '版本', reminderAt: '提醒时间', occurrence: '发生时间', unsaved: '编辑区（点击保存才会写入）', parentHelp: '备选项仅含当前列表中的任务；保留现有父任务。父子关系由后端校验。',
    };
    const css = `
/* Personal workspace — planner scope */
.sp-page{box-sizing:border-box;height:100%;overflow:auto;min-width:0;padding:calc(var(--dsh-frame-top-clearance,0px) + 22px) clamp(18px,3.2vw,44px) 52px;background:radial-gradient(1100px 380px at 112% -160px,color-mix(in srgb,var(--dsw-alias-state-business-primary) 8%,transparent),transparent 70%),var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit;font-size:14px;line-height:1.55}
.sp-page *{box-sizing:border-box}
.sp-wrap{max-width:1120px;margin:auto}
.sp-page h1{font-size:clamp(26px,2.4vw,32px);line-height:1.18;font-weight:600;letter-spacing:-.02em;margin:0 0 10px}
.sp-page h2{font-size:19px;line-height:1.3;font-weight:600;letter-spacing:-.01em;margin:0 0 12px}
.sp-page h3{font-size:15px;font-weight:600;margin:0;overflow-wrap:anywhere}
.sp-muted{font-size:13px;line-height:1.65;color:var(--dsw-alias-label-secondary);margin:0}
.sp-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.sp-between{justify-content:space-between}
.sp-stack{display:grid;gap:16px}
.sp-card{border:1px solid var(--dsw-alias-border-l2);border-radius:16px;padding:18px;margin:16px 0;min-width:0;background:var(--dsw-alias-bg-layer-1);box-shadow:0 1px 2px rgb(16 24 40 / 5%),0 10px 24px -16px rgb(16 24 40 / 22%)}
.sp-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.sp-field{display:grid;align-content:start;gap:7px;font-size:13px;min-width:0}
.sp-field>span{color:var(--dsw-alias-label-secondary);font-size:12px;font-weight:500}
.sp-wide{grid-column:1/-1}
.sp-page button,.sp-page input,.sp-page select,.sp-page textarea{font:inherit;color:inherit}
.sp-page button{display:inline-flex;align-items:center;justify-content:center;gap:6px;border:1px solid var(--dsw-alias-border-l2);border-radius:10px;background:var(--dsw-alias-bg-layer-1);padding:6px 13px;min-height:34px;cursor:pointer;transition:background .16s,border-color .16s,box-shadow .16s,color .16s,transform .08s}
.sp-page button:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover);border-color:var(--dsw-alias-border-l3)}
.sp-page button:active:not(:disabled){transform:translateY(1px)}
.sp-page button:disabled{opacity:.45;cursor:not-allowed}
.sp-page button:focus-visible,.sp-page input:focus-visible,.sp-page select:focus-visible,.sp-page textarea:focus-visible,.sp-page summary:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px}
.sp-page .sp-primary{background:var(--dsw-alias-brand-primary);border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-label-primary-foreground);font-weight:600;box-shadow:0 10px 22px -16px color-mix(in srgb,var(--dsw-alias-brand-primary) 65%,transparent)}
.sp-page .sp-primary:hover:not(:disabled){background:var(--dsw-alias-button-primary-hover);border-color:var(--dsw-alias-button-primary-hover);color:var(--dsw-alias-label-primary-foreground)}
.sp-page .sp-danger{color:var(--dsw-alias-state-error-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 32%,var(--dsw-alias-border-l2))}
.sp-page .sp-danger:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover-danger)}
.sp-page input:not([type=checkbox]),.sp-page select,.sp-page textarea{background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l2);border-radius:10px;padding:8px 12px;width:100%;min-width:0;min-height:38px;color:var(--dsw-alias-label-primary);transition:border-color .16s,box-shadow .16s}
.sp-page input:not([type=checkbox]):hover,.sp-page select:hover,.sp-page textarea:hover{border-color:var(--dsw-alias-border-l3)}
.sp-page input:not([type=checkbox]):focus,.sp-page select:focus,.sp-page textarea:focus{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:1px;border-color:var(--dsw-alias-state-business-primary);box-shadow:0 0 0 4px color-mix(in srgb,var(--dsw-alias-state-business-primary) 14%,transparent)}
.sp-page textarea{resize:vertical;min-height:84px}
.sp-page input[type=checkbox]{width:16px;height:16px;accent-color:var(--dsw-alias-state-business-primary);margin:0}
.sp-check{display:inline-flex;gap:7px;align-items:center;min-height:34px;font-size:13px;cursor:pointer}
.sp-page fieldset{min-width:0;border:0;padding:0;margin:0;display:grid;gap:14px}
.sp-page legend{padding:0}
.sp-page small{display:block;font-size:12px;line-height:1.6;color:var(--dsw-alias-label-secondary)}
.sp-notice{position:relative;padding:12px 14px 12px 16px;border:1px solid color-mix(in srgb,var(--dsw-alias-state-business-primary) 18%,var(--dsw-alias-border-l1));border-radius:12px;margin:12px 0;overflow-wrap:anywhere;background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 6%,transparent)}
.sp-notice::before{content:'';position:absolute;left:0;top:10px;bottom:10px;width:3px;border-radius:99px;background:var(--dsw-alias-state-business-primary)}
.sp-notice.sp-error{border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 26%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 7%,transparent)}
.sp-notice.sp-error::before{background:var(--dsw-alias-state-error-primary)}
.sp-error{color:var(--dsw-alias-state-error-primary)}
.sp-list{list-style:none;padding:0;margin:0;display:grid;gap:4px}
.sp-item{padding:12px;border-radius:12px;border:0;border-top:1px solid var(--dsw-alias-border-l1);overflow-wrap:anywhere;transition:background .16s}
.sp-item:first-child{border-top:0}
.sp-item:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 3%,transparent)}
.sp-item.sp-stack{gap:10px}
.sp-text{white-space:pre-wrap;overflow-wrap:anywhere;margin:6px 0 0;font-size:13.5px}
.sp-page summary{cursor:pointer;padding:2px 0;font-size:15px;font-weight:600;list-style:none;display:flex;align-items:center;gap:8px}
.sp-page summary::-webkit-details-marker{display:none}
.sp-page summary::after{content:'';width:7px;height:7px;margin-left:auto;border-right:1.5px solid var(--dsw-alias-label-secondary);border-bottom:1.5px solid var(--dsw-alias-label-secondary);transform:rotate(45deg);transition:transform .16s;flex:none}
.sp-page details[open]>summary::after{transform:rotate(-135deg)}
.sp-page details[open]>summary{margin-bottom:6px}
.sp-page details>.sp-muted{margin:0 0 12px}
.sp-toolbar{margin:20px 0 8px;padding:14px;border:1px solid var(--dsw-alias-border-l2);border-radius:12px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 4%,transparent);align-items:end}
.sp-toolbar .sp-field:first-child{flex:1;min-width:min(100%,220px)}
.sp-toolbar .sp-field{flex:0 1 auto;min-width:150px}
.sp-empty{padding:34px 12px;color:var(--dsw-alias-label-secondary);text-align:center;border:1px dashed var(--dsw-alias-border-l2);border-radius:14px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 2%,transparent);margin:0}
.sp-page [role=status]{color:var(--dsw-alias-label-secondary);font-size:13px}
@media(max-width:680px){.sp-grid{grid-template-columns:minmax(0,1fr)}.sp-page{padding-inline:16px}.sp-card{padding:14px}.sp-toolbar{align-items:stretch}.sp-toolbar .sp-field{flex:1 1 100%}.sp-page input,.sp-page select,.sp-page textarea{font-size:16px}}

/* Card header alignment */
.sp-row>h2{margin-bottom:0}

@media (pointer:coarse){.sp-page input:not([type=checkbox]),.sp-page select,.sp-page textarea{font-size:16px}}
@media (prefers-reduced-motion:reduce){.sp-page *,.sp-page *::before,.sp-page *::after{transition:none!important;transform:none!important}}
@media (hover:none){.sp-item:hover{background:transparent}}
/* 日程月历与待办完成控件 */
.sp-view-switch{display:inline-flex;gap:3px;padding:3px;border:1px solid var(--dsw-alias-border-l2);border-radius:10px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 4%,transparent)}
.sp-view-switch button{border:0;background:transparent;min-height:28px;padding:4px 12px;border-radius:7px;font-size:12.5px;color:var(--dsw-alias-label-secondary)}
.sp-view-switch button:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.sp-view-switch button[aria-pressed=true]{background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font-weight:600;box-shadow:inset 0 0 0 1px var(--dsw-alias-border-l3)}
.sp-calendar-head{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:12px}
.sp-calendar-head button{min-height:30px;padding:4px 10px}
.sp-calendar-title{font-size:16px;font-weight:600;letter-spacing:-.01em;min-width:7em;text-align:center}
.sp-calendar-weekdays{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;margin:0 0 6px}
.sp-calendar-weekday{font-size:11px;letter-spacing:.05em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);text-align:center}
.sp-calendar-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px}
.sp-calendar-day{min-width:0;min-height:96px;padding:6px;border:1px solid var(--dsw-alias-border-l1);border-radius:11px;background:var(--dsw-alias-bg-layer-1);display:flex;flex-direction:column;gap:4px}
.sp-calendar-day-empty{border-style:dashed;background:transparent;opacity:.5}
.sp-calendar-today{border-color:var(--dsw-alias-state-business-primary);box-shadow:inset 0 0 0 1px var(--dsw-alias-state-business-primary)}
.sp-calendar-day-head{display:flex;align-items:center;justify-content:space-between;gap:4px;font-size:12px;font-weight:600;color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums}
.sp-calendar-today .sp-calendar-day-head{color:var(--dsw-alias-state-business-primary)}
.sp-calendar-count{font-size:10px;font-weight:500;color:var(--dsw-alias-label-secondary);background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent);border-radius:999px;padding:0 5px}
.sp-calendar-events{display:grid;gap:3px;min-width:0}
.sp-calendar-event{display:block;min-width:0;font-size:11px;line-height:1.35;padding:2px 5px;border-radius:5px;border-left:2px solid var(--dsw-alias-state-business-primary);background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 9%,transparent);color:var(--dsw-alias-label-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sp-calendar-event-allday{border-left-color:var(--dsw-alias-state-success-primary);background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 9%,transparent)}
.sp-calendar-event-time{font-weight:600;color:var(--dsw-alias-label-secondary);margin-right:4px;font-variant-numeric:tabular-nums}
.sp-calendar-event-title{font-weight:500}
.sp-calendar-more{font-size:10.5px;color:var(--dsw-alias-label-secondary);padding:0 5px}
.sp-calendar .sp-empty{margin:14px 0 0}
.sp-item-head{display:flex;align-items:flex-start;gap:10px;min-width:0}
.sp-item-copy{flex:1;min-width:0}
.sp-task-toggle{display:inline-flex;align-items:center;gap:7px;flex:none;padding-top:2px;font-size:12px;color:var(--dsw-alias-label-secondary);cursor:pointer;user-select:none}
.sp-task-toggle input{width:18px;height:18px;min-height:0;margin:0;accent-color:var(--dsw-alias-state-business-primary);flex:none}
.sp-task-toggle:hover{color:var(--dsw-alias-label-primary)}
.sp-item.sp-done .sp-item-copy{opacity:.72}
.sp-item.sp-done .sp-item-copy h3{text-decoration:line-through;text-decoration-thickness:1px}
.sp-task-group{margin:14px 0 0;padding-top:12px;border-top:1px solid var(--dsw-alias-border-l1)}
.sp-task-group>h3{color:var(--dsw-alias-label-secondary);padding:0 0 4px}
@media(max-width:680px){
  .sp-calendar-weekdays,.sp-calendar-grid{gap:3px}
  .sp-calendar-day{min-height:70px;padding:4px;border-radius:9px}
  .sp-calendar-event{font-size:10px;padding:1px 3px}
  .sp-calendar-event-time{display:none}
  .sp-calendar-title{font-size:15px}
  .sp-view-switch{width:100%}
  .sp-view-switch button{flex:1}
}

.sp-page .sp-day-button{min-height:24px;padding:0 5px;border-color:transparent;background:transparent;line-height:1.25}
.sp-page .sp-day-button[aria-expanded=true]{border-color:var(--dsw-alias-state-business-primary)}
.sp-calendar-detail{margin-top:12px}
` + workspaceCss;
    const split = value => value.split(/[,，\n]/).map(x => x.trim()).filter(Boolean);
    const dateOK = value => /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
    const timeOK = value => /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2})$/.test(value) && Number.isFinite(Date.parse(value)) && dateOK(value.slice(0, 10));
    const monthRange = () => { const now = new Date(); return { from: new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)).toISOString(), to: new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1)).toISOString() }; };
    const monthKey = (date = new Date()) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    const shiftMonthKey = (value, delta) => { const [year, month] = value.split('-').map(Number); const date = new Date(year, month - 1 + delta, 1); return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`; };
    const monthBounds = (value) => { const [year, month] = value.split('-').map(Number); const from = new Date(year, month - 1, 1), to = new Date(year, month, 1); return { from: new Date(from.getTime() - 86400000).toISOString(), to: new Date(to.getTime() + 86400000).toISOString() }; };
    function formatDay(formatter, date) {
      const parts = Object.fromEntries(formatter.formatToParts(date).map(({ type, value }) => [type, value]));
      return `${parts.year.padStart(4, '0')}-${parts.month}-${parts.day}`;
    }
    function groupMonthOccurrences(month, daysInMonth, monthOccurrences) {
      const formatters = new Map();
      const dateInZone = (instant, timezone = 'Asia/Shanghai') => {
        const date = new Date(instant);
        try {
          if (!formatters.has(timezone)) formatters.set(timezone, new Intl.DateTimeFormat('en-US', { timeZone: timezone, year: 'numeric', month: '2-digit', day: '2-digit' }));
          return formatDay(formatters.get(timezone), date);
        } catch (_) { return date.toISOString().slice(0, 10); }
      };
      const byDate = new Map();
      const dayKey = day => `${month}-${String(day).padStart(2, '0')}`;
      for (const occurrence of monthOccurrences) {
        const first = occurrence.all_day ? occurrence.start : dateInZone(occurrence.occurrence_start, occurrence.timezone);
        // End is exclusive; a timed event ending at midnight does not occupy the next day.
        const last = occurrence.all_day ? occurrence.end : dateInZone(Date.parse(occurrence.occurrence_end) - 1, occurrence.timezone);
        const firstDay = first.startsWith(month + '-') ? Number(first.slice(8, 10)) : first < month ? 1 : daysInMonth + 1;
        const lastDay = last.startsWith(month + '-') ? Number(last.slice(8, 10)) - (occurrence.all_day ? 1 : 0) : last < month ? 0 : daysInMonth;
        for (let day = firstDay; day <= lastDay; day++) {
          const key = dayKey(day);
          if (!byDate.has(key)) byDate.set(key, []);
          byDate.get(key).push({ occurrence, continues: key !== first });
        }
      }
      return byDate;
    }
    const plannerDraftPrefix = (scope, kind) => `dwp-planner:v1:${scope}:${kind}:`;
    const plannerDraftKey = (scope, kind, id) => plannerDraftPrefix(scope, kind) + JSON.stringify(id ?? null);
    function createPlannerDraftStore(getStorage) {
      const memory = new Map();
      return {
        list(scope, kind) {
          const prefix = plannerDraftPrefix(scope, kind), rows = new Map();
          try {
            const storage = getStorage();
            for (let n = 0; n < storage.length; n++) {
              const key = storage.key(n);
              if (!key?.startsWith(prefix)) continue;
              try {
                const draft = JSON.parse(storage.getItem(key));
                if (draft && key === plannerDraftKey(scope, kind, draft.item?.id) && draft.form && typeof draft.form.title === 'string') rows.set(key, draft);
              } catch (_) { /* Do not hide other valid drafts because one value is unreadable. */ }
            }
          } catch (_) { /* The in-app fallback is independent of sessionStorage. */ }
          for (const [key,draft] of memory) if (key.startsWith(prefix)) {
            if (draft) rows.set(key, draft); else rows.delete(key);
          }
          return [...rows.values()].sort((a,b) => b.updated - a.updated);
        },
        save(scope, kind, draft) {
          const key = plannerDraftKey(scope, kind, draft.item?.id);
          memory.set(key, draft);
          try { getStorage().setItem(key, JSON.stringify(draft)); return true; }
          catch (_) { return false; }
        },
        clear(scope, kind, id) {
          const key = plannerDraftKey(scope, kind, id);
          memory.set(key, null);
          try { getStorage().removeItem(key); memory.delete(key); return true; }
          catch (_) { return false; }
        },
      };
    }
    const plannerDraftStore = createPlannerDraftStore(() => window.sessionStorage);
    const newSaveKey = () => globalThis.crypto.randomUUID?.() ?? Array.from(globalThis.crypto.getRandomValues(new Uint8Array(16)), n => n.toString(16).padStart(2,'0')).join('');
    function initialPlannerForm(kind, item, timezone) {
      return { title: item?.title || '', description: item?.description || '', tags: (item?.tags || []).join(', '),
        start: item?.start || '', end: item?.end || '', all_day: item?.all_day || false, timezone: item?.timezone || timezone, status: item?.status || (kind === 'events' ? 'active' : 'open'),
        frequency: item?.repeat?.frequency || '', weekdays: item?.repeat?.weekdays || [], month_day: item?.repeat?.month_day || 1,
        stop: item?.repeat?.until ? 'date' : item?.repeat?.count ? 'count' : '', until: item?.repeat?.until || '', count: item?.repeat?.count || 1,
        cancelled_dates: (item?.cancelled_dates || []).join(', '), reminder_minutes: (item?.reminder_minutes || []).join(', '), project: item?.project || '收集箱', priority: item?.priority || 'normal', date_only: !!item?.due_on, due_on: item?.due_on || '', due_at: item?.due_at || '', parent_id: item?.parent_id || '',
      };
    }
    function dueWallTime(date, zone) {
      const formatter = new Intl.DateTimeFormat('en-CA', { timeZone:zone, year:'numeric', month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit', second:'2-digit', hourCycle:'h23' });
      const part = Object.fromEntries(formatter.formatToParts(date).map(({type,value}) => [type,value]));
      return `${part.year.padStart(4,'0')}-${part.month}-${part.day}T${part.hour}:${part.minute}:${part.second}`;
    }
    function dueInstant(value, zone) {
      if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2})?$/.test(value)) return null;
      const wall = value.length === 16 ? value + ':00' : value;
      const nominal = Date.parse(wall + 'Z');
      if (!Number.isFinite(nominal)) return null;
      const candidates = new Set();
      // Sample offsets on both sides of the wall time. Confirm exact round trips
      // and reject both the nonexistent and the double-instanced local times.
      for (const distance of [-36, 0, 36]) {
        const sample = nominal + distance * 3600000;
        const offset = Date.parse(dueWallTime(new Date(sample), zone) + 'Z') - sample;
        const candidate = nominal - offset;
        if (Number.isFinite(candidate) && dueWallTime(new Date(candidate), zone) === wall) candidates.add(candidate);
      }
      return candidates.size === 1 ? new Date(candidates.values().next().value).toISOString() : null;
    }
    function eventWall(form, key) {
      if (form[key + '_local'] != null) return form[key + '_local'];
      if (!timeOK(form[key])) return '';
      const instant = new Date(form[key]);
      let wall;
      try { wall = dueWallTime(instant, form.timezone); }
      catch (_) { return ''; } // An old unfinished draft can contain a partial zone name.
      return instant.getUTCMilliseconds() ? wall + instant.toISOString().slice(19,23) : wall;
    }
    function eventInstant(form, key) {
      // Preserve untouched explicit instants, including fractional seconds and DST folds.
      if (form.all_day || form[key + '_local'] == null) return form[key];
      const [wall, fraction] = form[key + '_local'].split('.');
      const instant = dueInstant(wall, form.timezone);
      return instant && fraction ? instant.replace('.000Z', '.' + fraction.padEnd(3, '0') + 'Z') : instant;
    }
    function changeEventMode(form, all_day) {
      const next = { ...form, all_day };
      if (form.all_day && ((form.start && !dateOK(form.start)) || (form.end && !dateOK(form.end)))) return { ...next, start:'', end:'' };
      const addDay = (date, n) => new Date(Date.parse(date) + n * 86400000).toISOString().slice(0,10);
      if (all_day) {
        const start = eventWall(form, 'start'), end = eventWall(form, 'end');
        next.start = start.slice(0,10);
        next.end = end ? addDay(end.slice(0,10), /^00:00(:00(\.0+)?)?$/.test(end.slice(11)) ? 0 : 1) : '';
        next.start_local = next.end_local = null;
      } else {
        next.start_local = form.start ? form.start + 'T09:00' : '';
        next.end_local = form.end ? addDay(form.end,-1) + 'T10:00' : '';
        next.start = next.end = '';
      }
      return next;
    }
    function changeTaskMode(form, dateOnly, zone) {
      const visible = form.due_local ?? (timeOK(form.due_at) ? dueWallTime(new Date(form.due_at),form.due_local_zone || zone) : '');
      return { ...form, date_only:dateOnly, due_at:'', due_on:dateOnly ? visible.slice(0,10) : '',
        due_local:dateOnly ? null : form.due_on ? form.due_on + 'T09:00' : '', due_local_zone:dateOnly ? null : zone,
        reminder_minutes:dateOnly ? '' : form.reminder_minutes };
    }
    function taskDeadline(form, zone) {
      if (form.date_only) return { due_on: form.due_on, due_at: null };
      const due_at = form.due_local == null ? form.due_at || null : form.due_local ? dueInstant(form.due_local, form.due_local_zone || zone) : null;
      return { due_on: null, due_at };
    }
    // Merge editor values, not save payloads: invalid/incomplete local input must survive a conflict.
    // Fields that jointly represent one domain value travel together.
    function mergePlannerDraft(kind, draft, latest, zone, choices = {}) {
      const base = initialPlannerForm(kind, draft.item, zone), theirs = initialPlannerForm(kind, latest, zone);
      const mine = { ...base, ...draft.form }, merged = { ...theirs }, conflicts = [];
      const groups = { title:['title'], description:['description'], tags:['tags'], status:['status'], reminders:['reminder_minutes'] };
      if (kind === 'events') {
        const dates = ['start','start_local','end','end_local','timezone','all_day'];
        if ([mine,theirs].some(f => f.timezone !== base.timezone || f.all_day !== base.all_day)) groups.schedule = dates;
        else Object.assign(groups, { start:['start','start_local'], end:['end','end_local'] });
        groups.repeat = ['frequency','weekdays','month_day','stop','until','count'];
        groups.excluded = ['cancelled_dates'];
      } else {
        Object.assign(groups, { project:['project'], priority:['priority'], parent:['parent_id'], friendlyDue:['date_only','due_on','due_at','due_local','due_local_zone'] });
      }
      if (kind === 'tasks' && (mine.date_only || theirs.date_only)) {
        groups.friendlyDue.push('reminder_minutes');
        delete groups.reminders;
      }
      for (const [label, keys] of Object.entries(groups)) {
        const values = f => {
          if (label !== 'friendlyDue') return keys.map(k => f[k] ?? null);
          // Ignore inactive controls in older saved drafts (including hidden reminders).
          if (f.date_only) return [f.due_on];
          const instant = taskDeadline(f,zone).due_at;
          const active = instant && timeOK(instant) ? new Date(instant).toISOString() : f.due_local ?? f.due_at;
          return [active, keys.includes('reminder_minutes') ? f.reminder_minutes : null];
        };
        const same = (a,b) => JSON.stringify(values(a)) === JSON.stringify(values(b));
        if (same(mine,base) || same(mine,theirs)) continue;
        if (!same(theirs,base)) {
          const show = f => {
            if (label === 'friendlyDue') {
              if (f.date_only) return f.due_on;
              const active = f.due_local != null ? (f.due_local ? f.due_local + ' · ' + (f.due_local_zone || zone) : '') : f.due_at;
              return active + (keys.includes('reminder_minutes') && f.reminder_minutes ? ' · ' + f.reminder_minutes + ' min' : '');
            }
            return values(f).filter(v => v !== null && v !== '' && v !== false && (!Array.isArray(v) || v.length)).join(' · ');
          };
          conflicts.push({ label, mine:show(mine), theirs:show(theirs) });
          if (choices[label] !== 'mine') continue;
        }
        for (const key of keys) merged[key] = mine[key];
      }
      const resolved = conflicts.every(({label}) => ['mine','theirs'].includes(choices[label]));
      return { conflicts, form: resolved ? merged : null };
    }
    function validWorkspaceZone(zone) {
      if (!zone || typeof zone !== 'string') return false;
      try { new Intl.DateTimeFormat('en', { timeZone:zone }); return true; }
      catch (_) { return false; }
    }
    function createDecision(editing, loading, timezone, listError) {
      if (editing) return 'blocked';
      return loading || listError || !validWorkspaceZone(timezone) ? 'wait' : 'open';
    }
    function noteTaskDraft(note, timezone, drafts) {
      if (drafts.some(draft => !draft.item?.id)) return { error:'draftBlocked' };
      if (!note || typeof note.id !== 'string' || !note.id.trim() || note.id.length > 500 || typeof note.title !== 'string' || note.title.length > 500) return { error:'invalidNote' };
      const form = initialPlannerForm('tasks',null,timezone);
      return { draft:{ item:null, form:{ ...form, title:note.title }, source_type:'note', source_id:note.id } };
    }
    function taskGroupTarget(group) {
      return ['dueToday','overdue','open'].includes(group) ? { group, query:'', status:'open' } : null;
    }
    function formatEventDates(item, locale) {
      const format = new Intl.DateTimeFormat(locale, { timeZone:item.timezone, dateStyle:'medium', ...(item.all_day ? {} : {timeStyle:'short'}) });
      const date = key => {
        const occurrence = item['occurrence_' + key];
        if (!occurrence && item.all_day) return item[key];
        return format.format(new Date(occurrence || item[key]));
      };
      return date('start') + ' → ' + date('end') + ' · ' + item.timezone;
    }
    function groupTaskDeadlines(items, timezone, now) {
      const dayFormat = new Intl.DateTimeFormat('en-US', { timeZone: timezone, year: 'numeric', month: '2-digit', day: '2-digit' });
      const today = formatDay(dayFormat, new Date(now));
      const days = new Map();
      const groups = { overdue: [], dueToday: [], later: [], noDueDate: [], finished: [] };
      for (const item of items) {
        const due = item.due_at ? Date.parse(item.due_at) : NaN;
        const day = item.due_on || (Number.isFinite(due) ? formatDay(dayFormat, new Date(due)) : null);
        days.set(item,day);
        const group = item.status === 'done' ? 'finished' : !day ? 'noDueDate' : day < today ? 'overdue' : day === today ? 'dueToday' : 'later';
        groups[group].push(item);
      }
      for (const name of ['overdue', 'dueToday', 'later']) groups[name].sort((a,b) =>
        days.get(a).localeCompare(days.get(b)) || (a.due_on || b.due_on ? Number(!!a.due_on) - Number(!!b.due_on) : Date.parse(a.due_at) - Date.parse(b.due_at)));
      return groups;
    }
    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, 'en', en));
        ctx.effect(() => ctx.locale.register(NS, 'zh', zh));
        const translate = ctx.locale.bind(NS);
        function useT() {
          useSyncExternalStore(useCallback(fn => ctx.locale.subscribe(fn), []), useCallback(() => ctx.locale.getSnapshot(), []));
          return translate;
        }
        async function api(scope, action, args, signal) {
          const response = await fetch('/api/split-planner/' + scope + '/' + action, { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'X-DSH-Planner-UI': '1' }, body: JSON.stringify(args || {}), signal });
          let result;
          try { result = await response.json(); } catch (_) { throw new Error(translate('failed') + ' (HTTP ' + response.status + ')'); }
          if (!response.ok || result?.ok !== true) {
            const error = new Error(result?.error?.message || translate('failed'));
            error.code = result?.error?.code;
            error.definite = response.status < 500 && ['VALIDATION', 'NOT_FOUND', 'CONFLICT', 'IDEMPOTENCY_CONFLICT', 'TOO_LARGE'].includes(error.code);
            throw error;
          }
          if (action === 'save' && !result.value?.item?.id && !result.value?.saved?.id) throw new Error(translate('failed'));
          return result.value;
        }
        function Button({ children, ...props }) { return h('button', { type: 'button', ...props }, children); }
        function Field({ label, children, wide }) { return h('label', { className: 'sp-field' + (wide ? ' sp-wide' : '') }, h('span', null, label), children); }
        function Icon({ task, size = 18 }) { return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, 'aria-hidden': true }, h('rect', { x: 4, y: 4, width: 16, height: 17, rx: 2 }), h('path', { d: task ? 'm8 12 3 3 5-6' : 'M4 9h16M8 2v4M16 2v4' })); }
        function Editor({ kind, draft, items, busy, latest, workTimezone, onChange, onSave, onCancel, onDiscard, onClose, onRetry, onRebase }) {
          const t = useT(), event = kind === 'events';
          const { item, form, pending } = draft;
          const dueZone = form.due_local_zone || workTimezone;
          const selectedDue = form.due_local ?? (timeOK(form.due_at) ? dueWallTime(new Date(form.due_at), dueZone).slice(0,16) : '');
          const dirty = Boolean(draft.updated), stale = Boolean(latest && item && latest.version !== item.version);
          const [error, setError] = useState(''), [discarding, setDiscarding] = useState(false);
          const [choices, setChoices] = useState({});
          useEffect(() => setChoices({}), [latest?.version]);
          const merge = stale ? mergePlannerDraft(kind, draft, latest, workTimezone, choices) : null;
          const zones = event ? [...new Set([form.timezone, workTimezone, 'UTC', 'Asia/Shanghai', ...(Intl.supportedValuesOf?.('timeZone') || [])])] : [];
          const minutes = split(form.reminder_minutes);
          const titleRef = useRef(null), retryRef = useRef(null);
          useEffect(() => { if (!pending) titleRef.current?.focus(); }, []);
          useEffect(() => { if (pending && !busy) retryRef.current?.focus(); }, [Boolean(pending), busy]);
          const change = (name, value) => { setDiscarding(false); onChange({ ...form, [name]: value }); };
          const input = (name, options = {}) => h('input', { value: form[name], onChange: e => change(name, e.target.value), ...options });
          const select = (name, choices) => h('select', { value: form[name], onChange: e => change(name, e.target.value) }, choices.map(([value, label]) => h('option', { key: value, value }, label)));
          const save = e => {
            e.preventDefault();
            if (busy || pending || stale) return;
            setError('');
            try {
              if (!form.title.trim()) throw new Error(t('required'));
              if (item?.id && item.version == null) throw new Error(t('versionMissing'));
              const savedMinutes = !event && form.date_only ? [] : minutes;
              if (savedMinutes.some(x => !/^\d+$/.test(x) || !Number.isSafeInteger(Number(x)))) throw new Error(t('invalidMinutes'));
              const value = { source_type: item?.source_type ?? null, source_id: item?.source_id ?? null, related_ids: [...(item?.related_ids || [])], title: form.title.trim(), description: form.description, tags: [...new Set(split(form.tags))], reminder_minutes: [...new Set(savedMinutes.map(Number))], status: form.status };
              if (!event && !item && draft.source_type === 'note') {
                value.source_type = 'note'; value.source_id = draft.source_id;
              }
              const base = initialPlannerForm(kind, item, workTimezone);
              if (item && form.tags === base.tags) value.tags = item.tags;
              if (item && form.title === base.title) value.title = item.title;
              if (event) {
                try { new Intl.DateTimeFormat('en', { timeZone: form.timezone }).format(); } catch (_) { throw new Error(t('invalidTimezone')); }
                const start = eventInstant(form, 'start'), end = eventInstant(form, 'end');
                if (!form.all_day && (start === null || end === null)) throw new Error(t('ambiguousDue'));
                if (!(form.all_day ? dateOK(start) && dateOK(end) : timeOK(start) && timeOK(end))) throw new Error(t(form.all_day ? 'invalidDate' : 'invalidTime'));
                if (Date.parse(end) <= Date.parse(start)) throw new Error(t('invalidRange'));
                const excluded = split(form.cancelled_dates);
                if (excluded.some(x => !dateOK(x))) throw new Error(t('invalidDate'));
                let repeat = null;
                const repeatUnchanged = item && ['frequency','weekdays','month_day','stop','until','count'].every(k => JSON.stringify(base[k]) === JSON.stringify(form[k]));
                if (repeatUnchanged) repeat = item.repeat;
                else if (form.frequency) {
                  repeat = { frequency: form.frequency };
                  if (form.frequency === 'weekly') { if (!form.weekdays.length) throw new Error(t('invalidRepeat')); repeat.weekdays = [...form.weekdays].sort((a, b) => a - b); }
                  if (form.frequency === 'monthly') { if (!Number.isInteger(Number(form.month_day)) || Number(form.month_day) < 1 || Number(form.month_day) > 31) throw new Error(t('invalidRepeat')); repeat.month_day = Number(form.month_day); }
                  if (form.stop === 'date') { if (!dateOK(form.until) || form.until < (form.all_day ? start : eventWall(form,'start').slice(0,10))) throw new Error(t('invalidRepeat')); repeat.until = form.until; }
                  if (form.stop === 'count') { if (!/^\d+$/.test(String(form.count)) || Number(form.count) < 1 || !Number.isSafeInteger(Number(form.count))) throw new Error(t('invalidRepeat')); repeat.count = Number(form.count); }
                }
                Object.assign(value, { start, end, all_day: form.all_day, timezone: form.timezone, repeat, cancelled_dates: [...new Set(excluded)] });
              } else {
                const deadline = taskDeadline(form, dueZone);
                if (form.date_only && !dateOK(deadline.due_on)) throw new Error(t('invalidDate'));
                if (!form.date_only && form.due_local && !deadline.due_at) throw new Error(t('ambiguousDue'));
                if (deadline.due_at && !timeOK(deadline.due_at)) throw new Error(t('invalidTime'));
                const project = item && form.project === base.project ? item.project : form.project.trim() || '收集箱';
                Object.assign(value, { project_id: item?.project_id ?? null, project, priority: form.priority, ...deadline, parent_id: form.parent_id || null });
              }
              if (item?.id) value.id = item.id;
              onSave(value, item?.version);
            } catch (err) { setError(err.message); }
          };
          const parents = items.filter(x => x.id !== item?.id);
          if (form.parent_id && !parents.some(x => x.id === form.parent_id)) parents.push({ id: form.parent_id, title: form.parent_id });
          return h('form', { className: 'sp-card sp-stack', onSubmit: save, 'aria-label': t('unsaved') }, h('h2', null, t(item ? 'edit' : 'add')), h('p', { className: 'sp-muted' }, t('unsaved')),
            draft.source_type === 'note' && h('p',{className:'sp-muted'},t('noteSource')),
            error && h('div', { role: 'alert', className: 'sp-notice sp-error' }, error),
            pending && h('div', { className: 'sp-notice sp-stack' }, h('p', { role: 'status' }, t('unconfirmed')),
              h('div', { className: 'sp-row' }, h('button', { type: 'button', ref: retryRef, className: 'sp-primary', disabled: busy, onClick: onRetry }, t('retrySave')), h(Button, { disabled: busy, onClick: onClose }, t('closeDraft')))),
            stale && !pending && h('div', { className: 'sp-notice sp-stack' }, h('p', { role: 'status' }, t('staleDraft')),
              h('p', null, t('latestVersion') + ' · ' + latest.version + ' — ' + t('conflictHelp')),
              merge.conflicts.map(({label,mine,theirs}) => h('fieldset', { key:label, disabled:busy, className:'sp-stack' }, h('legend',null,t(label)),
                h('div', { className:'sp-text' }, t('mine') + ': ' + (mine || t('emptyValue'))),
                h('div', { className:'sp-text' }, t('theirs') + ': ' + (theirs || t('emptyValue'))),
                h('select', { 'aria-label':t(label), value:choices[label] || '', onChange:e => setChoices({ ...choices, [label]:e.target.value }) },
                  h('option',{value:''},t('choose')), h('option',{value:'mine'},t('mine')), h('option',{value:'theirs'},t('theirs'))))),
              h('div', null, h(Button, { disabled: busy || !merge.form, onClick: () => onRebase(merge.form) }, t('useLatest')))),
            h('fieldset', { disabled: busy || !!pending || stale }, h('legend', null, t('title')), h('div', { className: 'sp-grid' },
              h(Field, { label: t('title'), wide: true }, input('title', { required: true, maxLength: 500, ref: titleRef })),
              h(Field, { label: t('description'), wide: true }, h('textarea', { value: form.description, onChange: e => change('description', e.target.value) })),
              h(Field, { label: t('tags') }, input('tags')), h(Field, { label: t('status') }, select('status', (event ? ['active', 'cancelled'] : ['open', 'done']).map(x => [x, t(x)]))),
              event ? h(React.Fragment, null,
                h('label', { className:'sp-check sp-wide' }, h('input', { type:'checkbox', checked:form.all_day, onChange:e => onChange(changeEventMode(form, e.target.checked)) }), t('allDay')),
                h(Field, { label:t('timezone'), wide:true }, h('select', { value:form.timezone, onChange:e => {
                  const timezone = e.target.value;
                  if (form.all_day) return change('timezone', timezone);
                  onChange({ ...form, timezone, start_local:eventWall(form,'start'), end_local:eventWall(form,'end'), start:'', end:'' });
                } }, zones.map(zone => h('option',{key:zone,value:zone},zone))), h('small',{className:'sp-muted'},t(form.all_day ? 'dateHelp' : 'localHelp'))),
                ['start','end'].map(key => h(Field,{key,label:t(key)},form.all_day ? input(key,{type:'date',required:true}) :
                  h('input',{type:'datetime-local', step:'any', required:true, value:eventWall(form,key), onChange:e => onChange({ ...form, [key + '_local']:e.target.value, [key]:'' })}))),
                !form.all_day && h('details',{className:'sp-wide'},h('summary',null,t('explicitDue')),h('small',{className:'sp-muted'},t('timeHelp')),
                  ['start','end'].map(key => h(Field,{key,label:t(key)},h('input',{value:form[key],placeholder:'2026-11-19T09:00:00+08:00',
                    onChange:e => onChange({ ...form,[key]:e.target.value,[key + '_local']:null })})))),
                h(Field, { label: t('repeat') }, select('frequency', ['', 'daily', 'weekly', 'monthly'].map(x => [x, t(x || 'none')]))),
                form.frequency === 'weekly' && h('fieldset', { className: 'sp-wide' }, h('legend', null, t('weekdays')), h('div', { className: 'sp-row' }, ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'].map((day, index) => h('label', { key: day, className: 'sp-check' }, h('input', { type: 'checkbox', checked: form.weekdays.includes(index), onChange: e => change('weekdays', e.target.checked ? [...form.weekdays, index] : form.weekdays.filter(x => x !== index)) }), t(day))))),
                form.frequency === 'monthly' && h(Field, { label: t('monthDay') }, input('month_day', { type: 'number', min: 1, max: 31, required: true })),
                form.frequency && h(React.Fragment, null, h(Field, { label: t('stop') }, select('stop', [['', t('forever')], ['date', t('byDate')], ['count', t('byCount')]])), form.stop === 'date' && h(Field, { label: t('until') }, input('until', { type: 'date', required: true })), form.stop === 'count' && h(Field, { label: t('count') }, input('count', { type: 'number', min: 1, required: true }))),
                h(Field, { label: t('excluded'), wide: true }, input('cancelled_dates')),
              ) : h(React.Fragment, null,
                h(Field, { label: t('project') }, input('project')), h(Field, { label: t('priority') }, select('priority', ['low', 'normal', 'high'].map(x => [x, t(x)]))),
                h('label',{className:'sp-check sp-wide'},h('input',{type:'checkbox',checked:!!form.date_only,onChange:e => onChange(changeTaskMode(form,e.target.checked,workTimezone))}),t('dateOnly')),
                form.date_only ? h(Field,{label:t('dueDate'),wide:true},input('due_on',{type:'date',required:true}),h('small',{className:'sp-muted'},t('noTimedReminder'))) : h(React.Fragment,null,
                h(Field, { label: `${t('friendlyDue')} · ${dueZone}`, wide: true }, h('input', { type:'datetime-local', value:selectedDue,
                  onChange:e => { setDiscarding(false); onChange({ ...form, due_local:e.target.value, due_local_zone:dueZone, due_at:'' }); } })),
                h('details', { className:'sp-wide' }, h('summary', null, t('explicitDue')),
                  h(Field, { label:t('due') }, h('input', { value:form.due_at, placeholder:'2026-11-19T18:00:00+08:00',
                    onChange:e => { setDiscarding(false); onChange({ ...form, due_at:e.target.value, due_local:null, due_local_zone:null }); } })), h('small', { className:'sp-muted' }, t('timeHelp')))),
                h(Field, { label: t('parent'), wide: true }, select('parent_id', [['', t('noParent')], ...parents.map(x => [x.id, x.title])]), h('small', { className: 'sp-muted' }, t('parentHelp'))),
              ),
              (event || !form.date_only) && h('fieldset', { className:'sp-wide sp-stack' }, h('legend',null,t('preset')),
                h('div',{className:'sp-row'},[0,5,15,30,60,1440].map(n => h('label',{className:'sp-check',key:n},
                  h('input',{type:'checkbox',checked:minutes.includes(String(n)),onChange:e => change('reminder_minutes',
                    (e.target.checked ? [...minutes,String(n)] : minutes.filter(x => x !== String(n))).join(', '))}),
                  n === 0 ? t('atStart') : n === 1440 ? t('oneDay') : n + ' ' + t('ahead')))),
                h('small',{className:'sp-muted'},t('overviewHelp')),
                h('details',null,h('summary',null,t('custom') + (minutes.length ? ' · ' + minutes.join(', ') : '')),
                  h(Field,{label:t('reminders')},input('reminder_minutes',{placeholder:'0,15,60'}),h('small',{className:'sp-muted'},t('remindersHelp'))))),
            )), !pending && h('div', { className: 'sp-row' }, h('button', { type: 'submit', className: 'sp-primary', disabled: busy || stale }, t('save')),
              dirty && h(Button, { disabled: busy, onClick: onClose }, t('closeDraft')),
              h(Button, { disabled: busy, onClick: () => dirty ? setDiscarding(true) : onCancel() }, t('cancel'))),
            !pending && discarding && h('div', { className: 'sp-notice', role: 'group', 'aria-label': t('discard'), onKeyDown: e => { if (e.key === 'Escape') setDiscarding(false); } }, h('p', null, t('discardHelp')), h(Button, { disabled: busy, className: 'sp-danger', onClick: onDiscard }, t('discard')), h(Button, { disabled: busy, onClick: () => setDiscarding(false) }, t('keepEditing'))));
        }
        function Page({ scope, kind, panel, locale }) {
          const t = useT(), event = kind === 'events', activeLocale = locale?.getSnapshot?.()?.active;
          const [items, setItems] = useState([]), [total, setTotal] = useState(0), [query, setQuery] = useState(''), [status, setStatus] = useState('');
          const [loading, setLoading] = useState(true), [busy, setBusy] = useState(false), [error, setError] = useState(''), [notice, setNotice] = useState('');
          const [editor, setEditor] = useState(null), [deleting, setDeleting] = useState(null), [range, setRange] = useState(monthRange), [occurrences, setOccurrences] = useState(null), [reminders, setReminders] = useState(null);
          const [drafts, setDrafts] = useState(() => plannerDraftStore.list(scope, kind)), [draftWarning, setDraftWarning] = useState(false);
          const [timezone, setTimezone] = useState(null), [now, setNow] = useState(Date.now);
          const [listError, setListError] = useState(''), [groupTarget, setGroupTarget] = useState(null);
          const [selectedGroup,setSelectedGroup] = useState(null);
          const listHeading = useRef(null), groupHeading = useRef(null), [groupRevision, setGroupRevision] = useState(0);
          const [linked, setLinked] = useState(null), linkedHeading = useRef(null);
          const [rangeBusy, setRangeBusy] = useState(false), [reminderBusy, setReminderBusy] = useState(false);
          const [view, setView] = useState(event ? 'calendar' : 'list'), [month, setMonth] = useState(monthKey);
          const [monthData, setMonthData] = useState(null), [selectedDay, setSelectedDay] = useState(null), [monthBusy, setMonthBusy] = useState(false), [monthRevision, setMonthRevision] = useState(0);
          const mounted = useRef(false), requests = useRef(new Map()), writeLock = useRef(false), editorReturn = useRef(null), deleteReturn = useRef(null), dayHeading = useRef(null);
          useEffect(() => { mounted.current = true; return () => { mounted.current = false; for (const c of requests.current.values()) c.abort(); requests.current.clear(); }; }, []);
          useEffect(() => {
            if (event) return;
            const interval = setInterval(() => setNow(Date.now()), 30_000);
            return () => clearInterval(interval);
          }, [event]);
          useEffect(() => {
            if (!editor?.draft.updated && !draftWarning) return;
            const leave = e => { e.preventDefault(); e.returnValue = ''; };
            window.addEventListener('beforeunload', leave);
            return () => window.removeEventListener('beforeunload', leave);
          }, [Boolean(editor?.draft.updated), draftWarning]);
          const request = useCallback(async (key, action, args, reportError = message => setError(message)) => {
            requests.current.get(key)?.abort(); const controller = new AbortController(); requests.current.set(key, controller);
            try { const result = await api(scope, action, args, controller.signal); return mounted.current && !controller.signal.aborted ? result : null; }
            catch (err) { if (mounted.current && !controller.signal.aborted) reportError?.(err.message || translate('failed'), err); return null; }
            finally { if (requests.current.get(key) === controller) requests.current.delete(key); }
          }, [scope]);
          const listGeneration = useRef(0);
          const load = useCallback(async () => {
            const generation = ++listGeneration.current;
            setLoading(true);
            let failure = '';
            const result = await request('list', 'list', { kind, ...(query.trim() ? { query: query.trim() } : {}), ...(status ? { status } : {}) }, message => { failure = message; });
            if (mounted.current && generation === listGeneration.current) {
              if (validWorkspaceZone(result?.timezone)) {
                setItems(result.items || []); setTotal(result.total || 0); setTimezone(result.timezone); setListError('');
              } else setListError(failure || translate('zoneUnavailable'));
              setLoading(false);
            }
          }, [kind, query, status, request]);
          useEffect(() => { load(); }, [load, groupRevision]);
          useEffect(() => {
            if (!groupTarget || loading || requests.current.has('list') || listError || !timezone) return;
            (groupTarget.group === 'open' ? listHeading : groupHeading).current?.focus();
            setGroupTarget(null);
          }, [groupTarget, loading, listError, timezone]);
          const closeEditor = () => { setEditor(null); editorReturn.current?.focus(); };
          const closeDelete = () => { setDeleting(null); deleteReturn.current?.focus(); };
          const refreshDrafts = () => setDrafts(plannerDraftStore.list(scope, kind));
          const writeDraft = draft => {
            if (!plannerDraftStore.save(scope, kind, draft)) setDraftWarning(true);
            refreshDrafts();
          };
          const clearDraft = id => {
            if (!plannerDraftStore.clear(scope, kind, id)) setDraftWarning(true);
            refreshDrafts();
          };
          const openEditor = (item, trigger, providedDraft) => {
            if (writeLock.current || editor) return;
            const draft = providedDraft || plannerDraftStore.list(scope, kind).find(row => row.item?.id === item?.id) || { item, form: initialPlannerForm(kind, item, timezone) };
            editorReturn.current = trigger;
            setDeleting(null); setError('');
            setEditor({ draft, latest: item });
          };
          const [createRequested, setCreateRequested] = useState(false);
          useEffect(() => {
            // The initial list supplies the space's time zone. Don't open a new form with a guessed zone.
            if (!createRequested) return;
            const decision = createDecision(editor || busy || writeLock.current, loading || requests.current.has('list'), timezone, listError);
            if (decision === 'wait') return;
            setCreateRequested(false);
            if (decision === 'blocked') { setNotice(t('createBlocked')); return; }
            if (createRequested.fromNote) {
              const result = noteTaskDraft(createRequested.fromNote, timezone, plannerDraftStore.list(scope,kind));
              if (result.error) { setNotice(t(result.error)); return; }
              setNotice(''); openEditor(null, null, result.draft); return;
            }
            setNotice(''); openEditor(null, null);
          }, [createRequested, loading, timezone, listError, editor, busy]);
          const loadLatest = async id => {
            if (!id) return;
            const latest = await request('draft-latest', 'get', { kind, id });
            if (latest) setEditor(active => active?.draft.item?.id === id ? { ...active, latest: latest.item } : active);
          };
          const resumeDraft = (draft, trigger) => {
            openEditor(draft.item, trigger, draft);
            if (!draft.pending && draft.item?.id) void loadLatest(draft.item.id);
          };
          const keepEditorDraft = draft => {
            const next = { ...draft, updated: Date.now() };
            writeDraft(next);
            setEditor(active => active ? { ...active, draft: next } : active);
            return next;
          };
          const invalidateAuxiliary = () => {
            ++rangeGeneration.current; ++reminderGeneration.current;
            requests.current.get('calendar')?.abort(); requests.current.get('reminders')?.abort();
            setRangeBusy(false); setReminderBusy(false);
          };
          const refreshAfterMutation = () => {
            setOccurrences(null); setReminders(null); void load(); setMonthRevision(n => n + 1);
          };
          const saveDraft = async args => {
            if (writeLock.current || !editor || !args) return;
            writeLock.current = true; setBusy(true); setError(''); setNotice('');
            invalidateAuxiliary();
            const draft = keepEditorDraft({ ...editor.draft, pending: args });
            const controller = new AbortController(); requests.current.set('write', controller);
            try {
              const result = await api(scope, 'save', args, controller.signal);
              if (!mounted.current || controller.signal.aborted) return;
              clearDraft(draft.item?.id);
              closeEditor(); setNotice(t('saved')); refreshAfterMutation();
              if (linked?.item?.id && linked.item.id === args.item?.id && result.item) setLinked({ item: result.item });
            } catch (err) {
              if (!mounted.current || controller.signal.aborted) return;
              if (err.definite) {
                keepEditorDraft({ ...draft, pending: null });
                if (err.code === 'CONFLICT') void loadLatest(draft.item?.id);
              }
              setError(err.message || t('failed'));
            } finally {
              if (requests.current.get('write') === controller) requests.current.delete('write');
              writeLock.current = false; if (mounted.current) setBusy(false);
            }
          };
          const mutate = async (action, args, success) => {
            if (writeLock.current) return; writeLock.current = true; setBusy(true); setError(''); setNotice('');
            invalidateAuxiliary();
            try {
              const result = await request('write', action, { kind, ...args });
              if (mounted.current && result) {
                closeDelete(); setNotice(t(success)); refreshAfterMutation();
                if (linked?.item?.id === args.id) setLinked(result.item ? { item: result.item } : null);
              }
            } finally { writeLock.current = false; if (mounted.current) setBusy(false); }
          };
          const rangeGeneration = useRef(0), reminderGeneration = useRef(0), monthGeneration = useRef(0);
          const loadRange = async () => {
            setError(''); if (!timeOK(range.from) || !timeOK(range.to)) { setError(t('invalidTime')); return; }
            if (Date.parse(range.from) >= Date.parse(range.to)) { setError(t('invalidRange')); return; }
            const generation = ++rangeGeneration.current; setRangeBusy(true); const result = await request('calendar', 'calendar', range);
            if (mounted.current && generation === rangeGeneration.current) { if (result) setOccurrences(result.occurrences || []); setRangeBusy(false); }
          };
          const loadReminders = async () => { const generation = ++reminderGeneration.current; setReminderBusy(true); const result = await request('reminders', 'reminders', {}); if (mounted.current && generation === reminderGeneration.current) { if (result) setReminders(result.items || []); setReminderBusy(false); } };
          const loadMonth = useCallback(async () => {
            if (!event || view !== 'calendar') return;
            const generation = ++monthGeneration.current;
            setMonthBusy(true); setMonthData(null);
            let failure = '';
            const result = await request('month', 'calendar', monthBounds(month), message => { failure = message; });
            if (mounted.current && generation === monthGeneration.current) { setMonthData({ month, occurrences: result ? result.occurrences || [] : null, failure }); setMonthBusy(false); }
          }, [event, view, month, request]);
          useEffect(() => { loadMonth(); }, [loadMonth, monthRevision]);
          useEffect(() => { if (selectedDay) dayHeading.current?.focus(); }, [selectedDay]);
          useEffect(() => {
            const navigation = typeof workspaceNavigation !== 'undefined' ? workspaceNavigation : null;
            let generation = 0;
            const reveal = async target => {
              if (!target) return;
              if (target.create === true) {
                setGroupTarget(null);
                if ('fromNote' in target && event) { setNotice(t('invalidNote')); return; }
                const fromNote = target.fromNote;
                setCreateRequested('fromNote' in target ? { fromNote:{ id:fromNote?.id, title:fromNote?.title } } : {});
                return;
              }
              setCreateRequested(false);
              const destination = !event && taskGroupTarget(target.group);
              if (destination) {
                ++generation; requests.current.get('linked')?.abort(); setLinked(null);
                setQuery(destination.query); setStatus(destination.status); setNow(Date.now());
                setSelectedGroup(destination.group); setGroupTarget(destination); setGroupRevision(n => n + 1); return;
              }
              setGroupTarget(null);
              if (event && target.record !== true) {
                if (typeof target.date === 'string' && dateOK(target.date)) {
                  setView('calendar'); setMonth(target.date.slice(0,7)); setSelectedDay(target.date);
                }
                return;
              }
              if (typeof target.id !== 'string' || !/^[A-Za-z0-9_-]{1,128}$/.test(target.id)) return;
              const ticket = ++generation;
              setLinked({ loading: true });
              let failure = '';
              const result = await request('linked', 'get', { kind, id: target.id }, (message, err) => { failure = err.code === 'NOT_FOUND' ? t('missingTask') : message; });
              if (mounted.current && ticket === generation) setLinked(result ? { item: result.item } : { failure: failure || t('missingTask') });
            };
            const take = () => { void reveal(navigation?.take(panel)); };
            const unsubscribe = navigation?.subscribe(panel, take);
            take();
            const listener = ({ detail }) => { if (detail?.panel === panel) void reveal(detail); };
            window.addEventListener('dwp:open-record', listener);
            return () => { ++generation; unsubscribe?.(); requests.current.get('linked')?.abort(); window.removeEventListener('dwp:open-record', listener); };
          }, [event, kind, panel, request]);
          useEffect(() => { if (!editor && linked?.item) linkedHeading.current?.focus(); }, [linked?.item, Boolean(editor)]);
          const canEdit = item => item.version != null;
          const taskGroups = event || !timezone ? {} : groupTaskDeadlines(items, timezone, now);
          const dueFormatter = event || !timezone ? null : new Intl.DateTimeFormat(activeLocale, { timeZone: timezone, dateStyle:'medium', timeStyle:'short' });
          const displayEvent = item => formatEventDates(item,activeLocale);
          const displayDue = due => dueFormatter && Number.isFinite(Date.parse(due)) ? dueFormatter.format(new Date(due)) : due;
          const todayKey = formatDay(new Intl.DateTimeFormat('en-US', { year: 'numeric', month: '2-digit', day: '2-digit' }), new Date());
          const [calendarYear, calendarMonth] = month.split('-').map(Number);
          const monthLabel = new Intl.DateTimeFormat(activeLocale, { year: 'numeric', month: 'long' }).format(new Date(calendarYear, calendarMonth - 1, 1));
          const leadDays = (new Date(calendarYear, calendarMonth - 1, 1).getDay() + 6) % 7;
          const daysInMonth = new Date(calendarYear, calendarMonth, 0).getDate();
          const occurrenceTime = (occurrence) => {
            try { return new Intl.DateTimeFormat(activeLocale, { hour: '2-digit', minute: '2-digit', timeZone: occurrence.timezone || 'Asia/Shanghai' }).format(new Date(occurrence.occurrence_start)); }
            catch (_) { return new Date(occurrence.occurrence_start).toLocaleTimeString(); }
          };
          const visibleMonth = monthData?.month === month ? monthData : null;
          const monthOccurrences = visibleMonth?.occurrences;
          const dayKey = day => `${month}-${String(day).padStart(2, '0')}`;
          const byDate = groupMonthOccurrences(month, daysInMonth, monthOccurrences || []);
          const selectedEvents = byDate.get(selectedDay);
          const dayControl = key => ({ 'aria-expanded': selectedDay === key, onClick: () => setSelectedDay(current => current === key ? null : key) });
          const changeMonth = next => { setSelectedDay(null); setMonth(next); };
          const monthCard = () => h('section', { className: 'sp-card sp-calendar' },
            h('div', { className: 'sp-calendar-head' },
              h('div', { className: 'sp-row' },
                h(Button, { disabled: busy || monthBusy, 'aria-label': t('previousMonth'), onClick: () => changeMonth(current => shiftMonthKey(current, -1)) }, '‹'),
                h('strong', { className: 'sp-calendar-title' }, monthLabel),
                h(Button, { disabled: busy || monthBusy, 'aria-label': t('nextMonth'), onClick: () => changeMonth(current => shiftMonthKey(current, 1)) }, '›')),
              h('div', { className: 'sp-row' },
                h(Button, { disabled: busy || monthBusy, onClick: () => changeMonth(monthKey()) }, t('today')),
                monthBusy && h('span', { className: 'sp-muted', role: 'status' }, t('loading')))),
            h('div', { className: 'sp-calendar-weekdays' }, ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'].map(day => h('span', { key: day, className: 'sp-calendar-weekday' }, t(day)))),
            h('div', { className: 'sp-calendar-grid' },
              Array.from({ length: leadDays }, (_, index) => h('div', { key: 'lead-' + index, className: 'sp-calendar-day sp-calendar-day-empty', 'aria-hidden': true })),
              Array.from({ length: daysInMonth }, (_, index) => {
                const day = index + 1, key = dayKey(day), list = byDate.get(key) || [], shown = list.slice(0, 3), more = list.length - shown.length;
                return h('div', { key, className: 'sp-calendar-day' + (key === todayKey ? ' sp-calendar-today' : '') },
                  h('div', { className: 'sp-calendar-day-head' }, list.length ? h(Button, { ...dayControl(key), className: 'sp-day-button', 'aria-label': t('dayEvents') + ' ' + key }, String(day)) : h('span', null, String(day)), list.length ? h('span', { className: 'sp-calendar-count' }, String(list.length)) : null),
                  h('div', { className: 'sp-calendar-events' },
                    shown.map(({ occurrence, continues }, chipIndex) => h('span', { key: (occurrence.id || '') + ':' + chipIndex, className: 'sp-calendar-event' + (occurrence.all_day ? ' sp-calendar-event-allday' : ''), title: (occurrence.all_day ? t('allDay') : occurrenceTime(occurrence)) + ' · ' + occurrence.title },
                      occurrence.all_day || continues ? null : h('span', { className: 'sp-calendar-event-time' }, occurrenceTime(occurrence)),
                      h('span', { className: 'sp-calendar-event-title' }, occurrence.title))),
                    more > 0 ? h(Button, { ...dayControl(key), className: 'sp-calendar-more sp-day-button', 'aria-label': t('moreEvents') + ' ' + key }, '+ ' + more) : null));
              })),
            selectedEvents && h('section', { className: 'sp-card sp-calendar-detail' },
              h('h2', { ref: dayHeading, tabIndex: -1 }, t('dayEvents') + ' ' + selectedDay),
              h('ul', { className: 'sp-list' }, selectedEvents.map(({ occurrence: item }, index) => h('li', { key: item.id + ':' + item.occurrence_start + ':' + index, className: 'sp-item' },
                h('strong', null, item.title), h('p', { className: 'sp-muted' }, (item.all_day ? t('allDay') + ' · ' : '') + displayEvent(item)),
                item.description && h('p', { className: 'sp-text' }, item.description))))),
            visibleMonth?.failure && h('div', { className: 'sp-notice sp-error' }, h('p', { role: 'alert' }, t('monthFailed') + ' ' + visibleMonth.failure), h(Button, { disabled: busy || monthBusy, onClick: loadMonth }, t('retryMonth'))),
            monthOccurrences && byDate.size === 0 && !monthBusy && h('p', { className: 'sp-empty' }, t('noMonthEvents'))
          );
          const renderRow = item => h('li', { className: 'sp-item sp-stack' + (item.status === 'done' && !event ? ' sp-done' : ''), key: item.id },
            h('div', { className: 'sp-item-head' },
              !event && h('label', { className: 'sp-task-toggle', title: t(item.status === 'done' ? 'reopen' : 'complete') },
                h('input', { type: 'checkbox', checked: item.status === 'done', disabled: busy || !!editor || !canEdit(item), 'aria-label': t(item.status === 'done' ? 'reopen' : 'complete'), onChange: () => mutate('status', { id: item.id, version: item.version, status: item.status === 'done' ? 'open' : 'done' }, 'updated') }),
                h('span', null, t(item.status === 'done' ? 'done' : 'complete'))),
              h('div', { className: 'sp-item-copy' },
                h('h3', null, item.title),
                h('p', { className: 'sp-muted' }, t(item.status) + ' · ' + (event ? displayEvent(item) + (item.all_day ? ' · ' + t('allDay') : '') + (item.repeat ? ' · ' + t(item.repeat.frequency) : '') : (item.project || t('inbox')) + ' · ' + t(item.priority) + (item.due_on ? ' · ' + item.due_on : item.due_at ? ' · ' + displayDue(item.due_at) : ''))),
                item.description && h('p', { className: 'sp-text' }, item.description),
                item.tags?.length > 0 && h('p', { className: 'sp-muted' }, item.tags.join(' · ')))),
            h('div', { className: 'sp-row' },
              h(Button, { disabled: busy || !!editor || !canEdit(item), title: !canEdit(item) ? t('versionMissing') : undefined, onClick: e => openEditor(item, e.currentTarget) }, t('edit')),
              h(Button, { disabled: busy || !!editor || !canEdit(item), className: 'sp-danger', onClick: e => { deleteReturn.current = e.currentTarget; setDeleting(item); } }, t('remove'))),
            deleting?.id === item.id && h('div', { className: 'sp-notice', role: 'group', 'aria-label': t('confirmDelete'), onKeyDown: e => { if (e.key === 'Escape' && !busy) closeDelete(); } }, h('p', null, t('deleteHelp')), h('strong', null, item.title), h('div', { className: 'sp-row' }, h(Button, { className: 'sp-danger', disabled: busy, onClick: () => mutate('delete', { id: item.id, version: item.version }, 'removed') }, t('confirmDelete')), h(Button, { disabled: busy, onClick: closeDelete }, t('cancel')))));
          return h('section', { className: 'sp-page dwp-page', 'aria-label': t(panel) }, h('style', null, css), h('div', { className: 'sp-wrap dwp-content' },
            h('header', { className: 'dwp-heading' },
              h('div', { className: 'dwp-identity' }, h('span', { className: 'dwp-mark' }, h(Icon, { task: !event, size: 22 })), h('div', { className: 'dwp-copy' }, h('h1', null, t(panel)))),
              h('div', { className: 'dwp-actions' }, h(Button, { disabled: busy || loading, onClick: () => { setError(''); load(); if (event && view === 'calendar') setMonthRevision(n => n + 1); } }, t('refresh')),
                h(Button, { className: 'sp-primary', disabled: busy || !!editor || loading || !timezone || !!listError, onClick: e => openEditor(null, e.currentTarget) }, t('add')))),
            listError && h('div', { className:'sp-notice sp-error', role:'alert' }, listError, ' ', h(Button,{disabled:loading || busy,onClick:load},t('refresh'))),
            error && h('div', { className: 'sp-notice sp-error', role: 'alert' }, error), notice && h('div', { className: 'sp-notice', role: 'status' }, notice), busy && h('p', { role: 'status' }, t('busy')),
            draftWarning && h('div', { className: 'sp-notice sp-error', role: 'alert' }, t('draftError')),
            linked && h('section', { className: 'sp-card sp-stack' },
              h('div', { className: 'sp-row sp-between' }, h('h2', { ref: linkedHeading, tabIndex: -1 }, t('directTask')), h(Button, { disabled: linked.loading, onClick: () => setLinked(null) }, t('closeLinked'))),
              linked.loading ? h('p', { role: 'status' }, t('loading')) : linked.failure ? h('p', { role: 'alert' }, linked.failure) : h(React.Fragment, null,
                h('strong', null, linked.item.title), h('p', { className: 'sp-muted' }, t(linked.item.status) + (event ? ' · ' + displayEvent(linked.item) + (linked.item.all_day ? ' · ' + t('allDay') : '') : linked.item.due_on ? ' · ' + linked.item.due_on : linked.item.due_at ? ' · ' + displayDue(linked.item.due_at) : '')),
                linked.item.description && h('p', { className: 'sp-text' }, linked.item.description),
                h('div', null, h(Button, { disabled: busy || !!editor || !timezone || !canEdit(linked.item), onClick: e => openEditor(linked.item, e.currentTarget) }, t('edit'))))),
            !editor && drafts.length > 0 && h('section', { className: 'sp-card sp-stack', 'aria-label': t('drafts') }, h('h2', null, t('drafts')),
              h('ul', { className: 'sp-list' }, drafts.map(draft => h('li', { className: 'sp-row sp-between sp-item', key: draft.item?.id ?? 'new' },
                h('div', null, h('strong', null, draft.form.title.trim() || draft.item?.title || t('add')), draft.pending && h('small', null, t('unconfirmed'))),
                h(Button, { disabled: busy || !timezone, onClick: e => resumeDraft(draft, e.currentTarget) }, t('resumeDraft')))))),
            h('div', { className: 'sp-row sp-toolbar' + (event && view === 'calendar' ? ' sp-toolbar-views' : '') },
              event ? h('div', { className: 'sp-view-switch dwp-segments', role: 'group', 'aria-label': t('calendarView') },
                h(Button, { type: 'button', 'aria-pressed': view === 'calendar', onClick: () => setView('calendar') }, t('calendarView')),
                h(Button, { type: 'button', 'aria-pressed': view === 'list', onClick: () => setView('list') }, t('listView'))) : null,
              (!event || view === 'list') && h(Field, { label: t('search') }, h('input', { type: 'search', value: query, disabled: busy, onChange: e => { setSelectedGroup(null); setGroupTarget(null); setQuery(e.target.value); } })),
              (!event || view === 'list') && h(Field, { label: t('filter') }, h('select', { value: status, disabled: busy, onChange: e => { setSelectedGroup(null); setGroupTarget(null); setStatus(e.target.value); } }, h('option', { value: '' }, t('all')), (event ? ['active', 'cancelled'] : ['open', 'done']).map(x => h('option', { key: x, value: x }, t(x)))))),
            editor && h(Editor, { key: JSON.stringify(editor.draft.item?.id ?? null), kind, draft: editor.draft, items, busy, latest: editor.latest, workTimezone:timezone,
              onChange: form => keepEditorDraft({ ...editor.draft, form }),
              onCancel: closeEditor, onClose: closeEditor,
              onDiscard: () => { clearDraft(editor.draft.item?.id); closeEditor(); },
              onRebase: form => { setError(''); keepEditorDraft({ ...editor.draft, item: editor.latest, form }); },
              onSave: (item, version) => saveDraft({ kind, item, ...(version != null ? { version } : {}), request_id: newSaveKey() }),
              onRetry: () => saveDraft(editor.draft.pending) }),
            (!event || view === 'list') && h('div', { className: 'sp-card', 'aria-busy': loading },
              h('div', { className: 'sp-row sp-between' }, h('h2', { ref:listHeading,tabIndex:-1 }, t(panel)), h('span', { className: 'sp-muted' }, t('total') + ' ' + total)),
              !event && timezone && h('p', { className: 'sp-muted' }, t('taskZone') + ' ' + timezone),
              !event && !loading && !listError && selectedGroup && selectedGroup !== 'open' && !taskGroups[selectedGroup]?.length &&
                h('h3',{ref:groupHeading,tabIndex:-1},t(selectedGroup) + ' · ' + t('groupEmpty')),
              loading ? h('p', { role: 'status' }, t('loading')) : !items.length ? h('p', { className: 'sp-empty' }, t('empty')) : event ?
                h('ul', { className: 'sp-list' }, items.map(renderRow)) : Object.entries(taskGroups).map(([name, group]) => group.length > 0 && h('section', { className: 'sp-task-group', key: name, 'aria-label': t(name) },
                  h('h3', {ref:selectedGroup === name ? groupHeading : null,tabIndex:-1}, t(name) + ' · ' + group.length), h('ul', { className: 'sp-list' }, group.map(renderRow))))),
            event && view === 'calendar' && monthCard(),
            event && view === 'list' && h('details', { className: 'sp-card' }, h('summary', null, t('calendar')), h('p', { className: 'sp-muted' }, t('rangeHelp')), h('div', { className: 'sp-grid' }, ['from', 'to'].map(key => h(Field, { label: t(key), key }, h('input', { value: range[key], onChange: e => { setRange(current => ({ ...current, [key]: e.target.value })); setOccurrences(null); } })))), h(Button, { disabled: rangeBusy || busy, onClick: loadRange }, t('showRange')), rangeBusy && h('p', { role: 'status' }, t('loading')), occurrences && (!occurrences.length ? h('p', { className: 'sp-empty' }, t('noOccurrences')) : h('ul', { className: 'sp-list' }, occurrences.map((item, index) => h('li', { className: 'sp-item', key: item.id + ':' + item.start + ':' + index }, h('strong', null, item.title), h('p', { className: 'sp-muted' }, displayEvent(item) + (item.all_day ? ' · ' + t('allDay') : ''))))))),
            h('details', { className: 'sp-card' }, h('summary', null, t('overview')), h('p', { className: 'sp-muted' }, t('overviewHelp')), h(Button, { disabled: reminderBusy || busy, onClick: loadReminders }, t('refresh')), reminderBusy && h('p', { role: 'status' }, t('loading')), reminders && (!reminders.length ? h('p', { className: 'sp-empty' }, t('noReminders')) : h('ul', { className: 'sp-list' }, reminders.map((item, index) => h('li', { className: 'sp-item', key: (item.id || index) + ':' + index }, h('strong', null, item.title || item.item?.title || item.id), h('p', { className: 'sp-muted' }, [item.run_at, item.start, item.offset_minutes != null ? item.offset_minutes + ' min' : ''].filter(Boolean).join(' · '))))))),
          ));
        }
        if (typeof deskViews !== 'undefined') {
          ctx.effect(() => {
            deskViews.calendar = ({ scope }) => h(Page, { scope, kind: 'events', panel: scope + '-calendar', locale: ctx.locale, key: scope + '-calendar' });
            deskViews.tasks = ({ scope }) => h(Page, { scope, kind: 'tasks', panel: scope + '-tasks', locale: ctx.locale, key: scope + '-tasks' });
            return () => { delete deskViews.calendar; delete deskViews.tasks; };
          });
        } else {
          for (const [scope, view, order] of [['work', 'calendar', 41], ['work', 'tasks', 42], ['personal', 'calendar', 43], ['personal', 'tasks', 44]]) {
            const id = scope + '-' + view, kind = view === 'calendar' ? 'events' : 'tasks';
            ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: id, locale: NS }, () => h(Page, { scope, kind, panel: id, locale: ctx.locale, key: id })));
            ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({ name: 'sidebar.panellist', id, order, locale: NS, label: () => translate(id) }, props => h(Icon, { ...props, task: view === 'tasks' })));
          }
        }
      },
    };
}

function create_plans(require) {
    const React = require('react');
    const { useState, useEffect, useRef, useCallback, useSyncExternalStore } = React;
    const h = React.createElement, NS = 'split-plans';
    const zh = {
      dataTitle: "分区容量与数据备份",
      dataActions: "备份与恢复",
      dataExport: "导出本分区 JSON",
      dataSelect: "选择备份并预览",
      dataConfirm: "确认恢复到当前空分区",
      dataDone: "已恢复备份。",
      dataDownloaded: "已生成备份文件。",
      dataUsageFailed: "无法读取用量。",
      dataLarge: "文件超过备份大小上限。",
      dataWarning: "容量达到八成，建议先保留备份。",
      dataFull: "有用量已达上限。回执满时，所有新写入都会被拒绝。",
      dataScope: "只可恢复到同模块、同分区的空存储，不覆盖、不合并。恢复已满的备份不会解除容量限制。",
      dataPreview: "校验通过，拟恢复到",
      dataOccupied: "当前分区不为空，禁止覆盖。",
      dataUncertain: "结果未确认，可重试原确认或刷新核对。不会覆盖已有资料。",
      dataContents: "含当前计划、暂停历史、打卡及回执（可能保留已删除内容）。不含浏览器草稿，请私密保管。",
      data_notes: "现有笔记",
      data_snapshots: "历史版本",
      data_plans: "现有计划",
      data_checkins: "打卡",
      data_receipts: "防重复写入回执",
      data_bytes: "存储用量",
      navQueued: "有一条待打开的记录。请先处理或关闭当前编辑。", navMissing: "未在本分区找到目标。",
      'personal-plans': '个人计划', 'work-plans': '工作计划',
      create: '新建计划书', edit: '编辑计划书', save: '保存', cancel: '取消', refresh: '刷新', select: '选择计划书', empty: '暂无计划书，点击“新建计划书”开始。', loading: '加载中…', failed: '加载失败，请刷新重试。旧结果已隐藏，未保存的表单仍保留。',
      title: '标题', description: '摘要', content: '计划书正文（Markdown）', preview: '预览', source: '编辑正文', markdownHelp: '使用 ![图片说明](https://…) 内嵌图片。浏览器会向图片来源请求；仅支持 HTTPS 直链，不执行 HTML 或脚本。', noContent: '尚无正文，可编辑补充目标与执行步骤。',
      imageFailed: '图片未能加载', openImage: '打开原图', todayRecord: '查看今日打卡',
      start_date: '开始日期', end_date: '结束日期（含当天，可空）', frequency: '执行周期', daily: '每天', weekly: '每周', weekdays: '执行星期', mon: '周一', tue: '周二', wed: '周三', thu: '周四', fri: '周五', sat: '周六', sun: '周日',
      status: '计划状态', active: '进行中', paused: '已暂停', completed: '已结束', freeze: '已有打卡后，不能修改日期或执行周期；可继续编辑正文与状态。日期范围为 2000–2099 年。',
      done_count: '已完成', skipped_count: '已跳过', scheduled_count: '累计应执行', completion_rate: '完成率', current_streak: '当前连续', longest_streak: '最长连续', statsHelp: '连续次数按计划执行日计算，不按自然日。今天尚未打卡会中断当前连续。',
      draftWarning: '浏览器无法读取或暂存草稿。离开前请保存计划或复制内容。', draftCleanup: '浏览器未能清除旧草稿。再次编辑时请核对内容。',
      upcoming: '待开始', ended: '已结束', scheduled: '待执行', trend: '执行日完成率', recent: '近 7 天（含今天）', previousWeek: '此前 7 天', noSchedule: '无执行日',
      today: '今天', todayAction: '今日打卡', zone: '时区', month: '打卡月历', previous: '上个月', next: '下个月', date: '打卡日期', note: '打卡备注', done: '已完成', skipped: '已跳过', pending: '未打卡', off: '非执行日', markDone: '记录完成', markSkip: '记录跳过', undo: '撤销此日打卡', checkinHelp: '点击有打卡的日期查看备注，或点击执行日补卡。补卡或撤销仅限今天及过去 365 天。不会自动发送打卡提醒。',
      readOnlyCheckin: '此日期的打卡仅供查看。', closeCheckin: '关闭', remove: '删除计划书', confirmDelete: '确认永久删除', deleteHelp: '将永久删除此计划书及全部打卡记录，无法撤销。', saved: '操作已保存。', retry: '重试同一请求', uncertain: '请求结果不确定。请重试同一请求（不会重复创建），或取消重试并刷新确认。', abandon: '取消重试并刷新', busy: '正在保存…', unsaved: '请先保存或取消当前编辑。',
      discardHelp: '有未保存的修改，确定放弃？', discard: '放弃修改', keepEditing: '继续编辑', draftRestored: '已恢复上次未保存的草稿；保存或放弃后清除。', conflict: '版本冲突：已加载最新版本，请确认内容后再次保存。', noPlan: '此计划书已不存在，已关闭编辑。',
    };
    const en = {
      dataTitle: "Space usage and backups",
      dataActions: "Backup and restore",
      dataExport: "Export this space as JSON",
      dataSelect: "Choose a backup to preview",
      dataConfirm: "Confirm restore into this empty space",
      dataDone: "Backup restored.",
      dataDownloaded: "Backup file created.",
      dataUsageFailed: "Could not read usage.",
      dataLarge: "File exceeds backup size limit.",
      dataWarning: "At least 80% of one limit is used. Keep a backup.",
      dataFull: "A limit was reached. A full receipt log blocks new writes.",
      dataScope: "Restore only into an empty space of the same type and module. No overwrite or merge. Restoring a full backup does not free capacity.",
      dataPreview: "Validated. Restore into",
      dataOccupied: "This space is not empty and cannot be overwritten.",
      dataUncertain: "Result unconfirmed. Retry this confirmation or refresh to check; no existing data will be overwritten.",
      dataContents: "Includes current plans, suspension history, check-ins and receipts (which can retain deleted content). Excludes browser drafts. Store privately.",
      data_notes: "Notes",
      data_snapshots: "Revisions",
      data_plans: "Plans",
      data_checkins: "Check-ins",
      data_receipts: "Write receipts",
      data_bytes: "Storage",
      navQueued: "A record is queued. Finish or close the current editor first.", navMissing: "Target not found in this space.",
      'personal-plans': 'Personal plans', 'work-plans': 'Work plans',
      create: 'Create plan book', edit: 'Edit plan book', save: 'Save', cancel: 'Cancel', refresh: 'Refresh', select: 'Select plan book', empty: 'No plan books yet. Choose Create plan book to begin.', loading: 'Loading…', failed: 'Loading failed. Refresh to retry. Previous results are hidden; unsaved forms are retained.',
      title: 'Title', description: 'Summary', content: 'Plan document (Markdown)', preview: 'Preview', source: 'Edit source', markdownHelp: 'Embed an image with ![Description](https://…). Your browser contacts the image source. Only direct HTTPS URLs are supported; HTML and scripts are not executed.', noContent: 'No document yet. Edit to add goals and steps.',
      imageFailed: 'Image could not load', openImage: 'Open original image', todayRecord: 'View today’s check-in',
      start_date: 'Start date', end_date: 'End date (inclusive, optional)', frequency: 'Frequency', daily: 'Daily', weekly: 'Weekly', weekdays: 'Weekdays', mon: 'Mon', tue: 'Tue', wed: 'Wed', thu: 'Thu', fri: 'Fri', sat: 'Sat', sun: 'Sun',
      status: 'Plan status', active: 'Active', paused: 'Paused', completed: 'Completed', freeze: 'Dates and recurrence are frozen after the first check-in. Document and status remain editable. Dates must be in 2000–2099.',
      done_count: 'Completed', skipped_count: 'Skipped', scheduled_count: 'Scheduled to date', completion_rate: 'Completion rate', current_streak: 'Current streak', longest_streak: 'Longest streak', statsHelp: 'Streaks count scheduled days, not calendar days. An unchecked scheduled today breaks the current streak.',
      draftWarning: 'Browser draft storage failed. Save the plan or copy your work before leaving.', draftCleanup: 'The old draft could not be cleared. Check its contents when reopening.',
      upcoming: 'Not started', ended: 'Ended', scheduled: 'Scheduled', trend: 'Completion on scheduled days', recent: 'Last 7 days (incl. today)', previousWeek: 'Prior 7 days', noSchedule: 'No scheduled days',
      today: 'Today', todayAction: 'Today’s check-in', zone: 'Time zone', month: 'Check-in calendar', previous: 'Previous month', next: 'Next month', date: 'Check-in date', note: 'Check-in note', done: 'Done', skipped: 'Skipped', pending: 'Not checked in', off: 'Not scheduled', markDone: 'Record done', markSkip: 'Record skipped', undo: 'Undo this check-in', checkinHelp: 'Select a check-in to view its note, or select a scheduled day to log it. You can log or undo check-ins for today and the previous 365 days. No automatic check-in reminders are sent.',
      readOnlyCheckin: 'This check-in is read-only.', closeCheckin: 'Close', remove: 'Delete plan book', confirmDelete: 'Permanently delete', deleteHelp: 'Permanently delete this plan book and all its check-ins? This cannot be undone.', saved: 'Changes saved.', retry: 'Retry same request', uncertain: 'The request outcome is uncertain. Retry the same request safely, or cancel the retry and refresh to inspect state.', abandon: 'Cancel retry and refresh', busy: 'Saving…', unsaved: 'Save or cancel the current editor first.',
      discardHelp: 'Discard unsaved changes?', discard: 'Discard changes', keepEditing: 'Keep editing', draftRestored: 'Restored an unsaved draft. Saving or discarding clears it.', conflict: 'Version conflict: the latest version is loaded. Review and save again.', noPlan: 'This plan book no longer exists; the editor was closed.',
    };
    const css = `
/* Personal workspace — plans scope */
.bp-page{height:100%;overflow:auto;box-sizing:border-box;min-width:0;padding:calc(var(--dsh-frame-top-clearance,0px) + 22px) clamp(18px,3.2vw,44px) 52px;color:var(--dsw-alias-label-primary);background:radial-gradient(1100px 380px at 112% -160px,color-mix(in srgb,var(--dsw-alias-state-business-primary) 8%,transparent),transparent 70%),var(--dsw-alias-bg-base);font:inherit;font-size:14px;line-height:1.55}
.bp-page *{box-sizing:border-box}
.bp-wrap{max-width:1120px;margin:auto}
.bp-page h1{font-size:clamp(26px,2.4vw,32px);line-height:1.18;font-weight:600;letter-spacing:-.02em;margin:0 0 10px}
.bp-page h2{font-size:19px;line-height:1.3;font-weight:600;letter-spacing:-.01em;margin:0 0 12px;overflow-wrap:anywhere}
.bp-page h3{font-size:15px;font-weight:600}
.bp-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.bp-between{justify-content:space-between}
.bp-muted{color:var(--dsw-alias-label-secondary);font-size:13px;line-height:1.65;margin:0}
p.bp-card{text-align:center;color:var(--dsw-alias-label-secondary);border-style:dashed;box-shadow:none}
.bp-card{padding:18px;border:1px solid var(--dsw-alias-border-l2);border-radius:16px;margin:16px 0;min-width:0;background:var(--dsw-alias-bg-layer-1);box-shadow:0 1px 2px rgb(16 24 40 / 5%),0 10px 24px -16px rgb(16 24 40 / 22%)}
.bp-page button,.bp-page input,.bp-page select,.bp-page textarea{font:inherit;color:inherit}
.bp-page button{cursor:pointer;min-height:34px;padding:6px 13px;border:1px solid var(--dsw-alias-border-l2);border-radius:10px;background:var(--dsw-alias-bg-layer-1);display:inline-flex;align-items:center;justify-content:center;gap:6px;transition:background .16s,border-color .16s,box-shadow .16s,color .16s,transform .08s}
.bp-page button:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover);border-color:var(--dsw-alias-border-l3)}
.bp-page button:active:not(:disabled){transform:translateY(1px)}
.bp-page button:disabled{opacity:.45;cursor:not-allowed}
.bp-page button:focus-visible,.bp-page input:focus-visible,.bp-page textarea:focus-visible,.bp-page select:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px}
.bp-page .bp-primary{background:var(--dsw-alias-brand-primary);border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-label-primary-foreground);font-weight:600;box-shadow:0 10px 22px -16px color-mix(in srgb,var(--dsw-alias-brand-primary) 65%,transparent)}
.bp-page .bp-primary:hover:not(:disabled){background:var(--dsw-alias-button-primary-hover);border-color:var(--dsw-alias-button-primary-hover);color:var(--dsw-alias-label-primary-foreground)}
.bp-page .bp-danger{color:var(--dsw-alias-state-error-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 32%,var(--dsw-alias-border-l2))}
.bp-page .bp-danger:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover-danger)}
.bp-page input:not([type=checkbox]),.bp-page textarea,.bp-page select{width:100%;padding:8px 12px;border-radius:10px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);min-width:0;min-height:38px;transition:border-color .16s,box-shadow .16s}
.bp-page input:not([type=checkbox]):hover,.bp-page textarea:hover,.bp-page select:hover{border-color:var(--dsw-alias-border-l3)}
.bp-page input:not([type=checkbox]):focus,.bp-page textarea:focus,.bp-page select:focus{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:1px;border-color:var(--dsw-alias-state-business-primary);box-shadow:0 0 0 4px color-mix(in srgb,var(--dsw-alias-state-business-primary) 14%,transparent)}
.bp-page textarea{resize:vertical;min-height:88px}
.bp-page .bp-document-input{min-height:280px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:13px;line-height:1.7}
.bp-page input[type=checkbox]{width:16px;height:16px;accent-color:var(--dsw-alias-state-business-primary);margin:0}
.bp-field{display:grid;gap:7px;font-size:13px;min-width:0}
.bp-field>span{color:var(--dsw-alias-label-secondary);font-size:12px;font-weight:500}
.bp-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.bp-wide{grid-column:1/-1}
.bp-page fieldset{border:0;padding:0;margin:0;min-width:0;display:grid;gap:14px}
.bp-check{display:inline-flex;align-items:center;gap:7px;min-height:34px;font-size:13px;cursor:pointer}
.bp-notice{position:relative;border:1px solid color-mix(in srgb,var(--dsw-alias-state-business-primary) 18%,var(--dsw-alias-border-l1));border-radius:12px;padding:12px 14px 12px 16px;margin:12px 0;overflow-wrap:anywhere;background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 6%,transparent)}
.bp-notice::before{content:'';position:absolute;left:0;top:10px;bottom:10px;width:3px;border-radius:99px;background:var(--dsw-alias-state-business-primary)}
.bp-notice.bp-error{border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 26%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 7%,transparent)}
.bp-notice.bp-error::before{background:var(--dsw-alias-state-error-primary)}
.bp-error{color:var(--dsw-alias-state-error-primary)}
.bp-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.bp-stat{padding:14px 16px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 3%,transparent);border:1px solid var(--dsw-alias-border-l1);border-radius:12px;display:grid;gap:2px}
.bp-stat strong{display:block;font-size:24px;line-height:1.25;font-weight:600;font-variant-numeric:tabular-nums;letter-spacing:-.02em}
.bp-stat span{font-size:12px;color:var(--dsw-alias-label-secondary);line-height:1.5}
.bp-reading{line-height:1.82;overflow-wrap:anywhere;white-space:normal;font-size:14.5px}
.bp-reading p{white-space:pre-wrap;margin:12px 0}
.bp-reading h1,.bp-reading h2,.bp-reading h3,.bp-reading h4{margin:22px 0 8px;font-size:18px}
.bp-reading ul,.bp-reading ol{padding-left:1.5em}
.bp-reading pre{overflow:auto;white-space:pre-wrap;padding:14px 16px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 4%,transparent);border:1px solid var(--dsw-alias-border-l1);border-radius:12px;font-size:12.5px;line-height:1.7}
.bp-reading code{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:.92em;padding:1px 5px;border-radius:5px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent)}
.bp-reading h5,.bp-reading h6{margin:20px 0 8px;font-size:15px}
.bp-reading li{margin:4px 0}
.bp-reading pre code{padding:0;background:none;font-size:inherit}
.bp-reading strong{font-weight:600}
.bp-reading em{font-style:italic}
.bp-reading del{text-decoration:line-through;opacity:.72}
.bp-reading a{color:var(--dsw-alias-state-business-primary);text-decoration:underline;text-underline-offset:2px;overflow-wrap:anywhere}
.bp-reading a:hover{text-decoration-thickness:2px}
.bp-reading a:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px;border-radius:3px}
.bp-reading blockquote{margin:14px 0;padding:8px 16px;border-left:3px solid color-mix(in srgb,var(--dsw-alias-state-business-primary) 45%,transparent);border-radius:0 10px 10px 0;background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 5%,transparent);color:var(--dsw-alias-label-secondary)}
.bp-reading blockquote p{margin:4px 0}
.bp-reading hr{border:0;border-top:1px solid var(--dsw-alias-border-l2);margin:22px 0}
.bp-reading .bp-task{display:flex;align-items:flex-start;gap:8px}
.bp-reading .bp-task input{width:15px;height:15px;margin:4px 0 0;flex:none;accent-color:var(--dsw-alias-state-business-primary);opacity:1}
.bp-reading .bp-task span{min-width:0}
.bp-reading .bp-table-wrap{margin:14px 0;overflow:auto;border:1px solid var(--dsw-alias-border-l1);border-radius:12px}
.bp-reading table{width:100%;border-collapse:separate;border-spacing:0;font-size:13px;line-height:1.6}
.bp-reading th,.bp-reading td{padding:8px 12px;border-bottom:1px solid var(--dsw-alias-border-l1);text-align:left;vertical-align:top;min-width:90px;overflow-wrap:anywhere}
.bp-reading th{background:color-mix(in srgb,var(--dsw-alias-label-primary) 3%,transparent);font-weight:600;white-space:nowrap}
.bp-reading tbody tr:last-child td{border-bottom:0}
.bp-reading .bp-md-image{display:inline-block;max-inline-size:100%;vertical-align:middle}
.bp-reading .bp-md-image img{display:block;max-inline-size:100%;max-block-size:65vh;inline-size:auto;block-size:auto;object-fit:contain;border-radius:8px}
.bp-reading .bp-image-failed{color:var(--dsw-alias-label-secondary);font-size:.9em}
.bp-checkin-strip{margin-block:12px;border-block-start:1px solid var(--dsw-alias-border-l2);padding-block-start:10px}
.bp-checkin-strip strong{font-size:13px}
.bp-checkin-detail{scroll-margin-block-start:18px}
.bp-checkin-detail h3{margin:0 0 10px;scroll-margin-block-start:18px}
.bp-reading>:first-child{margin-top:0}
.bp-reading>:last-child{margin-bottom:0}
.bp-calendar{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;margin-top:14px}
.bp-calendar>.bp-muted{font-size:11px;letter-spacing:.05em;text-transform:uppercase;padding:2px 0 4px}
.bp-calendar .bp-day{padding:8px 2px;min-height:66px;display:grid;gap:3px;text-align:center;align-content:center;justify-content:center;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-radius:12px;font-size:13px;font-weight:500;transition:background .14s,border-color .14s,box-shadow .14s}
.bp-calendar .bp-day:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover);border-color:var(--dsw-alias-border-l2)}
.bp-calendar .bp-day:disabled{opacity:.6;background:transparent;border-style:dashed}
.bp-calendar .bp-day>span{font-size:13px;font-weight:600;font-variant-numeric:tabular-nums}
.bp-day small{font-size:10.5px;line-height:1.3;overflow-wrap:anywhere;color:var(--dsw-alias-label-secondary)}
.bp-page .bp-day.bp-done{border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 45%,var(--dsw-alias-border-l2));background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 12%,transparent)}
.bp-page .bp-day.bp-skipped{border-color:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 45%,var(--dsw-alias-border-l2));background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 13%,transparent)}
.bp-page .bp-day.bp-done small,.bp-page .bp-day.bp-skipped small{color:var(--dsw-alias-label-primary);font-weight:600}
.bp-page .bp-day.bp-done:disabled,.bp-page .bp-day.bp-skipped:disabled,.bp-page .bp-day.bp-picked:disabled{opacity:1;border-style:solid}
.bp-page .bp-picked{outline:2px solid var(--dsw-alias-state-business-primary);outline-offset:-2px;border-color:transparent}
.bp-page [role=status]{color:var(--dsw-alias-label-secondary);font-size:13px}
@media(max-width:680px){.bp-grid{grid-template-columns:minmax(0,1fr)}.bp-stats{grid-template-columns:repeat(2,minmax(0,1fr))}.bp-page{padding-inline:16px}.bp-card{padding:14px}.bp-day small{font-size:10px}.bp-calendar{gap:4px}.bp-calendar .bp-day{min-height:58px}.bp-page input:not([type=checkbox]),.bp-page textarea,.bp-page select{font-size:16px}}

/* Card header alignment */
.bp-row>h2{margin-bottom:0}

@media(max-width:430px){.bp-calendar .bp-day{min-height:50px;padding:5px 2px}.bp-calendar .bp-day small{display:none}}
@media (pointer:coarse){.bp-page input:not([type=checkbox]),.bp-page textarea,.bp-page select{font-size:16px}}
@media (prefers-reduced-motion:reduce){.bp-page *,.bp-page *::before,.bp-page *::after{transition:none!important;transform:none!important}}
@media (hover:none){.bp-calendar .bp-day:not(.bp-done):not(.bp-skipped):hover:not(:disabled){background:var(--dsw-alias-bg-layer-1);border-color:var(--dsw-alias-border-l1)}}
` + workspaceCss;
    function InlineImage({ src, alt, t }) {
      const [failed, setFailed] = useState(false);
      const link = { href: src, target: '_blank', rel: 'noopener noreferrer' };
      return failed
        ? h('span', { className: 'bp-image-failed' }, t('imageFailed') + (alt ? ': ' + alt : '') + ' · ', h('a', link, t('openImage')))
        : h('a', { ...link, className: 'bp-md-image', 'aria-label': alt ? t('openImage') + ': ' + alt : t('openImage') },
          h('img', { src, alt, loading: 'lazy', decoding: 'async', referrerPolicy: 'no-referrer', onError: () => setFailed(true) }));
    }
    function imageSource(value) {
      if (!/^https:\/\//i.test(value)) return null;
      try {
        const url = new URL(value);
        return url.protocol === 'https:' && !url.username && !url.password ? url.href : null;
      } catch { return null; }
    }
    function inline(text, t) {
      const source = String(text == null ? '' : text), out = [];
      const pattern = /(`[^`\n]+`|\*\*[^*\n]+\*\*|\b__[^_\n]+__\b|~~[^~\n]+~~|!\[[^\]\n]*\]\((?:<[^<>\s]+>|(?:[^\s()<>]|\([^\s()<>]*\))+)\)|\[[^\]\n]+\]\((?:https?:|mailto:)[^\s)]+\)|\*[^*\n]+\*|\b_[^_\n]+_\b)/g;
      let last = 0, match;
      while ((match = pattern.exec(source))) {
        if (match.index > last) out.push(source.slice(last, match.index));
        const token = match[0], key = out.length;
        if (token.startsWith('`')) out.push(h('code', { key }, token.slice(1, -1)));
        else if (token.startsWith('**')) out.push(h('strong', { key }, inline(token.slice(2, -2), t)));
        else if (token.startsWith('__')) out.push(h('strong', { key }, inline(token.slice(2, -2), t)));
        else if (token.startsWith('~~')) out.push(h('del', { key }, inline(token.slice(2, -2), t)));
        else if (token.startsWith('![')) {
          const image = token.match(/^!\[([^\]]*)\]\((?:<([^>]+)>|(.+))\)$/);
          const value = image && (image[2] || image[3]);
          const src = value && imageSource(value);
          if (src) out.push(h(InlineImage, { key: key + ':' + src, src, alt: image[1], t }));
          else if (value && /^http:\/\//i.test(value)) out.push(h('a', { key, href: value, target: '_blank', rel: 'noopener noreferrer' }, image[1] || value));
          else out.push(token);
        } else if (token.startsWith('[')) {
          const link = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
          if (link) out.push(h('a', { key, href: link[2], target: '_blank', rel: 'noopener noreferrer' }, inline(link[1], t)));
          else out.push(token);
        } else out.push(h('em', { key }, inline(token.slice(1, -1), t)));
        last = pattern.lastIndex;
      }
      if (last < source.length) out.push(source.slice(last));
      return out;
    }
    function splitRow(line) {
      let value = String(line || '').trim();
      if (value.startsWith('|')) value = value.slice(1);
      if (value.endsWith('|')) value = value.slice(0, -1);
      return value.split('|').map((cell) => cell.trim());
    }
    function Markdown({ text, t }) {
      const renderInline = value => inline(value, t);
      const lines = String(text || '').replace(/\r\n?/g, '\n').split('\n');
      const nodes = [];
      let list = null, quote = null, code = null;
      const flushList = () => {
        if (!list) return;
        nodes.push(h(list.ordered ? 'ol' : 'ul', { key: nodes.length }, list.items.map((item, index) => h('li', { key: index, style: item.depth ? { marginInlineStart: item.depth * 18 } : undefined },
          item.task == null ? renderInline(item.text) : h('label', { className: 'bp-task' }, h('input', { type: 'checkbox', checked: item.task, disabled: true, readOnly: true, onChange: () => {} }), h('span', null, renderInline(item.text)))))));
        list = null;
      };
      const flushQuote = () => {
        if (!quote) return;
        nodes.push(h('blockquote', { key: nodes.length }, quote.map((line, index) => h('p', { key: index }, renderInline(line)))));
        quote = null;
      };
      const flushAll = () => { flushList(); flushQuote(); };
      for (let index = 0; index < lines.length; index++) {
        const line = lines[index];
        if (code) {
          if (/^\s*```/.test(line)) { nodes.push(h('pre', { key: nodes.length }, h('code', null, code.lines.join('\n')))); code = null; }
          else code.lines.push(line);
          continue;
        }
        const fence = line.match(/^\s*```\s*([\w+-]*)\s*$/);
        if (fence) { flushAll(); code = { lang: fence[1], lines: [] }; continue; }
        if (!line.trim()) { flushAll(); continue; }
        if (/^\s{0,3}([-*_])(?:\s*\1){2,}\s*$/.test(line)) { flushAll(); nodes.push(h('hr', { key: nodes.length })); continue; }
        const heading = line.match(/^\s{0,3}(#{1,6})\s+(.*?)\s*#*\s*$/);
        if (heading) { flushAll(); nodes.push(h('h' + heading[1].length, { key: nodes.length }, renderInline(heading[2]))); continue; }
        const quoted = line.match(/^\s{0,3}>\s?(.*)$/);
        if (quoted) { flushList(); if (!quote) quote = []; quote.push(quoted[1]); continue; }
        const bullet = line.match(/^(\s*)([-*+]|\d+[.)])\s+(.*)$/);
        if (bullet) {
          flushQuote();
          const ordered = /^\d/.test(bullet[2]);
          const depth = Math.min(4, Math.floor(bullet[1].replace(/\t/g, '  ').length / 2));
          const task = bullet[3].match(/^\[([ xX])\]\s+(.*)$/);
          if (list && list.ordered !== ordered) flushList();
          if (!list) list = { ordered, items: [] };
          list.items.push({ depth, task: task ? task[1].toLowerCase() === 'x' : null, text: task ? task[2] : bullet[3] });
          continue;
        }
        if (index + 1 < lines.length && line.includes('|') && /^\s*\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(lines[index + 1])) {
          const head = splitRow(line), separators = splitRow(lines[index + 1]);
          if (head.length > 1 && head.length === separators.length) {
            flushAll();
            const align = separators.map((cell) => cell.startsWith(':') && cell.endsWith(':') ? 'center' : cell.endsWith(':') ? 'right' : cell.startsWith(':') ? 'left' : undefined);
            const rows = [];
            let next = index + 2;
            while (next < lines.length && lines[next].trim() && lines[next].includes('|')) { rows.push(splitRow(lines[next])); next++; }
            nodes.push(h('div', { key: nodes.length, className: 'bp-table-wrap' }, h('table', null,
              h('thead', null, h('tr', null, head.map((cell, column) => h('th', { key: column, style: align[column] ? { textAlign: align[column] } : undefined }, renderInline(cell))))),
              h('tbody', null, rows.map((row, rowIndex) => h('tr', { key: rowIndex }, head.map((_, column) => h('td', { key: column, style: align[column] ? { textAlign: align[column] } : undefined }, renderInline(row[column] || '')))))))));
            index = next - 1;
            continue;
          }
        }
        flushAll();
        nodes.push(h('p', { key: nodes.length }, renderInline(line)));
      }
      if (code) nodes.push(h('pre', { key: nodes.length }, h('code', null, code.lines.join('\n'))));
      flushAll();
      return h('div', { className: 'bp-reading' }, nodes);
    }
    function planDayStatus(plan, date, today, scheduled, logged) {
      if (logged) return logged;
      if (date < plan.start_date) return 'upcoming';
      if (plan.end_date && date > plan.end_date) return 'ended';
      if (date >= today && plan.status !== 'active') return plan.status;
      if (!scheduled) return 'off';
      return date > today ? 'scheduled' : 'pending';
    }
    function trendText(period, t) {
      return period.scheduled ? `${period.done}/${period.scheduled} (${Math.round(period.done * 100 / period.scheduled)}%)` : t('noSchedule');
    }
    function storeDraft(key, data) {
      try {
        if (data === null) sessionStorage.removeItem(key);
        else sessionStorage.setItem(key, data);
        return true;
      } catch (_) { return false; }
    }
    const monthOf = day => day.slice(0, 7);
    const backfillStart = day => new Date(Date.parse(day + 'T00:00:00Z') - 365 * 86400000).toISOString().slice(0, 10);
    const shiftMonth = (value, delta) => { const [y, m] = value.split('-').map(Number); return new Date(Date.UTC(y, m - 1 + delta, 1)).toISOString().slice(0, 7); };
    return { inject: ['slots', 'locale'], apply(ctx) {
      ctx.effect(() => ctx.locale.register(NS, 'zh', zh)); ctx.effect(() => ctx.locale.register(NS, 'en', en));
      const t = ctx.locale.bind(NS);
      function useT() { useSyncExternalStore(useCallback(fn => ctx.locale.subscribe(fn), []), useCallback(() => ctx.locale.getSnapshot(), [])); return t; }
      async function api(scope, action, args, signal) {
        let response, result;
        try { response = await fetch('/api/split-plans/' + scope + '/' + action, { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'X-DSH-Plans-UI': '1' }, body: JSON.stringify(args || {}), signal }); result = await response.json(); }
        catch (err) { err.uncertain = true; throw err; }
        if (!response.ok || result.ok !== true) { const err = new Error(result.error?.message || t('failed')); err.code = result.error?.code; err.uncertain = response.status >= 500 || ['STORAGE_ERROR', 'REQUEST_FAILED'].includes(err.code); throw err; }
        return result.value;
      }
      function Button({ children, ...props }) { return h('button', { type: 'button', ...props }, children); }
      function Field({ label, children, wide }) { return h('label', { className: 'bp-field' + (wide ? ' bp-wide' : '') }, h('span', null, label), children); }
      function Icon({ size = 18 }) { return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, 'aria-hidden': true }, h('path', { d: 'M6 3h12a2 2 0 0 1 2 2v16H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm0 14h14M8 7h8m-8 4 2 2 4-4' })); }
      function Editor({ scope, item, today, busy, onSave, onCancel }) {
        const t = useT(), draftKey = 'split-plans-draft:' + scope + ':' + (item?.id || 'new');
        const placeholder = { title: '', description: '', content: '', start_date: today, end_date: '', frequency: 'daily', weekdays: [], status: 'active' };
        const initial = useRef(null);
        if (initial.current === null) {
          const base = Object.fromEntries(Object.keys(placeholder).map(key => [key, item?.[key] ?? placeholder[key]]));
          let form = base, restored = false, warning = false;
          try {
            const raw = sessionStorage.getItem(draftKey), parsed = raw ? JSON.parse(raw) : null;
            if (parsed && typeof parsed === 'object' && !Array.isArray(parsed) && typeof parsed.title === 'string' && typeof parsed.start_date === 'string') {
              form = { ...base, ...Object.fromEntries(Object.keys(placeholder).filter(key => parsed[key] !== undefined).map(key => [key, parsed[key]])) };
              restored = true;
            }
          } catch (_) { warning = true; }
          initial.current = { form, restored, warning, snapshot: JSON.stringify(form) };
        }
        const [form, setForm] = useState(initial.current.form), [restored, setRestored] = useState(initial.current.restored), [confirming, setConfirming] = useState(false), [preview, setPreview] = useState(false);
        const [draftWarning, setDraftWarning] = useState(initial.current.warning);
        const titleRef = useRef(null);
        useEffect(() => { titleRef.current?.focus(); }, []);
        useEffect(() => {
          if (form === initial.current.form) return;
          const data = JSON.stringify(form);
          const clear = data === initial.current.snapshot && !initial.current.restored;
          setDraftWarning(!storeDraft(draftKey, clear ? null : data));
          setRestored(false);
        }, [form, draftKey]);
        useEffect(() => {
          if (!draftWarning || form === initial.current.form) return;
          const warn = event => { event.preventDefault(); event.returnValue = ''; };
          window.addEventListener('beforeunload', warn);
          return () => window.removeEventListener('beforeunload', warn);
        }, [form, draftWarning]);
        const discardDraft = () => onCancel(!storeDraft(draftKey, null));
        const change = (key, value) => setForm(f => ({ ...f, [key]: value }));
        const input = (key, props = {}) => h('input', { value: form[key] || '', onChange: e => change(key, e.target.value), ...props });
        const cancel = () => { if (initial.current.restored || JSON.stringify(form) !== initial.current.snapshot) setConfirming(true); else onCancel(false); };
        return h('form', { className: 'bp-card', onSubmit: e => { e.preventDefault(); onSave({ ...form, ...(item ? { id: item.id } : {}), end_date: form.end_date || null, weekdays: form.frequency === 'weekly' ? form.weekdays : [] }, item?.version); } },
          h('h2', null, t(item ? 'edit' : 'create')), h('p', { className: 'bp-muted' }, t('freeze')),
          draftWarning && h('div', { className: 'bp-notice bp-error', role: 'alert' }, t('draftWarning')),
          restored && h('div', { className: 'bp-notice', role: 'status' }, t('draftRestored')),
          h('fieldset', { disabled: busy }, h('div', { className: 'bp-grid' },
            h(Field, { label: t('title'), wide: true }, input('title', { ref: titleRef, required: true, maxLength: 120 })),
            h(Field, { label: t('description'), wide: true }, h('textarea', { value: form.description, maxLength: 4000, onChange: e => change('description', e.target.value) })),
            h(Field, { label: t('start_date') }, input('start_date', { type: 'date', min: '2000-01-01', max: '2099-12-31', required: true })),
            h(Field, { label: t('end_date') }, input('end_date', { type: 'date', min: form.start_date, max: '2099-12-31' })),
            h(Field, { label: t('frequency') }, h('select', { value: form.frequency, onChange: e => change('frequency', e.target.value) }, ['daily', 'weekly'].map(x => h('option', { key: x, value: x }, t(x))))),
            h(Field, { label: t('status') }, h('select', { value: form.status, onChange: e => change('status', e.target.value) }, ['active', 'paused', 'completed'].map(x => h('option', { key: x, value: x }, t(x))))),
            form.frequency === 'weekly' && h('fieldset', { className: 'bp-wide' }, h('legend', null, t('weekdays')), h('div', { className: 'bp-row' }, ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'].map((day, i) => h('label', { key: day, className: 'bp-check' }, h('input', { type: 'checkbox', checked: form.weekdays.includes(i), onChange: e => change('weekdays', e.target.checked ? [...form.weekdays, i].sort() : form.weekdays.filter(x => x !== i)) }), t(day))))),
            h('div', { className: 'bp-wide' }, h('div', { className: 'bp-row bp-between' }, h('strong', null, t('content')), h(Button, { onClick: () => setPreview(x => !x) }, t(preview ? 'source' : 'preview'))), h('p', { className: 'bp-muted' }, t('markdownHelp')), preview ? h(Markdown, { text: form.content, t }) : h('textarea', { 'aria-label': t('content'), className: 'bp-document-input', value: form.content, maxLength: 50000, onChange: e => change('content', e.target.value) })),
          )),
          h('div', { className: 'bp-row', style: { marginTop: 16 } }, confirming
            ? h(React.Fragment, null, h('p', { className: 'bp-muted' }, t('discardHelp')), h(Button, { className: 'bp-danger', disabled: busy, onClick: discardDraft }, t('discard')), h(Button, { disabled: busy, onClick: () => setConfirming(false) }, t('keepEditing')))
            : h(React.Fragment, null, h('button', { type: 'submit', className: 'bp-primary', disabled: busy }, t('save')), h(Button, { disabled: busy, onClick: cancel }, t('cancel')))));
      }
      function BackupPanel({ scope, revision, disabled, onRestored }) {
        const t = useT(), [usage, setUsage] = useState(null), [usageError, setUsageError] = useState(false);
        const [refresh, setRefresh] = useState(0), [pending, setPending] = useState(null), [busy, setBusy] = useState(false);
        const [problem, setProblem] = useState(''), [notice, setNotice] = useState(''), operation = useRef(null);
        useEffect(() => {
          const controller = new AbortController(); setUsageError(false);
          api(scope, 'usage', {}, controller.signal).then(value => { if (!controller.signal.aborted) setUsage(value); },
            () => { if (!controller.signal.aborted) setUsageError(true); });
          return () => controller.abort();
        }, [scope, revision, refresh]);
        useEffect(() => () => operation.current?.abort(), []);
        const run = async (action, file) => {
          if (disabled || operation.current) return;
          const controller = new AbortController(); operation.current = controller;
          setBusy(true); setProblem(''); setNotice('');
          try {
            if (action === 'backup_export') {
              const backup = await api(scope, action, {}, controller.signal);
              if (controller.signal.aborted) return;
              const url = URL.createObjectURL(new Blob([JSON.stringify(backup)], { type: 'application/json' }));
              const link = document.createElement('a'); link.href = url;
              link.download = `dsh-plans-${scope}-${backup.exported_at.slice(0, 10)}-v1.json`;
              try { link.click(); } finally { setTimeout(() => URL.revokeObjectURL(url), 1000); }
              setNotice(t('dataDownloaded'));
            } else if (action === 'backup_preview') {
              setPending(null);
              if (file.size > 16 * 1024 * 1024 + 8192) throw new Error(t('dataLarge'));
              const backup = JSON.parse(await file.text());
              if (controller.signal.aborted) return;
              const report = await api(scope, action, { backup }, controller.signal);
              if (!controller.signal.aborted) setPending({ backup, report });
            } else if (pending?.report.can_restore) {
              await api(scope, action, { backup: pending.backup, confirmation_id: pending.report.confirmation_id }, controller.signal);
              if (controller.signal.aborted) return;
              setPending(null); setNotice(t('dataDone')); setRefresh(n => n + 1); onRestored();
            }
          } catch (error) {
            if (!controller.signal.aborted) setProblem(action === 'backup_restore' && error.uncertain ? t('dataUncertain') : error.message);
          } finally {
            if (!controller.signal.aborted) setBusy(false);
            if (operation.current === controller) operation.current = null;
          }
        };
        const measure = (key, n) => key === 'bytes' ? (n / (1024 * 1024)).toLocaleString(undefined, { maximumFractionDigits: 2 }) + ' MiB' : n.toLocaleString();
        const reportText = ({ counts, limits }) => Object.entries(counts).map(([key, count]) => `${t('data_' + key)}: ${measure(key, count)} / ${measure(key, limits[key])}`).join(' · ');
        const fraction = usage ? Math.max(...Object.entries(usage.counts).map(([key, count]) => count / usage.limits[key])) : 0;
        return h('section', { className: 'bp-card', 'aria-label': t('dataTitle') },
          h('h2', null, t('dataTitle')),
          usageError ? h('p', { role: 'status' }, t('dataUsageFailed'), ' ', h(Button, { onClick: () => setRefresh(n => n + 1) }, t('refresh'))) :
            h('p', { className: 'bp-muted' }, usage ? reportText(usage) : t('loading')),
          fraction >= .8 && h('p', { className: 'bp-notice', role: 'status' }, t(fraction >= 1 ? 'dataFull' : 'dataWarning')),
          h('details', null, h('summary', null, t('dataActions')),
            h('p', { className: 'bp-muted' }, t('dataContents')), h('p', { className: 'bp-muted' }, t('dataScope')),
            h('div', { className: 'bp-row' }, h(Button, { disabled: disabled || busy, onClick: () => void run('backup_export') }, t('dataExport')),
              h(Field, { label: t('dataSelect') }, h('input', { type: 'file', accept: '.json,application/json', disabled: disabled || busy,
                onChange: e => { const file = e.target.files?.[0]; e.target.value = ''; if (file) void run('backup_preview', file); } }))),
            busy && h('p', { role: 'status' }, t('loading')), problem && h('p', { role: 'alert' }, problem), notice && h('p', { role: 'status' }, notice),
            pending && h('div', { className: 'bp-notice' }, h('p', { role: 'status' }, `${t('dataPreview')} ${t(scope + '-plans')}: ${reportText(pending.report)}`),
              !pending.report.can_restore && h('p', null, t('dataOccupied')),
              h('div', { className: 'bp-row' }, pending.report.can_restore && h(Button, { className: 'bp-primary', disabled: disabled || busy, onClick: () => void run('backup_restore') }, t('dataConfirm')),
                h(Button, { disabled: busy, onClick: () => { setPending(null); setProblem(''); } }, t('cancel'))))));
      }
      function Page({ scope }) {
        const t = useT(), [summary, setSummary] = useState(null), [calendar, setCalendar] = useState(null), [selectedId, setSelectedId] = useState(''), [month, setMonth] = useState('');
        const [loading, setLoading] = useState(true), [busy, setBusy] = useState(false), [error, setError] = useState(''), [notice, setNotice] = useState(''), [loadFailed, setLoadFailed] = useState(false);
        const [navigationId, setNavigationId] = useState(null), [backupRevision, setBackupRevision] = useState(0);
        const [editor, setEditor] = useState(null), [checkin, setCheckin] = useState(null), [deleting, setDeleting] = useState(false), [retry, setRetry] = useState(null);
        const mounted = useRef(false), generation = useRef(0), reads = useRef(new Set()), lock = useRef(false), focusReturn = useRef(null), checkinRef = useRef(null), deleteRef = useRef(null), writeRequest = useRef(null);
        const restoreFocus = useRef(false), pageHeading = useRef(null);
        useEffect(() => { mounted.current = true; return () => { mounted.current = false; ++generation.current; for (const controller of reads.current) controller.abort(); writeRequest.current?.abort(); }; }, []);
        const load = useCallback(async targetMonth => {
          const ticket = ++generation.current, controller = new AbortController(); reads.current.add(controller); setLoading(true); setLoadFailed(false);
          try {
            const next = await api(scope, 'summary', {}, controller.signal);
            const value = targetMonth || monthOf(next.today), [year, m] = value.split('-').map(Number);
            const cal = await api(scope, 'calendar', { year, month: m }, controller.signal);
            if (mounted.current && ticket === generation.current) { setSummary(next); setCalendar(cal); setMonth(value); setSelectedId(id => next.plans.some(p => p.id === id) ? id : next.plans[0]?.id || ''); return { next, cal, value }; }
          } catch (err) { if (mounted.current && ticket === generation.current) { setLoadFailed(true); setError(t('failed') + ' ' + err.message); } }
          finally { reads.current.delete(controller); if (mounted.current && ticket === generation.current) setLoading(false); }
          return null;
        }, [scope]);
        useEffect(() => { load(); }, [load]);
        const closeForms = () => { restoreFocus.current = true; setEditor(null); setCheckin(null); setDeleting(false); };
        const newRequestId = () => globalThis.crypto?.randomUUID?.() || 'ui-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12);
        const mutate = async (action, args, requestId) => {
          if (lock.current) return; lock.current = true; setBusy(true); setError(''); setNotice(''); setRetry(null);
          ++generation.current; for (const controller of reads.current) controller.abort();
          let payload, controller;
          try {
            payload = { ...args, request_id: requestId || newRequestId() }; controller = new AbortController(); writeRequest.current = controller;
            await api(scope, action, payload, controller.signal);
            if (mounted.current) {
              if (action === 'save' && !storeDraft('split-plans-draft:' + scope + ':' + (args.item?.id || 'new'), null)) setError(t('draftCleanup'));
              closeForms(); setNotice(t('saved')); setBackupRevision(n => n + 1); await load(month);
            }
          } catch (err) {
            if (!mounted.current) return;
            if (err.code === 'VERSION_CONFLICT') {
              const data = await load(month);
              if (!mounted.current) return;
              if (action === 'save' && data) {
                const latest = data.next.plans.find(p => p.id === args.item?.id);
                if (latest) setEditor(current => current?.item ? { item: latest } : current);
                else { setEditor(null); setError(t('noPlan')); }
              }
               if (checkin && data) {
                 const latest = data.next.plans.find(p => p.id === args.id);
                 const day = data.cal.days[checkin.date];
                 const writable = latest && day?.scheduled.includes(latest.id) && checkin.date <= data.next.today && checkin.date >= backfillStart(data.next.today) && (checkin.date !== data.next.today || latest.status === 'active');
                 const saved = data.cal.checkins.find(c => c.plan_id === args.id && c.date === checkin.date);
                 if (writable) setCheckin({ ...checkin, status: saved?.status, existing: !!saved });
                 else closeForms();
               } else if (!checkin) setDeleting(false);
               if (data) setError(t('conflict'));
             } else if (err.code === 'DAY_CHANGED') {
               closeForms(); setError(err.message); await load();
            } else if (payload) {
              setError(err.message);
              if (err.uncertain) setRetry({ action, args: payload, requestId: payload.request_id });
            } else setError(t('failed') + ' ' + (err?.message || ''));
          } finally { writeRequest.current = null; lock.current = false; if (mounted.current) { setBusy(false); setLoading(false); } }
        };
        const plan = summary?.plans.find(x => x.id === selectedId), stats = summary?.stats?.[selectedId] || {}, editing = !!editor || !!checkin || deleting, disabled = busy || !!retry || editing;
        useEffect(() => {
          if (restoreFocus.current && !disabled && !loading) {
            restoreFocus.current = false;
            const trigger = focusReturn.current;
            (trigger?.isConnected && !trigger.disabled ? trigger : pageHeading.current)?.focus();
          }
        }, [disabled, loading]);
        useEffect(() => {
          if (typeof workspaceNavigation === 'undefined') return;
          const panel = scope + '-plans';
          const receive = () => {
            const target = workspaceNavigation.take(panel);
            if (typeof target?.id === 'string' && target.id.length && target.id.length <= 128) setNavigationId({ id: target.id, refreshed: false });
          };
          const unsubscribe = workspaceNavigation.subscribe(panel, receive);
          receive();
          return unsubscribe;
        }, [scope]);
        useEffect(() => {
          if (!navigationId || !summary || loading || disabled || loadFailed) return;
          if (summary.plans.some(p => p.id === navigationId.id)) {
            setNavigationId(null); setSelectedId(navigationId.id); setError('');
          } else if (!navigationId.refreshed) {
            setNavigationId({ ...navigationId, refreshed: true }); void load(month);
          } else { setNavigationId(null); setError(t('navMissing')); }
        }, [navigationId, summary, loading, disabled, loadFailed, load, month]);
        const pickDay = (date, trigger, editable, source = calendar, todayOnly = false) => {
          if (!plan || !source) return;
          const existing = source.checkins.find(c => c.plan_id === plan.id && c.date === date);
          if (!editable && !existing) return;
          focusReturn.current = trigger;
          setError(''); setNotice('');
          setCheckin({ date, note: existing?.note || '', existing: !!existing, status: existing?.status, readOnly: !editable, todayOnly });
        };
        useEffect(() => { if (checkin) checkinRef.current?.focus(); }, [checkin?.date]);
        useEffect(() => { if (deleting) deleteRef.current?.focus(); }, [deleting]);
        const trend = summary?.trends?.[selectedId];
        const todayLogged = plan && summary.today_checkins[plan.id];
        const todayEditable = plan?.status === 'active' && summary.today_scheduled.includes(plan.id);
        const todayState = plan && planDayStatus(plan, summary.today, summary.today, summary.today_scheduled.includes(plan.id), todayLogged);
        const openToday = async e => {
          const trigger = e.currentTarget;
          const data = await load();
          if (!data || !mounted.current || monthOf(data.next.today) !== data.value) return;
          const latest = data.next.plans.find(p => p.id === plan.id);
          if (latest) pickDay(data.next.today, trigger, latest.status === 'active' && data.next.today_scheduled.includes(plan.id), data.cal, true);
        };
        const saveCheckin = status => mutate('checkin', { id: plan.id, version: plan.version, date: checkin.date, status, note: checkin.note, ...(checkin.todayOnly ? { today_only: true } : {}) });
        const writeFeedback = h(React.Fragment, null,
          error && h('div', { className: 'bp-notice bp-error', role: 'alert' }, error),
          busy && h('p', { role: 'status' }, t('busy')),
          retry && h('div', { className: 'bp-notice' }, h('p', null, t('uncertain')), h('div', { className: 'bp-row' }, h(Button, { disabled: busy, onClick: () => mutate(retry.action, retry.args, retry.requestId) }, t('retry')), h(Button, { disabled: busy, onClick: () => { setRetry(null); closeForms(); setError(''); load(month); } }, t('abandon')))));
        const localFeedback = checkin && plan && !loadFailed;
        const checkinPanel = checkin && plan && h('section', { className: 'bp-notice bp-checkin-detail', onKeyDown: e => { if (e.key === 'Escape' && !busy && !retry) closeForms(); } },
          h('h3', { ref: checkinRef, tabIndex: -1 }, t('date') + ': ' + checkin.date + ' · ' + t(checkin.status || 'pending')),
          localFeedback && writeFeedback,
          checkin.readOnly
            ? h(React.Fragment, null, h('p', { className: 'bp-muted' }, t('readOnlyCheckin')),
              h(Field, { label: t('note') }, h('textarea', { value: checkin.note, readOnly: true })), h(Button, { onClick: closeForms }, t('closeCheckin')))
            : h('form', { onSubmit: e => { e.preventDefault(); if (!busy && !retry && !loading) saveCheckin('done'); } },
              h('fieldset', { disabled: busy || !!retry || loading },
                h(Field, { label: t('note') }, h('textarea', { value: checkin.note, maxLength: 1000, onChange: e => setCheckin(c => ({ ...c, note: e.target.value })) })),
                h('div', { className: 'bp-row' }, h('button', { type: 'submit', className: 'bp-primary' }, t('markDone')),
                  h(Button, { onClick: () => saveCheckin('skipped') }, t('markSkip')),
                  checkin.existing && h(Button, { className: 'bp-danger', onClick: () => mutate('undo_checkin', { id: plan.id, version: plan.version, date: checkin.date }) }, t('undo')),
                  h(Button, { onClick: closeForms }, t('cancel'))))));
        const earliest = summary ? backfillStart(summary.today) : '';
        return h('section', { className: 'bp-page dwp-page', 'aria-label': t(scope + '-plans') }, h('style', null, css), h('div', { className: 'bp-wrap dwp-content', 'aria-busy': loading },
          h('header', { className: 'dwp-heading' },
             h('div', { className: 'dwp-identity' }, h('span', { className: 'dwp-mark' }, h(Icon, { size: 22 })), h('div', { className: 'dwp-copy' }, h('h1', { ref: pageHeading, tabIndex: -1 }, t(scope + '-plans')))),
            h('div', { className: 'dwp-actions' }, h(Button, { disabled: busy || loading || !!retry, onClick: () => { setError(''); setBackupRevision(n => n + 1); void load(month); } }, t('refresh')), h(Button, { className: 'bp-primary', disabled: disabled || loading || loadFailed, onClick: e => { focusReturn.current = e.currentTarget; setEditor({ item: null }); } }, t('create')))),
           !localFeedback && writeFeedback, notice && h('div', { className: 'bp-notice', role: 'status' }, notice),
          summary && h('p', { className: 'dwp-caption' }, t('today') + ': ' + summary.today + ' · ' + t('zone') + ': ' + summary.timezone),
           loading && h('p', { role: 'status' }, t('loading')),
          navigationId && disabled && h('p', { className: 'bp-notice', role: 'status' }, t('navQueued')),
          h(BackupPanel, { scope, revision: backupRevision, disabled, onRestored: () => load(month) }),
          editor && h(Editor, { key: editor.item?.id || 'new', scope, item: editor.item, today: summary.today, busy: busy || !!retry, onCancel: failed => { closeForms(); if (failed) setError(t('draftCleanup')); }, onSave: (item, version) => mutate('save', { item, ...(version ? { version } : {}) }) }),
          !loadFailed && summary && h(React.Fragment, null,
            summary.plans.length === 0 ? h('p', { className: 'bp-card' }, t('empty')) : h(Field, { label: t('select') }, h('select', { value: selectedId, disabled: disabled || loading, onChange: e => { setSelectedId(e.target.value); setError(''); setNotice(''); } }, summary.plans.map(p => h('option', { key: p.id, value: p.id }, p.title + ' · ' + t(p.status))))),
            plan && h(React.Fragment, null,
               h('article', { className: 'bp-card' }, h('div', { className: 'bp-row bp-between bp-plan-head' }, h('h2', null, plan.title), h('div', { className: 'bp-row' }, h(Button, { disabled: disabled || loading, onClick: e => { focusReturn.current = e.currentTarget; setEditor({ item: plan }); } }, t('edit')), h(Button, { className: 'bp-danger', disabled: disabled || loading, onClick: e => { focusReturn.current = e.currentTarget; setDeleting(true); } }, t('remove')))),
                 h('p', { className: 'bp-muted' }, t(plan.status) + ' · ' + plan.start_date + ' → ' + (plan.end_date || '∞') + ' · ' + t(plan.frequency) + (plan.frequency === 'weekly' ? ' (' + plan.weekdays.map(i => t(['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'][i])).join(', ') + ')' : '')),
                 h('div', { className: 'bp-row bp-between bp-checkin-strip' }, h('strong', null, t('todayAction') + ' · ' + t(todayState)),
                   (todayEditable || todayLogged) && h(Button, { className: todayLogged ? undefined : 'bp-primary', disabled: disabled || loading, onClick: openToday }, t(todayLogged ? 'todayRecord' : 'todayAction'))),
                 checkinPanel, plan.description && h('p', { className: 'bp-reading' }, plan.description), plan.content ? h(Markdown, { text: plan.content, t }) : h('p', { className: 'bp-muted' }, t('noContent')),
                deleting && h('div', { ref: deleteRef, tabIndex: -1, className: 'bp-notice', role: 'group', 'aria-label': t('confirmDelete'), onKeyDown: e => { if (e.key === 'Escape' && !busy && !retry) closeForms(); } }, h('p', null, t('deleteHelp')), h('strong', null, plan.title), h('div', { className: 'bp-row' }, h(Button, { className: 'bp-danger', disabled: busy || !!retry, onClick: () => mutate('delete', { id: plan.id, version: plan.version }) }, t('confirmDelete')), h(Button, { disabled: busy || !!retry, onClick: closeForms }, t('cancel'))))),
              h('div', { className: 'bp-stats' }, ['scheduled_count', 'done_count', 'skipped_count', 'completion_rate', 'current_streak', 'longest_streak'].map(key => h('div', { className: 'bp-stat', key }, h('strong', null, (stats[key] ?? 0) + (key === 'completion_rate' ? '%' : '')), h('span', { className: 'bp-muted' }, t(key))))), h('p', { className: 'bp-muted' }, t('statsHelp')),
              trend && h('div', { className: 'bp-row' }, h('strong', null, t('trend')),
                h('span', null, `${t('recent')}: ${trendText(trend.recent, t)}`),
                h('span', { className: 'bp-muted' }, `${t('previousWeek')}: ${trendText(trend.previous, t)}`)),
              h('section', { className: 'bp-card' }, h('div', { className: 'bp-row bp-between' }, h('h2', null, t('month')), h('div', { className: 'bp-row' }, h(Button, { disabled: disabled || month <= '2000-01', 'aria-label': t('previous'), onClick: () => load(shiftMonth(month, -1)) }, '‹'), h('strong', null, month), h(Button, { disabled: disabled || month >= '2099-12', 'aria-label': t('next'), onClick: () => load(shiftMonth(month, 1)) }, '›'))), h('p', { className: 'bp-muted' }, t('checkinHelp')),
                h('div', { className: 'bp-calendar' }, ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'].map(x => h('span', { className: 'bp-muted', key: x, style: { textAlign: 'center' } }, t(x))),
                  Array.from({ length: (new Date(month + '-01T00:00:00Z').getUTCDay() + 6) % 7 }, (_, i) => h('span', { key: 'blank' + i })),
                   Object.entries(calendar.days).map(([date, day]) => { const state = day.checkins[plan.id], scheduled = day.scheduled.includes(plan.id), label = t(planDayStatus(plan, date, summary.today, scheduled, state)), allowed = scheduled && date <= summary.today && date >= earliest && (date !== summary.today || plan.status === 'active'); return h(Button, { key: date, className: 'bp-day' + (state ? ' bp-' + state : '') + (checkin?.date === date ? ' bp-picked' : ''), disabled: disabled || loading || (!allowed && !state), 'aria-label': date + ' ' + label, title: date + ' ' + label, onClick: e => pickDay(date, e.currentTarget, allowed) }, h('span', null, Number(date.slice(-2))), h('small', null, label)); }))),
            )),
        ));
      }
      if (typeof deskViews !== 'undefined') {
        ctx.effect(() => {
          deskViews.plans = ({ scope }) => h(Page, { scope, key: scope });
          return () => { delete deskViews.plans; };
        });
      } else {
        for (const [scope, order] of [['work', 45], ['personal', 46]]) {
          const id = scope + '-plans';
          ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: id, locale: NS }, () => h(Page, { scope, key: scope })));
          ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({ name: 'sidebar.panellist', id, order, locale: NS, label: () => t(id) }, props => h(Icon, props)));
        }
      }
    } };
}

function create_notes(require) {
    const React = require('react'), { useState, useEffect, useRef, useCallback, useSyncExternalStore } = React;
    const h = React.createElement, NS = 'split-notes';
    const CARD_TAG = 'resume-card'; // Stable tag shared with the notes Agent tools.
    const isCard = note => !!note?.tags?.includes(CARD_TAG);
    const cardSections = ['cardProgress','cardNext','cardWaiting','cardLinks'];
    const cardTemplate = t => cardSections.map(key => '## '+t(key)+'\n\n').join('\n');
    const draftTitle = draft => draft.card ? (draft.id?'editCard':'createCard') : (draft.id?'edit':'create');
    const zh = {
      dataTitle: "分区容量与数据备份",
      dataActions: "备份与恢复",
      dataExport: "导出本分区 JSON",
      dataSelect: "选择备份并预览",
      dataConfirm: "确认恢复到当前空分区",
      dataDone: "已恢复备份。",
      dataDownloaded: "已生成备份文件。",
      dataUsageFailed: "无法读取用量。",
      dataLarge: "文件超过备份大小上限。",
      dataWarning: "容量达到八成，建议先保留备份。",
      dataFull: "有用量已达上限。回执满时，所有新写入都会被拒绝。",
      dataScope: "只可恢复到同模块、同分区的空存储，不覆盖、不合并。恢复已满的备份不会解除容量限制。",
      dataPreview: "校验通过，拟恢复到",
      dataOccupied: "当前分区不为空，禁止覆盖。",
      dataUncertain: "结果未确认，可重试原确认或刷新核对。不会覆盖已有资料。",
      dataContents: "含当前笔记、完整历史及回执（可能保留已删除内容）。不含浏览器草稿，请私密保管。",
      data_notes: "现有笔记",
      data_snapshots: "历史版本",
      data_plans: "现有计划",
      data_checkins: "打卡",
      data_receipts: "防重复写入回执",
      data_bytes: "存储用量",
      fromNote: "创建待办", navQueued: "有待处理的跳转，请先完成或关闭当前编辑。", navMissing: "未在本分区找到目标。",
      'personal-notes': '个人笔记', 'work-notes': '工作笔记',
      cards: '续航卡', cardsBadge: '续航卡', allNotes: '全部笔记', createCard: '新建续航卡', editCard: '编辑续航卡', saveCard: '保存续航卡',
      cardSaved: '续航卡已保存。', cardCount: '张续航卡', cardEmpty: '没有符合当前筛选的续航卡。可以调整筛选，或新建一张。',
      'personal-card': '个人续航卡', 'work-card': '工作续航卡', cardTitle: '项目名称', cardTagLimit: '续航卡标记已保留；还可添加 19 个标签，每个最多 40 字。',
      cardProgress: '做到哪了', cardNext: '回来先做什么', cardWaiting: '卡点 / 在等什么', cardLinks: '相关文件、链接或别重做的事',
      cardHelp: '给下次的自己留个断点。写下具体的下一步；不知道的可以留空。', hiddenByFilters: '这条记录不在当前筛选结果中。',
      create: '新建笔记', edit: '编辑', save: '保存笔记', cancel: '取消', close: '关闭', refresh: '刷新', title: '标题', content: '正文（Markdown）', tags: '标签（用逗号分隔）', pinned: '置顶', archived: '已归档', active: '未归档', all: '全部', filter: '笔记范围', catalog: '笔记类型', search: '全文搜索', applyFilters: '应用筛选', tag: '按标签筛选', searchHelp: '搜索标题、完整正文与标签；标签筛选为精确匹配。', empty: '没有符合条件的笔记。可以调整筛选，或新建一篇。', select: '选择一篇笔记阅读，或点击“新建笔记”。', loading: '加载中…', failed: '请求失败，请重试。', noContent: '暂无正文。', preview: '预览', source: '编辑正文', markdownHelp: '支持标题、列表、任务清单、引用、链接、表格、粗体/斜体、行内代码和代码块；不执行 HTML，不加载外部图片。',
      history: '历史版本', revision: '版本', current: '当前', restore: '恢复此版本', restoreHelp: '将此历史内容保存为新的当前版本，保留已有历史。', remove: '删除笔记', deleteHelp: '删除这篇笔记及其可浏览的历史版本，无法撤销。用于防止重复写入的内部幂等收据仍可能保留先前内容；这不是安全擦除。', confirm: '确认操作', saved: '操作已保存。', busy: '正在保存…', discard: '放弃修改', discardHelp: '有未保存的草稿，确定放弃？', keep: '继续编辑', draft: '已恢复本标签页的未保存草稿。', uncertain: '请求结果尚未确认。请重试同一请求，不会重复写入；或先刷新检查结果。', retry: '重试同一请求', abandon: '刷新核对（保留待确认请求）', conflict: '版本已变化，未覆盖新内容。你的草稿已保留；请先复制需要的内容，然后放弃草稿并重新打开最新笔记。', changed: '数据已更新，请刷新后重试。', count: '篇笔记', updated: '更新于', back: '关闭历史', tagLimit: '最多 20 个标签，每个最多 40 字。', pending: '有待确认的写入，请先处理重试。', storage: '浏览器草稿存储不可用；离开页面可能丢失未保存内容。'
    };
    const en = {
      dataTitle: "Space usage and backups",
      dataActions: "Backup and restore",
      dataExport: "Export this space as JSON",
      dataSelect: "Choose a backup to preview",
      dataConfirm: "Confirm restore into this empty space",
      dataDone: "Backup restored.",
      dataDownloaded: "Backup file created.",
      dataUsageFailed: "Could not read usage.",
      dataLarge: "File exceeds backup size limit.",
      dataWarning: "At least 80% of one limit is used. Keep a backup.",
      dataFull: "A limit was reached. A full receipt log blocks new writes.",
      dataScope: "Restore only into an empty space of the same type and module. No overwrite or merge. Restoring a full backup does not free capacity.",
      dataPreview: "Validated. Restore into",
      dataOccupied: "This space is not empty and cannot be overwritten.",
      dataUncertain: "Result unconfirmed. Retry this confirmation or refresh to check; no existing data will be overwritten.",
      dataContents: "Includes current notes, complete revisions and receipts (which can retain deleted content). Excludes browser drafts. Store privately.",
      data_notes: "Notes",
      data_snapshots: "Revisions",
      data_plans: "Plans",
      data_checkins: "Check-ins",
      data_receipts: "Write receipts",
      data_bytes: "Storage",
      fromNote: "Create task", navQueued: "Navigation is queued. Finish or close the current editor first.", navMissing: "Target not found in this space.",
      'personal-notes': 'Personal notes', 'work-notes': 'Work notes',
      cards: 'Resume cards', cardsBadge: 'Resume card', allNotes: 'All notes', createCard: 'Create resume card', editCard: 'Edit resume card', saveCard: 'Save resume card',
      cardSaved: 'Resume card saved.', cardCount: 'resume cards', cardEmpty: 'No matching resume cards. Change the filters or create a card.',
      'personal-card': 'Personal resume card', 'work-card': 'Work resume card', cardTitle: 'Project name', cardTagLimit: 'The resume card tag is reserved. You can add up to 19 other tags, 40 characters each.',
      cardProgress: 'Progress', cardNext: 'Next action', cardWaiting: 'Blockers or waiting', cardLinks: 'Files, links or work not to redo',
      cardHelp: 'Leave yourself a checkpoint. Name a concrete next step; leave unknown details blank.', hiddenByFilters: 'This item is outside the current filters.',
      create: 'Create note', edit: 'Edit', save: 'Save note', cancel: 'Cancel', close: 'Close', refresh: 'Refresh', title: 'Title', content: 'Body (Markdown)', tags: 'Tags (comma-separated)', pinned: 'Pinned', archived: 'Archived', active: 'Unarchived', all: 'All', filter: 'Note scope', catalog: 'Note types', search: 'Full-text search', applyFilters: 'Apply filters', tag: 'Filter by tag', searchHelp: 'Search titles, full bodies and tags. Tag filters match exactly.', empty: 'No matching notes. Change the filters or create a note.', select: 'Select a note to read, or create a new one.', loading: 'Loading…', failed: 'Request failed. Please retry.', noContent: 'No content yet.', preview: 'Preview', source: 'Edit source', markdownHelp: 'Headings, lists, task items, quotes, links, tables, bold and italic, inline code and code blocks. HTML is never executed and remote images are not loaded.',
      history: 'Revision history', revision: 'Revision', current: 'Current', restore: 'Restore this revision', restoreHelp: 'Save this historical content as a new current revision. Existing history is retained.', remove: 'Delete note', deleteHelp: 'Delete this note and its browsable revision history? This cannot be undone. Internal idempotency receipts may retain prior content to prevent duplicate writes; this is not secure erasure.', confirm: 'Confirm operation', saved: 'Changes saved.', busy: 'Saving…', discard: 'Discard changes', discardHelp: 'Discard your unsaved draft?', keep: 'Keep editing', draft: 'Restored an unsaved draft from this tab.', uncertain: 'The write outcome is not confirmed. Retry the same request safely, or refresh to inspect the result.', retry: 'Retry same request', abandon: 'Refresh (keep pending request)', conflict: 'The revision changed. Newer content was not overwritten and your draft is retained. Copy any needed text, then discard the draft and reopen the latest note.', changed: 'The data changed. Refresh and retry.', count: 'notes', updated: 'Updated', back: 'Close history', tagLimit: 'Up to 20 tags, 40 characters each.', pending: 'Resolve the unconfirmed write first.', storage: 'Browser draft storage is unavailable. Leaving may lose unsaved changes.'
    };
    const css = `
/* Personal workspace — notes scope */
.sn-page{height:100%;min-width:0;overflow:auto;box-sizing:border-box;padding:calc(var(--dsh-frame-top-clearance,0px) + 22px) clamp(18px,3.2vw,44px) 52px;color:var(--dsw-alias-label-primary);background:radial-gradient(1100px 380px at 112% -160px,color-mix(in srgb,var(--dsw-alias-state-business-primary) 8%,transparent),transparent 70%),var(--dsw-alias-bg-base);font:inherit;font-size:14px;line-height:1.55}
.sn-page *{box-sizing:border-box}
.sn-wrap{max-width:1180px;margin:0 auto}
.sn-page h1{font-size:clamp(26px,2.4vw,32px);line-height:1.18;font-weight:600;letter-spacing:-.02em;margin:0 0 10px}
.sn-page h2{font-size:20px;line-height:1.3;font-weight:600;letter-spacing:-.01em;margin:0;overflow-wrap:anywhere}
.sn-page h3{font-size:15.5px;line-height:1.35;font-weight:600;margin:0}
.sn-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.sn-between{justify-content:space-between}
.sn-muted{font-size:13px;line-height:1.65;color:var(--dsw-alias-label-secondary);margin:0}
.sn-card{border:1px solid var(--dsw-alias-border-l2);border-radius:16px;padding:20px;min-width:0;background:var(--dsw-alias-bg-layer-1);box-shadow:0 1px 2px rgb(16 24 40 / 5%),0 10px 24px -16px rgb(16 24 40 / 22%)}
.sn-catalog{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px 14px;margin:0 0 12px}
.sn-catalog .sn-count{margin:0}
.sn-page .sn-card-mark{background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 12%,var(--dsw-alias-bg-layer-1));border-color:var(--dsw-alias-state-business-primary);font-weight:600}
.sn-card-context{display:flex;align-items:baseline;gap:8px 12px;flex-wrap:wrap}
.sn-page button,.sn-page input,.sn-page textarea,.sn-page select{font:inherit;color:inherit}
.sn-page button{display:inline-flex;align-items:center;justify-content:center;gap:6px;border:1px solid var(--dsw-alias-border-l2);border-radius:10px;background:var(--dsw-alias-bg-layer-1);padding:6px 13px;min-height:34px;cursor:pointer;transition:background .16s,border-color .16s,box-shadow .16s,color .16s,transform .08s}
.sn-page button:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover);border-color:var(--dsw-alias-border-l3)}
.sn-page button:active:not(:disabled){transform:translateY(1px)}
.sn-page button:disabled{opacity:.45;cursor:not-allowed}
.sn-page button:focus-visible,.sn-page input:focus-visible,.sn-page textarea:focus-visible,.sn-page select:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px}
.sn-page .sn-primary{background:var(--dsw-alias-brand-primary);border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-label-primary-foreground);font-weight:600;box-shadow:0 10px 22px -16px color-mix(in srgb,var(--dsw-alias-brand-primary) 65%,transparent)}
.sn-page .sn-primary:hover:not(:disabled){background:var(--dsw-alias-button-primary-hover);border-color:var(--dsw-alias-button-primary-hover);color:var(--dsw-alias-label-primary-foreground)}
.sn-page .sn-danger{color:var(--dsw-alias-state-error-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 32%,var(--dsw-alias-border-l2));background:var(--dsw-alias-bg-layer-1)}
.sn-page .sn-danger:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover-danger);border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 52%,var(--dsw-alias-border-l2))}
.sn-error{color:var(--dsw-alias-state-error-primary)}
.sn-page input:not([type=checkbox]),.sn-page select,.sn-page textarea{border:1px solid var(--dsw-alias-border-l2);border-radius:10px;padding:9px 12px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);width:100%;min-width:0;min-height:38px;transition:border-color .16s,box-shadow .16s,background .16s}
.sn-page input:not([type=checkbox]):hover,.sn-page select:hover,.sn-page textarea:hover{border-color:var(--dsw-alias-border-l3)}
.sn-page input:not([type=checkbox]):focus,.sn-page select:focus,.sn-page textarea:focus{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:1px;border-color:var(--dsw-alias-state-business-primary);box-shadow:0 0 0 4px color-mix(in srgb,var(--dsw-alias-state-business-primary) 14%,transparent)}
.sn-page input::placeholder,.sn-page textarea::placeholder{color:var(--dsw-alias-label-secondary);opacity:.75}
.sn-page textarea{resize:vertical;min-height:320px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:13px;line-height:1.7}
.sn-page input[type=checkbox]{width:16px;height:16px;accent-color:var(--dsw-alias-state-business-primary);margin:0}
.sn-field{display:grid;gap:7px;min-width:0;font-size:13px}
.sn-field>span{color:var(--dsw-alias-label-secondary);font-size:12px;font-weight:500;letter-spacing:.02em}
.sn-filters{display:grid;grid-template-columns:minmax(140px,2fr) minmax(110px,1fr) minmax(110px,1fr) auto;gap:12px;align-items:end;padding:16px;border:1px solid var(--dsw-alias-border-l2);border-radius:12px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 4%,transparent)}
.sn-filters>button[type=submit]{min-height:38px}
.sn-notice{position:relative;padding:12px 14px 12px 16px;border:1px solid color-mix(in srgb,var(--dsw-alias-state-business-primary) 18%,var(--dsw-alias-border-l1));border-radius:12px;margin:12px 0;line-height:1.65;overflow-wrap:anywhere;background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 6%,transparent)}
.sn-notice::before{content:'';position:absolute;left:0;top:10px;bottom:10px;width:3px;border-radius:99px;background:var(--dsw-alias-state-business-primary)}
.sn-notice.sn-error{border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 26%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 7%,transparent)}
.sn-notice.sn-error::before{background:var(--dsw-alias-state-error-primary)}
.sn-notice h3{margin:0 0 4px}
.sn-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:10px;min-width:0}
.sn-list>.sn-muted{grid-column:1/-1;padding:30px 14px;text-align:center;border:1px dashed var(--dsw-alias-border-l2);border-radius:14px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 2%,transparent)}
.sn-page .sn-note{width:100%;display:grid;align-content:start;justify-items:stretch;gap:5px;text-align:start;padding:13px 15px;border-radius:12px;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);box-shadow:0 1px 1px rgb(16 24 40 / 3%);transition:background .16s,border-color .16s,box-shadow .16s}
.sn-page .sn-note:not([aria-pressed=true]):hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover);border-color:var(--dsw-alias-border-l2)}
.sn-list .sn-note:focus-visible{outline-offset:-2px}
.sn-page .sn-note[aria-pressed=true]{border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 46%,var(--dsw-alias-border-l2));background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 7%,var(--dsw-alias-bg-layer-1));box-shadow:inset 3px 0 0 var(--dsw-alias-state-business-primary)}
.sn-note strong{font-size:14px;line-height:1.45;font-weight:600;overflow-wrap:anywhere}
.sn-excerpt{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere;font-size:12.5px}
.sn-note small{font-size:11.5px;color:var(--dsw-alias-label-secondary)}
.sn-tags{display:flex;gap:6px;flex-wrap:wrap;margin:12px 0 4px}
.sn-tag{font-size:11.5px;line-height:1.5;padding:3px 9px;border-radius:999px;overflow-wrap:anywhere;color:var(--dsw-alias-label-primary);border:1px solid color-mix(in srgb,var(--dsw-alias-state-business-primary) 22%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 9%,transparent)}
.sn-reading{line-height:1.82;overflow-wrap:anywhere;font-size:14.5px;color:var(--dsw-alias-label-primary)}
.sn-reading h1{font-size:24px;margin:26px 0 10px}
.sn-reading h2{font-size:20px;margin:24px 0 10px}
.sn-reading h3{font-size:17px;margin:22px 0 8px}
.sn-reading h4,.sn-reading h5,.sn-reading h6{font-size:15px;margin:20px 0 8px}
.sn-reading p{margin:12px 0}
.sn-reading ul,.sn-reading ol{margin:12px 0;padding-left:1.5em}
.sn-reading li{margin:4px 0}
.sn-reading pre{overflow:auto;border:1px solid var(--dsw-alias-border-l1);border-radius:12px;padding:14px 16px;white-space:pre;background:color-mix(in srgb,var(--dsw-alias-label-primary) 4%,transparent);font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12.5px;line-height:1.7}
.sn-reading code{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:.92em;padding:1px 5px;border-radius:5px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent)}
.sn-reading pre code{padding:0;background:none;font-size:inherit}
.sn-reading strong{font-weight:600}
.sn-reading em{font-style:italic}
.sn-reading del{text-decoration:line-through;opacity:.72}
.sn-reading a{color:var(--dsw-alias-state-business-primary);text-decoration:underline;text-underline-offset:2px;overflow-wrap:anywhere}
.sn-reading a:hover{text-decoration-thickness:2px}
.sn-reading a:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px;border-radius:3px}
.sn-reading blockquote{margin:14px 0;padding:8px 16px;border-left:3px solid color-mix(in srgb,var(--dsw-alias-state-business-primary) 45%,transparent);border-radius:0 10px 10px 0;background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 5%,transparent);color:var(--dsw-alias-label-secondary)}
.sn-reading blockquote p{margin:4px 0}
.sn-reading hr{border:0;border-top:1px solid var(--dsw-alias-border-l2);margin:22px 0}
.sn-reading .sn-task{display:flex;align-items:flex-start;gap:8px}
.sn-reading .sn-task input{width:15px;height:15px;margin:4px 0 0;flex:none;accent-color:var(--dsw-alias-state-business-primary);opacity:1}
.sn-reading .sn-task span{min-width:0}
.sn-reading .sn-table-wrap{margin:14px 0;overflow:auto;border:1px solid var(--dsw-alias-border-l1);border-radius:12px}
.sn-reading table{width:100%;border-collapse:separate;border-spacing:0;font-size:13px;line-height:1.6}
.sn-reading th,.sn-reading td{padding:8px 12px;border-bottom:1px solid var(--dsw-alias-border-l1);text-align:left;vertical-align:top;min-width:90px;overflow-wrap:anywhere}
.sn-reading th{background:color-mix(in srgb,var(--dsw-alias-label-primary) 3%,transparent);font-weight:600;white-space:nowrap}
.sn-reading tbody tr:last-child td{border-bottom:0}
.sn-reading .sn-md-image{display:inline-flex;align-items:center;gap:4px}
.sn-reading .sn-md-image::before{content:'▧';opacity:.55;font-size:.9em}
.sn-reading>:first-child{margin-top:0}
.sn-reading>:last-child{margin-bottom:0}
.sn-editor{display:block;min-width:0}
.sn-editor fieldset{border:0;padding:0;margin:0;display:grid;gap:16px;min-width:0}
.sn-editor fieldset[disabled]{opacity:.85}
.sn-editor h2{padding-bottom:2px}
.sn-check{display:inline-flex;align-items:center;gap:7px;font-size:13px;min-height:32px;cursor:pointer}
.sn-history{border-top:1px solid var(--dsw-alias-border-l1);margin-top:22px;padding-top:20px}
.sn-history h3{margin-bottom:10px}
.sn-history details{margin:10px 0;border:1px solid var(--dsw-alias-border-l1);border-radius:12px;padding:12px 14px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 2%,transparent)}
.sn-history summary{cursor:pointer;overflow-wrap:anywhere;font-size:13px;font-weight:500}
.sn-history summary:hover{color:var(--dsw-alias-state-business-primary)}
.sn-page details[open] summary{margin-bottom:8px}
.sn-spacer{margin-top:16px}
.sn-page [role=status]{color:var(--dsw-alias-label-secondary);font-size:13px}
@media(max-width:860px){.sn-filters{grid-template-columns:1fr 1fr}.sn-filters>:first-child{grid-column:1/-1}}
@media(max-width:560px){.sn-page{padding-inline:16px}.sn-card{padding:16px}.sn-page input:not([type=checkbox]),.sn-page select,.sn-page textarea{font-size:16px}.sn-filters{grid-template-columns:1fr}}

/* Card header alignment */
.sn-page .sn-card>.sn-row{margin-bottom:10px}
.sn-page .sn-card>.sn-row+.sn-muted{margin-top:0}

@media (pointer:coarse){.sn-page input:not([type=checkbox]),.sn-page select,.sn-page textarea{font-size:16px}}
@media (prefers-reduced-motion:reduce){.sn-page *,.sn-page *::before,.sn-page *::after{transition:none!important;transform:none!important}}
@media (hover:none){.sn-page .sn-note:not([aria-pressed=true]):hover:not(:disabled){background:var(--dsw-alias-bg-layer-1);border-color:var(--dsw-alias-border-l1)}}

/* Modal reader, editor and confirm surfaces */
.sn-page.sn-modal-open{overflow:hidden}
.sn-modal-backdrop{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;padding:18px;background:var(--dsw-alias-bg-mask-3);backdrop-filter:blur(6px);overscroll-behavior:contain}
.sn-modal{position:relative;width:min(920px,100%);max-height:90vh;overflow:auto;padding:0;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l2);border-radius:16px;box-shadow:0 32px 80px rgb(0 0 0 / 32%);overscroll-behavior:contain}
.sn-modal-bar{position:sticky;top:0;z-index:2;display:flex;align-items:flex-start;justify-content:space-between;gap:14px;flex-wrap:wrap;padding:14px 20px;background:var(--dsw-alias-bg-layer-1);border-bottom:1px solid var(--dsw-alias-border-l1);border-radius:16px 16px 0 0}
.sn-modal-bar h2,.sn-modal-bar h3{flex:1 1 220px;font-size:20px;line-height:1.35;font-weight:600;letter-spacing:-.01em;margin:0;overflow-wrap:anywhere}
.sn-modal-bar h3{font-size:17px}
.sn-modal-bar .sn-row{flex:0 0 auto;justify-content:flex-end}
.sn-page .sn-modal-close{flex:none;width:34px;height:34px;min-height:34px;padding:0;border-radius:10px;font-size:20px;line-height:1;color:var(--dsw-alias-label-secondary)}
.sn-page .sn-modal-close:hover:not(:disabled){color:var(--dsw-alias-label-primary)}
.sn-modal-body{padding:18px 20px 24px;min-width:0}
.sn-modal .sn-reading{max-width:76ch}
.sn-modal .sn-tags{margin-top:8px}
.sn-editor-body{display:grid;gap:16px;padding:18px 20px 24px;min-width:0}
.sn-editor-footer{position:sticky;bottom:0;z-index:2;display:flex;align-items:center;justify-content:flex-end;gap:8px;flex-wrap:wrap;padding:12px 20px;background:var(--dsw-alias-bg-layer-1);border-top:1px solid var(--dsw-alias-border-l1);border-radius:0 0 16px 16px}
.sn-editor-footer>span{flex:1 1 220px;color:var(--dsw-alias-label-secondary);font-size:13px;line-height:1.6}
.sn-editor-status{flex:1 1 100%;font-size:12.5px;line-height:1.55;color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere}
.sn-editor-status.sn-error{color:var(--dsw-alias-state-error-primary);font-weight:600}
.sn-editor-modal{width:min(780px,100%)}
.sn-confirm-modal{width:min(560px,100%)}
.sn-confirm-backdrop{z-index:1100}
.sn-confirm-modal .sn-modal-body{display:grid;gap:12px}
.sn-confirm-modal .sn-modal-body p{margin:0}
@media(max-width:640px){
  .sn-modal-backdrop{padding:0}
  .sn-modal{width:100%;max-width:none;height:100vh;height:100dvh;max-height:100vh;max-height:100dvh;border-radius:0;border:0;box-shadow:none}
  .sn-modal-bar{border-radius:0;padding:12px 16px}
  .sn-modal-bar h2{font-size:18px;flex:1 1 auto}
  .sn-modal-bar .sn-row{width:100%;justify-content:flex-start}
  .sn-modal-body,.sn-editor-body{padding:16px}
  .sn-editor-footer{padding:12px 16px;border-radius:0}
  .sn-page .sn-modal-close{width:32px;height:32px;min-height:32px}
  .sn-list{grid-template-columns:1fr}
  .sn-confirm-backdrop{padding:16px}
  .sn-confirm-modal{height:auto;max-height:calc(100dvh - 32px);border-radius:16px;border:1px solid var(--dsw-alias-border-l2)}
  .sn-confirm-modal .sn-modal-bar{border-radius:16px 16px 0 0}
}
` + workspaceCss;
    function inline(text) {
      const source = String(text == null ? '' : text), out = [];
      const pattern = /(`[^`\n]+`|\*\*[^*\n]+\*\*|\b__[^_\n]+__\b|~~[^~\n]+~~|!\[[^\]\n]*\]\((?:https?:|mailto:)[^\s)]+\)|\[[^\]\n]+\]\((?:https?:|mailto:)[^\s)]+\)|\*[^*\n]+\*|\b_[^_\n]+_\b)/g;
      let last = 0, match;
      while ((match = pattern.exec(source))) {
        if (match.index > last) out.push(source.slice(last, match.index));
        const token = match[0], key = out.length;
        if (token.startsWith('`')) out.push(h('code', { key }, token.slice(1, -1)));
        else if (token.startsWith('**')) out.push(h('strong', { key }, inline(token.slice(2, -2))));
        else if (token.startsWith('__')) out.push(h('strong', { key }, inline(token.slice(2, -2))));
        else if (token.startsWith('~~')) out.push(h('del', { key }, inline(token.slice(2, -2))));
        else if (token.startsWith('![')) {
          const image = token.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
          if (image) out.push(h('a', { key, className: 'sn-md-image', href: image[2], target: '_blank', rel: 'noopener noreferrer', title: image[2] }, image[1] || image[2]));
          else out.push(token);
        } else if (token.startsWith('[')) {
          const link = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
          if (link) out.push(h('a', { key, href: link[2], target: '_blank', rel: 'noopener noreferrer' }, inline(link[1])));
          else out.push(token);
        } else out.push(h('em', { key }, inline(token.slice(1, -1))));
        last = pattern.lastIndex;
      }
      if (last < source.length) out.push(source.slice(last));
      return out;
    }
    function excerptText(text) {
      let value = String(text == null ? '' : text);
      value = value.replace(/```[\s\S]*?```/g, ' ').replace(/```/g, ' ');
      value = value.replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');
      value = value.replace(/<[a-zA-Z/][^>]*>/g, ' ');
      value = value.replace(/(^|\s)(#{1,6}|>)\s+/g, '$1');
      value = value.replace(/(^|\s)[-*+]\s+(?:\[[ xX]\]\s+)?/g, '$1');
      value = value.replace(/(^|\s)\d+[.)]\s+/g, '$1');
      value = value.replace(/\|\s*:?-{3,}:?\s*(?=\|)/g, ' ').replace(/-{3,}/g, ' ');
      value = value.replace(/[\[\]`*_~|]/g, ' ');
      return value.replace(/\s+/g, ' ').trim().slice(0, 220);
    }
    function splitRow(line) {
      let value = String(line || '').trim();
      if (value.startsWith('|')) value = value.slice(1);
      if (value.endsWith('|')) value = value.slice(0, -1);
      return value.split('|').map((cell) => cell.trim());
    }
    function Markdown({ text }) {
      const lines = String(text || '').replace(/\r\n?/g, '\n').split('\n');
      const nodes = [];
      let list = null, quote = null, code = null;
      const flushList = () => {
        if (!list) return;
        nodes.push(h(list.ordered ? 'ol' : 'ul', { key: nodes.length }, list.items.map((item, index) => h('li', { key: index, style: item.depth ? { marginInlineStart: item.depth * 18 } : undefined },
          item.task == null ? inline(item.text) : h('label', { className: 'sn-task' }, h('input', { type: 'checkbox', checked: item.task, disabled: true, readOnly: true, onChange: () => {} }), h('span', null, inline(item.text)))))));
        list = null;
      };
      const flushQuote = () => {
        if (!quote) return;
        nodes.push(h('blockquote', { key: nodes.length }, quote.map((line, index) => h('p', { key: index }, inline(line)))));
        quote = null;
      };
      const flushAll = () => { flushList(); flushQuote(); };
      for (let index = 0; index < lines.length; index++) {
        const line = lines[index];
        if (code) {
          if (/^\s*```/.test(line)) { nodes.push(h('pre', { key: nodes.length }, h('code', null, code.lines.join('\n')))); code = null; }
          else code.lines.push(line);
          continue;
        }
        const fence = line.match(/^\s*```\s*([\w+-]*)\s*$/);
        if (fence) { flushAll(); code = { lang: fence[1], lines: [] }; continue; }
        if (!line.trim()) { flushAll(); continue; }
        if (/^\s{0,3}([-*_])(?:\s*\1){2,}\s*$/.test(line)) { flushAll(); nodes.push(h('hr', { key: nodes.length })); continue; }
        const heading = line.match(/^\s{0,3}(#{1,6})\s+(.*?)\s*#*\s*$/);
        if (heading) { flushAll(); nodes.push(h('h' + heading[1].length, { key: nodes.length }, inline(heading[2]))); continue; }
        const quoted = line.match(/^\s{0,3}>\s?(.*)$/);
        if (quoted) { flushList(); if (!quote) quote = []; quote.push(quoted[1]); continue; }
        const bullet = line.match(/^(\s*)([-*+]|\d+[.)])\s+(.*)$/);
        if (bullet) {
          flushQuote();
          const ordered = /^\d/.test(bullet[2]);
          const depth = Math.min(4, Math.floor(bullet[1].replace(/\t/g, '  ').length / 2));
          const task = bullet[3].match(/^\[([ xX])\]\s+(.*)$/);
          if (list && list.ordered !== ordered) flushList();
          if (!list) list = { ordered, items: [] };
          list.items.push({ depth, task: task ? task[1].toLowerCase() === 'x' : null, text: task ? task[2] : bullet[3] });
          continue;
        }
        if (index + 1 < lines.length && line.includes('|') && /^\s*\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(lines[index + 1])) {
          const head = splitRow(line), separators = splitRow(lines[index + 1]);
          if (head.length > 1 && head.length === separators.length) {
            flushAll();
            const align = separators.map((cell) => cell.startsWith(':') && cell.endsWith(':') ? 'center' : cell.endsWith(':') ? 'right' : cell.startsWith(':') ? 'left' : undefined);
            const rows = [];
            let next = index + 2;
            while (next < lines.length && lines[next].trim() && lines[next].includes('|')) { rows.push(splitRow(lines[next])); next++; }
            nodes.push(h('div', { key: nodes.length, className: 'sn-table-wrap' }, h('table', null,
              h('thead', null, h('tr', null, head.map((cell, column) => h('th', { key: column, style: align[column] ? { textAlign: align[column] } : undefined }, inline(cell))))),
              h('tbody', null, rows.map((row, rowIndex) => h('tr', { key: rowIndex }, head.map((_, column) => h('td', { key: column, style: align[column] ? { textAlign: align[column] } : undefined }, inline(row[column] || '')))))))));
            index = next - 1;
            continue;
          }
        }
        flushAll();
        nodes.push(h('p', { key: nodes.length }, inline(line)));
      }
      if (code) nodes.push(h('pre', { key: nodes.length }, h('code', null, code.lines.join('\n'))));
      flushAll();
      return h('div', { className: 'sn-reading' }, nodes);
    }
    return { inject:['slots','locale','layout'], apply(ctx) {
      ctx.effect(()=>ctx.locale.register(NS,'zh',zh));ctx.effect(()=>ctx.locale.register(NS,'en',en));const t=ctx.locale.bind(NS);
      function useT(){useSyncExternalStore(useCallback(fn=>ctx.locale.subscribe(fn),[]),useCallback(()=>ctx.locale.getSnapshot(),[]));return t;}
      async function api(scope,action,args={},signal){
        let response,result;try{response=await fetch('/api/split-notes/'+scope+'/'+action,{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json','X-DSH-Notes-UI':'1'},body:JSON.stringify(args),signal});result=await response.json();}catch(e){e.uncertain=true;throw e;}
        if(!response.ok||result.ok!==true){const err=new Error(result.error?.message||t('failed'));err.code=result.error?.code;err.uncertain=response.status>=500||['STORAGE_ERROR','REQUEST_FAILED'].includes(err.code);throw err;}return result.value;
      }
      function Button({children,...props}){return h('button',{type:'button',...props},children);}
      function Field({label,children}){return h('label',{className:'sn-field'},h('span',null,label),children);}
      function Icon({size=18}){return h('svg',{width:size,height:size,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.6,'aria-hidden':true},h('path',{d:'M7 3h11a2 2 0 0 1 2 2v16H7a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Zm1 0v18m3-13h6m-6 4h6m-6 4h4'}));}
      function Recovery({pending,busy,onRetry,onRefresh,focusRetry}){
        const t=useT(), retryRef=useRef(null);
        useEffect(()=>{if(focusRetry&&pending&&!busy)retryRef.current?.focus();},[focusRetry,pending,busy]);
        return pending&&h('div',{className:'sn-notice'},h('p',{role:'status'},t('uncertain')),h('div',{className:'sn-row'},
          h('button',{ref:retryRef,type:'button',disabled:busy,onClick:()=>onRetry(pending.action,pending.args,true)},t('retry')),
          onRefresh&&h(Button,{disabled:busy,onClick:onRefresh},t('abandon'))));
      }
      function Editor({draft,scope,busy,error,pending,recovery,navigationId,onChange,onSave,onCancel}){
        const t=useT(),[preview,setPreview]=useState(false),[discard,setDiscard]=useState(false),ref=useRef(null),discardRef=useRef(null),f=draft.form,locked=busy||pending;
        useEffect(()=>{ref.current?.focus();},[]);
        useEffect(()=>{if(discard)discardRef.current?.focus();},[discard]);
        const set=(k,v)=>onChange({...draft,form:{...f,[k]:v}});
        return h('form',{className:'sn-editor',onSubmit:e=>{e.preventDefault();if(!locked&&!discard)onSave();},onKeyDown:e=>{if(e.key==='Escape'){e.stopPropagation();if(!busy)setDiscard(true);}}},
          h('div',{className:'sn-modal-bar'},h('h2',null,t(draftTitle(draft))),h('button',{type:'button',className:'sn-modal-close',disabled:busy,'aria-label':t('close'),onClick:()=>setDiscard(true)},'×')),
          h('div',{className:'sn-editor-body'},
             navigationId&&h('p',{className:'sn-notice',role:'status'},t('navQueued')),
            draft.card&&h('div',{className:'sn-card-context'},h('span',{className:'sn-tag sn-card-mark'},t(scope+'-card')),h('p',{className:'sn-muted'},t('cardHelp'))),
            h('fieldset',{disabled:locked||discard},h(Field,{label:t(draft.card?'cardTitle':'title')},h('input',{ref,value:f.title,required:true,maxLength:200,onChange:e=>set('title',e.target.value)})),h(Field,{label:t('tags')},h('input',{value:f.tagText,onChange:e=>set('tagText',e.target.value)})),h('small',{className:'sn-muted'},t(draft.card?'cardTagLimit':'tagLimit')),
              h('div',{className:'sn-row'},['pinned','archived'].map(k=>h('label',{className:'sn-check',key:k},h('input',{type:'checkbox',checked:f[k],onChange:e=>set(k,e.target.checked)}),t(k)))),
              h('div',{className:'sn-row sn-between'},h('strong',null,t('content')),h(Button,{onClick:()=>setPreview(x=>!x)},t(preview?'source':'preview'))),
              h('small',{className:'sn-muted'},t('markdownHelp')),
              preview?h(Markdown,{text:f.content}):h('textarea',{'aria-label':t('content'),value:f.content,maxLength:100000,onChange:e=>set('content',e.target.value)}))),
          h('div',{className:'sn-editor-footer'},error&&h('div',{className:'sn-editor-status sn-error',role:'alert'},error),recovery,discard?h(React.Fragment,null,h('span',null,t('discardHelp')),h('button',{type:'button',ref:discardRef,disabled:busy,className:'sn-danger',onClick:onCancel},t('discard')),h(Button,{disabled:busy,onClick:()=>{setDiscard(false);requestAnimationFrame(()=>ref.current?.focus());}},t('keep'))):h(React.Fragment,null,h('button',{type:'submit',disabled:locked,className:'sn-primary'},t(draft.card?'saveCard':'save')),h(Button,{disabled:busy,onClick:()=>setDiscard(true)},t('cancel'))))
          );
      }
      function BackupPanel({ scope, revision, disabled, onRestored }) {
        const t = useT(), [usage, setUsage] = useState(null), [usageError, setUsageError] = useState(false);
        const [refresh, setRefresh] = useState(0), [pending, setPending] = useState(null), [busy, setBusy] = useState(false);
        const [problem, setProblem] = useState(''), [notice, setNotice] = useState(''), operation = useRef(null);
        useEffect(() => {
          const controller = new AbortController(); setUsageError(false);
          api(scope, 'usage', {}, controller.signal).then(value => { if (!controller.signal.aborted) setUsage(value); },
            () => { if (!controller.signal.aborted) setUsageError(true); });
          return () => controller.abort();
        }, [scope, revision, refresh]);
        useEffect(() => () => operation.current?.abort(), []);
        const run = async (action, file) => {
          if (disabled || operation.current) return;
          const controller = new AbortController(); operation.current = controller;
          setBusy(true); setProblem(''); setNotice('');
          try {
            if (action === 'backup_export') {
              const backup = await api(scope, action, {}, controller.signal);
              if (controller.signal.aborted) return;
              const url = URL.createObjectURL(new Blob([JSON.stringify(backup)], { type: 'application/json' }));
              const link = document.createElement('a'); link.href = url;
              link.download = `dsh-notes-${scope}-${backup.exported_at.slice(0, 10)}-v1.json`;
              try { link.click(); } finally { setTimeout(() => URL.revokeObjectURL(url), 1000); }
              setNotice(t('dataDownloaded'));
            } else if (action === 'backup_preview') {
              setPending(null);
              if (file.size > 32 * 1024 * 1024 + 8192) throw new Error(t('dataLarge'));
              const backup = JSON.parse(await file.text());
              if (controller.signal.aborted) return;
              const report = await api(scope, action, { backup }, controller.signal);
              if (!controller.signal.aborted) setPending({ backup, report });
            } else if (pending?.report.can_restore) {
              await api(scope, action, { backup: pending.backup, confirmation_id: pending.report.confirmation_id }, controller.signal);
              if (controller.signal.aborted) return;
              setPending(null); setNotice(t('dataDone')); setRefresh(n => n + 1); onRestored();
            }
          } catch (error) {
            if (!controller.signal.aborted) setProblem(action === 'backup_restore' && error.uncertain ? t('dataUncertain') : error.message);
          } finally {
            if (!controller.signal.aborted) setBusy(false);
            if (operation.current === controller) operation.current = null;
          }
        };
        const measure = (key, n) => key === 'bytes' ? (n / (1024 * 1024)).toLocaleString(undefined, { maximumFractionDigits: 2 }) + ' MiB' : n.toLocaleString();
        const reportText = ({ counts, limits }) => Object.entries(counts).map(([key, count]) => `${t('data_' + key)}: ${measure(key, count)} / ${measure(key, limits[key])}`).join(' · ');
        const fraction = usage ? Math.max(...Object.entries(usage.counts).map(([key, count]) => count / usage.limits[key])) : 0;
        return h('section', { className: 'sn-card', 'aria-label': t('dataTitle') },
          h('h2', null, t('dataTitle')),
          usageError ? h('p', { role: 'status' }, t('dataUsageFailed'), ' ', h(Button, { onClick: () => setRefresh(n => n + 1) }, t('refresh'))) :
            h('p', { className: 'sn-muted' }, usage ? reportText(usage) : t('loading')),
          fraction >= .8 && h('p', { className: 'sn-notice', role: 'status' }, t(fraction >= 1 ? 'dataFull' : 'dataWarning')),
          h('details', null, h('summary', null, t('dataActions')),
            h('p', { className: 'sn-muted' }, t('dataContents')), h('p', { className: 'sn-muted' }, t('dataScope')),
            h('div', { className: 'sn-row' }, h(Button, { disabled: disabled || busy, onClick: () => void run('backup_export') }, t('dataExport')),
              h(Field, { label: t('dataSelect') }, h('input', { type: 'file', accept: '.json,application/json', disabled: disabled || busy,
                onChange: e => { const file = e.target.files?.[0]; e.target.value = ''; if (file) void run('backup_preview', file); } }))),
            busy && h('p', { role: 'status' }, t('loading')), problem && h('p', { role: 'alert' }, problem), notice && h('p', { role: 'status' }, notice),
            pending && h('div', { className: 'sn-notice' }, h('p', { role: 'status' }, `${t('dataPreview')} ${t(scope + '-notes')}: ${reportText(pending.report)}`),
              !pending.report.can_restore && h('p', null, t('dataOccupied')),
              h('div', { className: 'sn-row' }, pending.report.can_restore && h(Button, { className: 'sn-primary', disabled: disabled || busy, onClick: () => void run('backup_restore') }, t('dataConfirm')),
                h(Button, { disabled: busy, onClick: () => { setPending(null); setProblem(''); } }, t('cancel'))))));
      }
      function Page({scope}){
        const [navigationId,setNavigationId]=useState(null),[backupRevision,setBackupRevision]=useState(0);
        const t=useT(),draftKey='split-notes-draft:'+scope,pendingKey='split-notes-pending:'+scope;
        const [notes,setNotes]=useState([]),[note,setNote]=useState(null),[versions,setVersions]=useState(null),[draft,setDraft]=useState(null),[pending,setPending]=useState(null),[confirm,setConfirm]=useState(null),[detailOpen,setDetailOpen]=useState(false);
        const [query,setQuery]=useState(''),[cardsOnly,setCardsOnly]=useState(false),[tag,setTag]=useState(''),[filter,setFilter]=useState('active'),[loading,setLoading]=useState(true),[busy,setBusy]=useState(false),[error,setError]=useState(''),[notice,setNotice]=useState('');
        const mounted=useRef(false),seq=useRef(0),reads=useRef(new Set()),lock=useRef(false),request=useRef(null),confirmRef=useRef(null),trigger=useRef(null),rowTrigger=useRef(null),listRef=useRef(null),closeRef=useRef(null);
        const store=(key,value)=>{try{value===null?sessionStorage.removeItem(key):sessionStorage.setItem(key,JSON.stringify(value));}catch(_){setNotice(t('storage'));}};
        const updateDraft=value=>{setDraft(value);store(draftKey,value);};
        const read=async(action,args)=>{const controller=new AbortController();reads.current.add(controller);try{return await api(scope,action,args,controller.signal);}finally{reads.current.delete(controller);}};
        const load=async(selectedId=note?.id, cards=cardsOnly, savedNote=null)=>{
          const ticket=++seq.current, tagQuery=tag.trim();
          setLoading(true);setError('');setVersions(null);setNote(savedNote);
          try{
            const result=await read('list',{query,...(cards?{tag:CARD_TAG}:tagQuery?{tag:tagQuery}:{}),archived:filter==='all'?'all':filter==='archived'});
            if(!mounted.current||seq.current!==ticket)return;
            // The existing API supports one tag. In card view, refine those cards by exact user tag.
            const visible=cards&&tagQuery?result.notes.filter(n=>n.tags.includes(tagQuery)):result.notes;
            setNotes(visible);
            if(savedNote){
              if(!visible.some(n=>n.id===savedNote.id))setNotice(t(isCard(savedNote)?'cardSaved':'saved')+' '+t('hiddenByFilters'));
            }else if(selectedId&&visible.some(n=>n.id===selectedId)){
              const current=await read('get',{id:selectedId});
              if(mounted.current&&seq.current===ticket)setNote(current);
            }
          }catch(e){if(mounted.current&&seq.current===ticket){setNotes([]);setError(e.message);}}
          finally{if(mounted.current&&seq.current===ticket)setLoading(false);}
        };
        useEffect(()=>{
          mounted.current=true;
          try{const d=JSON.parse(sessionStorage.getItem(draftKey)||'null');if(d&&d.form&&typeof d.form.title==='string'&&typeof d.form.content==='string'&&typeof d.form.tagText==='string'){setDraft(d);setNotice(t('draft'));}const p=JSON.parse(sessionStorage.getItem(pendingKey)||'null');if(p&&['save','restore','delete'].includes(p.action)&&p.args?.request_id)setPending(p);}catch(_){setNotice(t('storage'));}
          load(null);return()=>{mounted.current=false;++seq.current;for(const c of reads.current)c.abort();request.current?.abort();};
        },[scope]);
        useEffect(()=>{if(!draft)return;const listener=e=>{e.preventDefault();e.returnValue='';};window.addEventListener('beforeunload',listener);return()=>window.removeEventListener('beforeunload',listener);},[!!draft]);
        useEffect(()=>{if(confirm)confirmRef.current?.focus();},[confirm]);
        useEffect(()=>{if(detailOpen&&note&&!draft&&!busy)closeRef.current?.focus();},[detailOpen,note?.id,!!draft,busy]);
        const focusBack=()=>{for(const target of [rowTrigger.current,trigger.current,listRef.current]){if(target&&document.contains(target)&&!target.disabled){target.focus();return;}}};
        const taskFromNote = () => {
          if (!note || busy || draft || confirm || pending) return;
          try {
            workspaceNavigation.open(ctx.layout, scope + '-tasks', { create:true, fromNote:{ id:note.id, title:note.title } });
            setDetailOpen(false);
          } catch { setError(t('navMissing')); }
        };
        const closeDetail=()=>{if(busy||confirm)return;setDetailOpen(false);setVersions(null);focusBack();};
        const closeConfirm=()=>{if(busy)return;setConfirm(null);requestAnimationFrame(()=>{const button=trigger.current;if(button&&document.contains(button)&&!button.disabled)button.focus();else closeRef.current?.focus();});};
        const trapTab=e=>{if(e.key!=='Tab')return;const root=e.currentTarget,nodes=[...root.querySelectorAll('button:not([disabled]),[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),summary,[tabindex]:not([tabindex="-1"])')].filter(node=>node.offsetParent!==null||node===document.activeElement);if(!nodes.length){e.preventDefault();return;}const first=nodes[0],last=nodes[nodes.length-1];if(e.shiftKey&&(document.activeElement===first||document.activeElement===root)){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}};
        const pick=async(id,e)=>{rowTrigger.current=e?.currentTarget??null;trigger.current=e?.currentTarget??null;const ticket=++seq.current;setDetailOpen(false);setLoading(true);setError('');setNotice('');setNote(null);setVersions(null);try{const n=await read('get',{id});if(mounted.current&&ticket===seq.current){setNote(n);setDetailOpen(true);}}catch(error){if(mounted.current&&ticket===seq.current)setError(!e&&error.code==='NOT_FOUND'?t('navMissing'):error.message);}finally{if(mounted.current&&ticket===seq.current)setLoading(false);}};
        useEffect(() => {
          if (typeof workspaceNavigation === 'undefined') return;
          const panel = scope + '-notes';
          const receive = () => {
            const target = workspaceNavigation.take(panel);
            if (target?.create === true) setNavigationId(true);
            else if (typeof target?.id === 'string' && target.id.length && target.id.length <= 128) setNavigationId(target.id);
          };
          const unsubscribe = workspaceNavigation.subscribe(panel, receive);
          receive();
          return unsubscribe;
        }, [scope]);
        useEffect(() => {
          if (navigationId === true) {
            if (loading || draft || confirm || busy || pending) return;
            setNavigationId(null);
            start(null);
            return;
          }
          if (!navigationId || draft || confirm || busy || pending || loading) return;
          setNavigationId(null); void pick(navigationId);
        }, [navigationId, draft, confirm, busy, pending, loading]);
        const mutate=async(action,args,isRetry=false)=>{
          if(lock.current||(!isRetry&&pending))return;lock.current=true;setBusy(true);setError('');setNotice('');++seq.current;for(const c of reads.current)c.abort();
          const op={action,args:isRetry?args:{...args,request_id:crypto.randomUUID()}};setPending(op);store(pendingKey,op);
          try{const controller=new AbortController();request.current=controller;const result=await api(scope,action,op.args,controller.signal);if(!mounted.current)return;setPending(null);store(pendingKey,null);setBackupRevision(n=>n+1);if(action==='save'){updateDraft(null);}setConfirm(null);setVersions(null);setNotice(t(isCard(result.item)?'cardSaved':'saved'));
            if(result.item)setDetailOpen(true);
            await load(result.item?.id??(action==='delete'?null:note?.id),cardsOnly,result.item??null);
            if(!mounted.current)return;
            if(action==='delete'){setDetailOpen(false);requestAnimationFrame(()=>focusBack());}
            else{setDetailOpen(true);requestAnimationFrame(()=>{(closeRef.current||listRef.current)?.focus();});}
          }
          catch(e){if(!mounted.current)return;if(!e.uncertain){setPending(null);store(pendingKey,null);}if(e.code==='VERSION_CONFLICT'&&action!=='save'){setConfirm(null);setVersions(null);await load(note?.id);if(mounted.current)setError(t('changed'));}else setError(e.code==='VERSION_CONFLICT'?t('conflict'):e.message);}
          finally{lock.current=false;request.current=null;if(mounted.current){setBusy(false);setLoading(false);}}
        };
        const start=(n,e,createCard=false)=>{
          const card=n?isCard(n):createCard;
          trigger.current=e?.currentTarget??null;if(!n)rowTrigger.current=null;
          setNotice('');setError('');setVersions(null);setDetailOpen(!!n);
          updateDraft({id:n?.id,version:n?.version,card,form:{title:n?.title??'',content:n?.content??(card?cardTemplate(t):''),
            tagText:(n?.tags||[]).filter(tag=>!card||tag!==CARD_TAG).join(', '),pinned:n?.pinned||false,archived:n?.archived||false}});
        };
        const history=async()=>{const ticket=seq.current;setLoading(true);setError('');try{const data=await read('versions',{id:note.id});if(mounted.current&&ticket===seq.current)setVersions(data.versions);}catch(e){if(mounted.current&&ticket===seq.current)setError(e.message);}finally{if(mounted.current&&ticket===seq.current)setLoading(false);}};
        const blocked=busy||!!pending||!!draft||!!confirm,disabled=blocked||loading,modalOpen=!!draft||(!!detailOpen&&!!note)||!!confirm;
        const recovery=h(Recovery,{pending,busy,onRetry:mutate,focusRetry:true});
        const showCards=next=>{
          if(disabled||modalOpen||next===cardsOnly)return;
          setCardsOnly(next);setNotes([]);setDetailOpen(false);setNotice('');void load(null,next);
        };
        const saveDraft=()=>{
          const f=draft.form, tags=f.tagText.split(/[,，]/).map(x=>x.trim()).filter(Boolean);
          const noteTags=draft.card?[CARD_TAG,...tags.filter(tag=>tag!==CARD_TAG)]:tags;
          return mutate('save',{item:{...(draft.id?{id:draft.id}:{}),title:f.title,content:f.content,tags:noteTags,pinned:f.pinned,archived:f.archived},...(draft.version?{version:draft.version}:{})});
        };
        return h('section',{className:'sn-page dwp-page'+(modalOpen?' sn-modal-open':''),'aria-label':t(scope+'-notes')},h('style',null,css),h('div',{className:'sn-wrap dwp-content'},
          h('header',{className:'dwp-heading'},
            h('div',{className:'dwp-identity'},h('span',{className:'dwp-mark'},h(Icon,{size:22})),h('div',{className:'dwp-copy'},h('h1',null,t(scope+'-notes')))),
            h('div',{className:'dwp-actions'},h(Button,{disabled:busy||loading||!!confirm,onClick:()=>{setBackupRevision(n=>n+1);void load();}},t('refresh')),h(Button,{className:cardsOnly?undefined:'sn-primary',disabled,onClick:e=>start(null,e)},t('create')),
              h(Button,{className:cardsOnly?'sn-primary':undefined,disabled,onClick:e=>start(null,e,true)},t('createCard')))),
          error&&h('div',{className:'sn-notice sn-error',role:'alert'},error),notice&&h('div',{className:'sn-notice',role:'status'},notice),
          !modalOpen&&h(Recovery,{pending,busy,onRetry:mutate,onRefresh:()=>load()}),
           navigationId&&!draft&&(confirm||busy||pending)&&h('p',{className:'sn-notice',role:'status'},t('navQueued')),
          h(BackupPanel,{scope,revision:backupRevision,disabled:blocked||modalOpen,onRestored:()=>load(null)}),
           h('div',{className:'sn-catalog'},h('div',{className:'dwp-segments',role:'group','aria-label':t('catalog')},
            h(Button,{'aria-disabled':disabled,'aria-pressed':!cardsOnly,onClick:()=>showCards(false)},t('allNotes')),
            h(Button,{'aria-disabled':disabled,'aria-pressed':cardsOnly,onClick:()=>showCards(true)},t('cards'))),
            !loading&&!error&&h('p',{className:'sn-count dwp-caption',role:'status'},notes.length+' '+t(cardsOnly?'cardCount':'count'))),
          h('form',{className:'sn-filters',onSubmit:e=>{e.preventDefault();load(null);}},h(Field,{label:t('search')},h('input',{type:'search',value:query,disabled:blocked,onChange:e=>setQuery(e.target.value)})),h(Field,{label:t('tag')},h('input',{value:tag,disabled:blocked,maxLength:40,onChange:e=>setTag(e.target.value)})),h(Field,{label:t('filter')},h('select',{value:filter,disabled:blocked,onChange:e=>setFilter(e.target.value)},['active','archived','all'].map(k=>h('option',{key:k,value:k},t(k))))),h('button',{type:'submit',disabled},t('applyFilters'))),h('p',{className:'sn-muted'},t('searchHelp')),
          (loading||busy)&&h('p',{role:'status'},t(busy?'busy':'loading')),
          h('nav',{className:'sn-list',ref:listRef,tabIndex:-1,'aria-label':t(cardsOnly?'cards':scope+'-notes')},
            !loading&&!error&&notes.length===0&&h('p',{className:'sn-muted'},t(cardsOnly?'cardEmpty':'empty')),
            notes.map(n=>{
              const tags=n.tags.filter(tag=>tag!==CARD_TAG);
              return h(Button,{className:'sn-note',key:n.id,disabled,'aria-pressed':note?.id===n.id,onClick:e=>pick(n.id,e)},
                h('strong',null,n.title),h('span',{className:'sn-muted sn-excerpt'},excerptText(n.excerpt)),
                (n.pinned||isCard(n)||tags.length>0)&&h('span',{className:'sn-tags'},
                  isCard(n)&&h('span',{className:'sn-tag sn-card-mark'},t('cardsBadge')),
                  n.pinned&&h('span',{className:'sn-tag sn-pinned'},t('pinned')),
                  tags.slice(0,3).map(tag=>h('span',{key:tag,className:'sn-tag'},tag)),
                  tags.length>3&&h('span',{className:'sn-tag',title:tags.slice(3).join(' · ')},'+'+(tags.length-3))));
            })),
          draft&&h('div',{className:'sn-modal-backdrop'},h('div',{className:'sn-modal sn-editor-modal',role:'dialog','aria-modal':true,'aria-label':t(draftTitle(draft)),tabIndex:-1,onKeyDown:trapTab},
            h(Editor,{key:draft.id||'new',draft,scope,busy,error,pending,recovery,navigationId,onChange:updateDraft,onCancel:()=>{const editing=!!draft.id;updateDraft(null);if(editing&&note){setDetailOpen(true);requestAnimationFrame(()=>closeRef.current?.focus());}else requestAnimationFrame(focusBack);},onSave:saveDraft}))),
          !draft&&note&&detailOpen&&h('div',{className:'sn-modal-backdrop',onClick:e=>{if(e.target===e.currentTarget)closeDetail();}},h('article',{className:'sn-card sn-modal',role:'dialog','aria-modal':true,'aria-label':note.title,inert:!!confirm,tabIndex:-1,onKeyDown:e=>{if(e.key==='Escape'){e.stopPropagation();if(!busy)closeDetail();}else trapTab(e);}},
            h('div',{className:'sn-modal-bar'},h('h2',null,note.title),h('div',{className:'sn-row'},h(Button,{disabled,onClick:e=>start(note,e)},t('edit')),!versions && typeof workspaceNavigation !== 'undefined' && h(Button,{disabled,onClick:taskFromNote},t('fromNote')),h(Button,{disabled,onClick:()=>versions?setVersions(null):history()},t(versions?'back':'history')),h(Button,{disabled,className:'sn-danger',onClick:e=>{trigger.current=e.currentTarget;setConfirm({action:'delete',args:{id:note.id,version:note.version}});}},t('remove')),h('button',{type:'button',ref:closeRef,className:'sn-modal-close',disabled:busy,'aria-label':t('close'),onClick:closeDetail},'×'))),
            h('div',{className:'sn-modal-body'},error&&h('div',{className:'sn-notice sn-error',role:'alert'},error),notice&&h('div',{className:'sn-notice',role:'status'},notice),!confirm&&recovery,
              h('p',{className:'sn-muted'},t('revision')+' '+note.version+' · '+t('updated')+' '+new Date(note.updated_at).toLocaleString()),h('div',{className:'sn-tags'},isCard(note)&&h('span',{className:'sn-tag sn-card-mark'},t(scope+'-card')),[...(note.pinned?[t('pinned')]:[]),...(note.archived?[t('archived')]:[]),...note.tags.filter(tag=>tag!==CARD_TAG)].map((x,i)=>h('span',{key:i,className:'sn-tag'},x))),note.content?h(Markdown,{text:note.content}):h('p',{className:'sn-muted'},t('noContent')),
              versions&&h('section',{className:'sn-history'},h('h3',null,t('history')),versions.map(v=>h('details',{key:v.version},h('summary',null,t('revision')+' '+v.version+' · '+v.title+(v.version===note.version?' · '+t('current'):'')),h('div',{className:'sn-muted'},new Date(v.updated_at).toLocaleString()),h('p',{className:'sn-muted'},(v.tags||[]).map(tag=>tag===CARD_TAG?t('cardsBadge'):tag).join(' · ')),h(Markdown,{text:v.content}),v.version!==note.version&&h(Button,{disabled,onClick:e=>{trigger.current=e.currentTarget;setConfirm({action:'restore',args:{id:note.id,version:note.version,target_version:v.version}});}},t('restore')))))))),
          confirm&&h('div',{className:'sn-modal-backdrop sn-confirm-backdrop',onClick:e=>{if(e.target===e.currentTarget)closeConfirm();}},h('div',{className:'sn-modal sn-confirm-modal',ref:confirmRef,tabIndex:-1,role:'dialog','aria-modal':true,'aria-label':t('confirm'),onKeyDown:e=>{if(e.key==='Escape'){e.stopPropagation();closeConfirm();}else trapTab(e);}},
            h('div',{className:'sn-modal-bar'},h('h3',null,t(confirm.action==='delete'?'remove':'restore')),h('button',{type:'button',className:'sn-modal-close',disabled:busy,'aria-label':t('close'),onClick:closeConfirm},'×')),
            h('div',{className:'sn-modal-body'},error&&h('div',{className:'sn-notice sn-error',role:'alert'},error),recovery,h('strong',null,note?.title),confirm.action==='restore'&&h('p',null,t('revision')+' '+confirm.args.target_version),h('p',null,t(confirm.action==='delete'?'deleteHelp':'restoreHelp')),h('div',{className:'sn-row'},h(Button,{disabled:busy||!!pending,className:confirm.action==='delete'?'sn-danger':'sn-primary',onClick:()=>mutate(confirm.action,confirm.args)},t('confirm')),h(Button,{disabled:busy||!!pending,onClick:closeConfirm},t('cancel'))))))
        ));
      }
      if (typeof deskViews !== 'undefined') {
        ctx.effect(() => {
          deskViews.notes = ({ scope }) => h(Page, { scope, key: scope });
          return () => { delete deskViews.notes; };
        });
      } else {
        for(const [scope,order] of [['work',47],['personal',48]]){const id=scope+'-notes';ctx.slots.inject('main',()=>ctx.slots.register({name:'main',key:id,locale:NS},()=>h(Page,{scope,key:scope})));ctx.slots.inject('sidebar.panellist',()=>ctx.slots.register({name:'sidebar.panellist',id,order,locale:NS,label:()=>t(id)},props=>h(Icon,props)));}
      }
    }};
}

function create_ledger(require, Subscriptions) {
    const React = require('react');
    const h = React.createElement;
    const NS = 'personal-ledger-ui';
    const LIMIT = 30;
    const tabs = ['overview', 'entries', 'analysis', 'reconciliation', 'budgets', 'planning', ...(Subscriptions ? ['subscriptions'] : []), 'settings'];
    const MAX_CENTS = 100_000_000_000_000;
    const dictionaries = {
      zh: {
        ledger: '账本', title: '个人账本',
        overview: '概览', entries: '交易明细', analysis: '统计', budgets: '预算', planning: '规划', subscriptions: '订阅', settings: '分类与数据',
        month: '月份', monthRange: '月', quarter: '季度', q1: '第一季度', q2: '第二季度', q3: '第三季度', q4: '第四季度', year: '年', granularity: '统计周期', range: '日期范围',
        refresh: '刷新', loading: '正在加载…', saving: '正在保存…', loadFailed: '加载失败', retry: '重试',
        income: '收入', expense: '支出', balance: '本期结余', periodEndBalance: '上期末结余', allBalance: '全部账目净额', allDates: '不限日期', count: '记录数',
        reconciliation: '余额对账', balanceBridge: '本期余额变动', normalNet: '本期收支净额', balanceAdjustments: '本期余额调整', closingBalance: '本期末账面余额',
        reconcileDate: '对账日期', reconcileToday: '回到今天', reconciliationIntro: '先登记实际余额，再决定是否调账。', reconcileMismatch: '待核对', bookBalance: '账面余额', actualBalance: '实盘余额', difference: '差额（实盘 − 账面）', noSnapshot: '该日期还没有实盘余额快照。',
        snapshot: '实盘余额快照', snapshotAmount: '实盘余额（元）', snapshotHelp: '使用与账本相同的范围，合计纳入账本的所有账户；如果账本覆盖多个账户，不要只填一张银行卡的余额。保存快照不会改变账面余额。',
        snapshotToday: '对今天的账时，请填截至现在的实盘余额。', snapshotPast: '对历史日期的账时，请填该日期结束时的实盘余额。', snapshotDraft: '这份快照草稿尚未保存。',
        reconciliationUnavailable: '当前账本后端尚不支持余额对账。更新并重启 DSH Host 后再试。', balance_snapshots: '余额快照', balance_adjustments: '余额调整',
        saveSnapshot: '保存快照', snapshotSaved: '已保存实盘余额快照，账面余额未改动。', saveBeforeAdjustment: '请先保存修改后的快照，再确认调整。',
        reviewAdjustment: '核对差额并调账', confirmAdjustment: '确认余额调整', adjustmentHelp: '这会单独记录一笔余额调整，影响所选日期及以后的账面余额，不改写已有账目，也不计入收入、支出或预算。', adjustedBalance: '调整后账面余额',
        adjustmentAmount: '调整金额', adjustmentReason: '调整原因（必填）', requiredReason: '请输入调整原因。', adjustmentSaved: '已记录余额调整。',
        adjustmentHistory: '调整记录', adjustmentHistoryHelp: '显示截至对账日期的余额调整。', noAdjustments: '截至该日期没有余额调整。', balancesMatch: '账面余额与实盘余额一致。',
        reconcileConflict: '账面余额或快照已变更，请核对最新数据后再提交。', reconcileDateHelp: '请选择不晚于今天的有效日期。',
        entrySaved: '已保存账目', viewEntry: '查看这笔', savedEntryDetails: '已保存账目详情',
        add: '新增', edit: '编辑', remove: '删除', save: '保存', cancel: '取消', close: '关闭', saved: '已保存。', deleted: '已删除。',
        newEntry: '新增账目', amount: '金额（元）', type: '收支方向', category: '分类', date: '日期', description: '备注',
        search: '搜索备注或分类', allTypes: '全部收支', allCategories: '全部分类', applyFilter: '筛选',
        previous: '上一页', next: '下一页', page: '页码', total: '总计', empty: '没有符合条件的记录。', noData: '暂无数据',
        periodTotals: '本期收支', categoryStats: '分类统计', trend: '收支趋势', cumulative: '累计结余',
        budgetTitle: '分类预算', newBudget: '新增预算', editMonthBudget: '编辑所选月份预算', budgetLimit: '预算', budgetAmounts: '分类预算金额（元）', budgetHelp: '未设置的分类按 0 计算；保存将更新整个月份的预算。',
        spent: '已支出', remaining: '剩余', overBudget: '超支', unbudgeted: '未设预算', noPeriodBudgets: '所选期间没有预算。', budgetTotal: '预算总额', budgetProgress: '预算执行', budgetWarning: '支出已达到预算的 80%。', budgetExceeded: '支出已达到或超过预算。',
        goals: '储蓄目标', debts: '分期与借贷', reimbursements: '报销', settlements: '结算记录',
        savingsPool: '储蓄资金池', currentBookBalance: '当前账面余额', reservedSavings: '已储蓄总额', availableSpending: '活动可用', allocatedSavings: '已分配给目标', unallocatedSavings: '待分配', manageSavings: '管理储蓄',
        savingsHelp: '截至今天的账面余额 ＝ 已储蓄总额 ＋ 活动可用。不随统计周期变化。划拨和分配不计入收支，也不会自动动用储蓄。',
        savingsUnavailable: '当前账本后端尚不支持储蓄划拨。更新并重启 DSH Host 后再试。',
        savingsDeficit: '账本已有余额缺口，暂不能存入储蓄。你可以取回待分配储蓄，或核对账目并补足余额。',
        savingsNoAvailable: '没有可存入的金额。请先补足活动可用。', savingsAllAllocated: '储蓄已全部分配。取回前，请先从下方目标撤回分配。', savingsNoReserve: '资金池还没有储蓄。请先存入储蓄，再给目标分配。', savingsNoUnallocated: '没有待分配余额。请先存入储蓄，或从其他目标撤回分配。',
        savingsCurrentLimit: '资金情况可能已变化，请核对最新上限后再提交。', plannedStartMonth: '计划起始月份（不影响储蓄进度）', goalReached: '目标已达成', goalOverfunded: '超出目标',
        savingsDepositLimit: '部分资金需留给已登记的未来支出；当前最多可存入',
        depositSavings: '存入储蓄', withdrawSavings: '取回可用', allocateSavings: '分配金额', releaseSavings: '撤回分配', goalAllocated: '已分配',
        depositSavingsHelp: '从活动可用划入储蓄，账面余额不变。', withdrawSavingsHelp: '把尚未分配的储蓄转回活动可用。已分配的金额须先从目标撤回。',
        allocateSavingsHelp: '从待分配的储蓄中划给这个目标，储蓄总额不变。', releaseSavingsHelp: '将金额退回待分配储蓄，不会直接回到活动可用。',
        savingsMoveMax: '当前上限', savingsOverLimit: '金额超过当前上限', savingsMoved: '储蓄划拨已保存。', savings_movements: '储蓄划拨与分配',
        targetAmount: '目标金额', fundedGoalDelete: '请先撤回该目标的全部分配，再删除。', savingsProgress: '储蓄目标进度',
        newGoal: '新增储蓄目标', newDebt: '新增分期／借贷', newReimbursement: '新增报销',
        name: '名称', note: '说明', target: '目标金额（元）', startMonth: '起始月份', deadline: '截止日期',
        debtKind: '借贷类型', installment: '分期', loan: '借贷', direction: '借贷方向', out: '借出（别人欠我）', in: '借入（我欠别人）',
        totalAmount: '总金额（元）', periods: '分期期数', startDate: '起始日期', closed: '已结清', source: '报销来源',
        paid: '已结算', savedAmount: '已储蓄', settle: '登记还款／回款', syncEntry: '同步生成收支记录', settlementCategory: '收支分类',
        owner: '关联项目', settleHelp: '登记结算会更新项目进度；勾选后同时生成对应收支账目。',
        deleteTitle: '确认删除', deleteHelp: '删除不可撤销。请确认以下影响。',
        deletePayments: '删除结算记录', deleteEntries: '删除账目', retainEntries: '保留账目并解除关联', deleteDelta: '全部日期净额变动', deleteBalance: '今日账面余额（删除前 → 删除后）',
        deleteStale: '记录或关联数据已变化，已刷新列表。请重新选择记录并预览。', deleteBlocked: '删除后可用金额不足，请先调整储蓄或账目。', createQueued: '已保留当前编辑，结束后将打开记账表单。',
        export: '导出 JSON 备份', exported: '备份已生成。', importFile: '选择 JSON 导入', legacyImport: '读取旧浏览器账本并预览',
        dataHelp: '导入前先预览，确认后才写入 Host。原秘书账本请先导出 JSON 再迁移，不会自动读取原数据库。旧浏览器账本只在点击迁移按钮时读取，且不会自动清理。',
        importPreview: '导入预览', importApply: '确认导入', imported: '导入成功。', conflicts: '冲突', monthly: '逐月合计', counts: '记录数量',
        canImport: '预览通过，可以确认导入。', cannotImport: '存在冲突或校验错误，不能导入。', noLegacy: '本浏览器没有旧版账本记录。',
        invalidLegacy: '旧浏览器账本格式不正确，未进行导入。', fileTooLarge: 'JSON 文件不能超过 20 MiB。',
        incomeCategories: '收入分类（每行一项）', expenseCategories: '支出分类（每行一项）', budgetAlerts: '开启预算 80%／100% 提醒标记',
        optionsHelp: '分类变更不改写已有历史账目。提醒显示在账本预算状态中，不代表系统后台推送。',
        invalidAmount: '请输入有效金额，最多两位小数且不能超出范围。', positiveAmount: '金额必须大于 0。', invalidPeriod: '分期期数必须是 1 至 360 的整数。',
        invalidMonth: '请选择有效月份。', invalidDate: '请选择有效日期。', requestFailed: '操作失败', invalidResponse: 'Host 返回了无效响应。',
        unsaved: '取消将丢弃尚未保存的表单内容。', confirmDiscard: '确认放弃', budgetCategory: '分类', value: '金额',
        operationFailed: '请求未完成；内容已保留，可以重试。',
        filterNote: '筛选只影响明细列表，不改变本期汇总。', linkedEntry: '此账目由结算生成，请在规划的结算记录中编辑或删除。', reloadOptions: '放弃分类草稿并重新载入', reloadHelp: '若其他页面修改了分类导致版本冲突，请放弃草稿、重新载入后再编辑。', version: '版本', optional: '可选', details: '详情',
      },
      en: {
        ledger: 'Ledger', title: 'Personal ledger',
        overview: 'Overview', entries: 'Transactions', analysis: 'Analytics', budgets: 'Budgets', planning: 'Planning', subscriptions: 'Subscriptions', settings: 'Categories and data',
        month: 'Month', monthRange: 'Month', quarter: 'Quarter', q1: 'Q1', q2: 'Q2', q3: 'Q3', q4: 'Q4', year: 'Year', granularity: 'Period', range: 'Date range',
        refresh: 'Refresh', loading: 'Loading…', saving: 'Saving…', loadFailed: 'Could not load data', retry: 'Retry',
        income: 'Income', expense: 'Expenses', balance: 'Period net', periodEndBalance: 'Previous period closing balance', allBalance: 'All transactions net', allDates: 'All dates', count: 'Transactions',
        reconciliation: 'Balance reconciliation', balanceBridge: 'Balance changes for this period', normalNet: 'Net income and expenses', balanceAdjustments: 'Period balance adjustments', closingBalance: 'Period-end book balance',
        reconcileDate: 'Reconciliation date', reconcileToday: 'Go to today', reconciliationIntro: 'Record the actual balance, then decide whether to adjust the ledger.', reconcileMismatch: 'Difference to review', bookBalance: 'Book balance', actualBalance: 'Actual balance', difference: 'Difference (actual − book)', noSnapshot: 'No actual balance snapshot has been saved for this date.',
        snapshot: 'Actual balance snapshot', snapshotAmount: 'Actual balance (CNY)', snapshotHelp: 'Use the same scope as the ledger: total the balances of all accounts it covers, not just one bank account if you track several. Saving a snapshot does not change the book balance.',
        snapshotToday: 'For today, use the actual balance as of now.', snapshotPast: 'For a past date, use its end-of-day actual balance.', snapshotDraft: 'This snapshot draft has not been saved.',
        reconciliationUnavailable: 'The current ledger backend does not support balance reconciliation. Update and restart the DSH Host, then try again.', balance_snapshots: 'Balance snapshots', balance_adjustments: 'Balance adjustments',
        saveSnapshot: 'Save snapshot', snapshotSaved: 'Actual balance snapshot saved. The book balance has not changed.', saveBeforeAdjustment: 'Save the edited snapshot before confirming an adjustment.',
        reviewAdjustment: 'Review and adjust balance', confirmAdjustment: 'Confirm balance adjustment', adjustmentHelp: 'This records a separate adjustment that changes the book balance on this date and later. It does not edit existing transactions or count toward income, expenses, or budgets.', adjustedBalance: 'Book balance after adjustment',
        adjustmentAmount: 'Adjustment amount', adjustmentReason: 'Reason for adjustment (required)', requiredReason: 'Enter a reason for the adjustment.', adjustmentSaved: 'Balance adjustment recorded.',
        adjustmentHistory: 'Adjustment history', adjustmentHistoryHelp: 'Shows balance adjustments through the reconciliation date.', noAdjustments: 'No balance adjustments through this date.', balancesMatch: 'The book and actual balances match.',
        reconcileConflict: 'The book balance or snapshot changed. Review the latest values before submitting again.', reconcileDateHelp: 'Choose a valid date no later than today.',
        entrySaved: 'Transaction saved', viewEntry: 'View transaction', savedEntryDetails: 'Saved transaction details',
        add: 'Add', edit: 'Edit', remove: 'Delete', save: 'Save', cancel: 'Cancel', close: 'Close', saved: 'Saved.', deleted: 'Deleted.',
        newEntry: 'Add transaction', amount: 'Amount (CNY)', type: 'Transaction type', category: 'Category', date: 'Date', description: 'Description',
        search: 'Search description or category', allTypes: 'All types', allCategories: 'All categories', applyFilter: 'Filter',
        previous: 'Previous', next: 'Next', page: 'Page', total: 'Total', empty: 'No matching records.', noData: 'No data yet',
        periodTotals: 'Period totals', categoryStats: 'By category', trend: 'Income and expense trend', cumulative: 'Cumulative balance',
        budgetTitle: 'Category budgets', newBudget: 'Add budget', editMonthBudget: 'Edit selected month’s budget', budgetLimit: 'Budget', budgetAmounts: 'Category amounts (CNY)', budgetHelp: 'Unset categories count as zero. Saving replaces the budget for the entire month.',
        spent: 'Spent', remaining: 'Remaining', overBudget: 'Over budget', unbudgeted: 'No budget set', noPeriodBudgets: 'No budgets in the selected period.', budgetTotal: 'Total budget', budgetProgress: 'Budget usage', budgetWarning: 'Expenses have reached 80% of the budget.', budgetExceeded: 'Expenses have reached or exceeded the budget.',
        goals: 'Savings goals', debts: 'Installments and loans', reimbursements: 'Reimbursements', settlements: 'Settlements',
        savingsPool: 'Savings pool', currentBookBalance: 'Current book balance', reservedSavings: 'Total savings', availableSpending: 'Available to spend', allocatedSavings: 'Allocated to goals', unallocatedSavings: 'Unallocated', manageSavings: 'Manage savings',
        savingsHelp: 'Book balance through today = total savings + available to spend, regardless of the reporting period. Transfers and allocations do not count as income or expenses. Savings are never used automatically.',
        savingsUnavailable: 'This version of the ledger host does not support savings transfers. Update and restart the DSH Host.',
        savingsDeficit: 'The ledger already has a balance shortfall. You cannot add to savings until it is covered. You can move back unallocated savings or review and correct the balance.',
        savingsNoAvailable: 'No money is available to save. Top up the balance available to spend first.', savingsAllAllocated: 'All savings are allocated. Release an allocation from a goal below before moving money back to spending.', savingsNoReserve: 'There are no funds in the pool yet. Move money to savings before allocating it.', savingsNoUnallocated: 'Nothing is unallocated. Move more money to savings or release an allocation from another goal first.',
        savingsCurrentLimit: 'Available amounts may have changed. Check the latest limit before submitting again.', plannedStartMonth: 'Planned starting month (does not affect progress)', goalReached: 'Goal reached', goalOverfunded: 'Above target',
        savingsDepositLimit: 'Some funds are needed for future expenses already in the ledger. You can currently save up to',
        depositSavings: 'Move to savings', withdrawSavings: 'Move back to spending', allocateSavings: 'Allocate amount', releaseSavings: 'Release allocation', goalAllocated: 'Allocated',
        depositSavingsHelp: 'Move money from available to spend into savings without changing the book balance.', withdrawSavingsHelp: 'Move unallocated savings back to available to spend. Release any goal allocation first.',
        allocateSavingsHelp: 'Allocate unallocated savings to this goal without changing total savings.', releaseSavingsHelp: 'Return this amount to unallocated savings, not to available to spend.',
        savingsMoveMax: 'Current limit', savingsOverLimit: 'Amount exceeds the current limit', savingsMoved: 'Savings transfer saved.', savings_movements: 'Savings transfers and allocations',
        targetAmount: 'Target amount', fundedGoalDelete: 'Release the entire allocation before deleting this goal.', savingsProgress: 'Savings goal progress',
        newGoal: 'Add savings goal', newDebt: 'Add installment or loan', newReimbursement: 'Add reimbursement',
        name: 'Title', note: 'Notes', target: 'Target amount (CNY)', startMonth: 'Starting month', deadline: 'Deadline',
        debtKind: 'Debt type', installment: 'Installment', loan: 'Loan', direction: 'Loan direction', out: 'Lent (others owe me)', in: 'Borrowed (I owe others)',
        totalAmount: 'Total amount (CNY)', periods: 'Installments', startDate: 'Starting date', closed: 'Closed', source: 'Reimbursement source',
        paid: 'Settled', savedAmount: 'Saved', settle: 'Record repayment / collection', syncEntry: 'Create a matching transaction', settlementCategory: 'Transaction category',
        owner: 'Related item', settleHelp: 'Settlement updates the plan progress and optionally creates a matching transaction.',
        deleteTitle: 'Confirm deletion', deleteHelp: 'Deletion cannot be undone. Review the impact below.',
        deletePayments: 'Settlements deleted', deleteEntries: 'Transactions deleted', retainEntries: 'Transactions kept and unlinked', deleteDelta: 'Net change (all dates)', deleteBalance: 'Book balance today (before → after)',
        deleteStale: 'The record or related data changed. Review the refreshed list and preview again.', deleteBlocked: 'This would leave insufficient spending funds. Adjust savings or transactions first.', createQueued: 'Your current edit is safe. Finish it to open the new transaction form.',
        export: 'Export JSON backup', exported: 'Backup generated.', importFile: 'Choose JSON to import', legacyImport: 'Read old browser ledger and preview',
        dataHelp: 'Preview before confirming writes to Host. Export JSON from the original secretary ledger to migrate it; the old database is not read automatically. Old browser data is read only after clicking migration and is not automatically removed.',
        importPreview: 'Import preview', importApply: 'Confirm import', imported: 'Import completed.', conflicts: 'Conflicts', monthly: 'Monthly totals', counts: 'Record counts',
        canImport: 'Preview passed. Ready to confirm import.', cannotImport: 'Import is blocked by conflicts or validation errors.', noLegacy: 'No old ledger records were found in this browser.',
        invalidLegacy: 'The old browser ledger format is invalid. Nothing was imported.', fileTooLarge: 'JSON files must be at most 20 MiB.',
        incomeCategories: 'Income categories (one per line)', expenseCategories: 'Expense categories (one per line)', budgetAlerts: 'Enable budget 80% / 100% alert markers',
        optionsHelp: 'Category changes do not rewrite past transactions. Budget markers do not imply background system notifications.',
        invalidAmount: 'Enter a valid amount with at most two decimal places within the allowed range.', positiveAmount: 'Amount must be greater than zero.', invalidPeriod: 'Installments must be an integer between 1 and 360.',
        invalidMonth: 'Select a valid month.', invalidDate: 'Select a valid date.', requestFailed: 'Operation failed', invalidResponse: 'Host returned an invalid response.',
        unsaved: 'Canceling discards the unsaved form.', confirmDiscard: 'Discard changes', budgetCategory: 'Category', value: 'Amount',
        operationFailed: 'The request did not complete. Your input is preserved for retry.',
        filterNote: 'Filters affect the transaction list only, not period totals.', linkedEntry: 'This transaction was generated by a settlement. Edit or delete it in Planning settlements.', reloadOptions: 'Discard category draft and reload', reloadHelp: 'If another page changed categories and caused a version conflict, discard the draft and reload before editing.', version: 'Version', optional: 'Optional', details: 'Details',
      },
    };
    function toCents(input, t, positive = true) {
      const text = String(input == null ? '' : input).trim();
      if (!/^\d+(\.\d{1,2})?$/.test(text)) throw new Error(t('invalidAmount'));
      const [whole, fraction = ''] = text.split('.');
      const value = Number(whole) * 100 + Number(fraction.padEnd(2, '0'));
      if (!Number.isSafeInteger(value) || value > MAX_CENTS) throw new Error(t('invalidAmount'));
      if (positive && value <= 0) throw new Error(t('positiveAmount'));
      return value;
    }
    const amountText = (cents) => `${Math.floor((cents || 0) / 100)}.${String((cents || 0) % 100).padStart(2, '0')}`;
    function rangeOf(month, period) {
      if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month) || Number(month.slice(0, 4)) < 1) return null;
      const year = Number(month.slice(0, 4)), m = Number(month.slice(5));
      const first = period === 'year' ? 1 : period === 'quarter' ? Math.floor((m - 1) / 3) * 3 + 1 : m;
      const last = first + (period === 'year' ? 11 : period === 'quarter' ? 2 : 0);
      const end = new Date(0);
      end.setUTCFullYear(year, last, 0);
      return { start: `${month.slice(0, 4)}-${String(first).padStart(2, '0')}-01`, end: `${month.slice(0, 4)}-${String(last).padStart(2, '0')}-${end.getUTCDate()}` };
    }
    function previousPeriodEnd(start) {
      const cutoff = new Date(`${start}T00:00:00Z`);
      cutoff.setUTCDate(cutoff.getUTCDate() - 1);
      return cutoff.toISOString().slice(0, 10);
    }
    function hasReconciliationSummary(summary) {
      return [summary.opening_balance_cents, summary.adjustment_cents, summary.closing_balance_cents].every(Number.isSafeInteger);
    }
    function summaryBalances(summary) {
      if (hasReconciliationSummary(summary)) return { opening: summary.opening_balance_cents, adjustments: summary.adjustment_cents, closing: summary.closing_balance_cents };
      const closing = summary.series.at(-1)?.cumulative_cents ?? summary.balance_cents;
      return { opening: closing - summary.balance_cents, adjustments: 0, closing };
    }
    function balanceCards(summary) {
      const dateRange = `${summary.start} – ${summary.end}`;
      return [
        { key: 'income', cents: summary.income_cents, caption: dateRange },
        { key: 'expense', cents: summary.expense_cents, caption: dateRange },
        { key: 'balance', cents: summary.balance_cents, caption: dateRange },
        { key: 'periodEndBalance', cents: summaryBalances(summary).opening, caption: previousPeriodEnd(summary.start) },
        { key: 'allBalance', cents: summary.all_balance_cents, captionKey: 'allDates' },
      ];
    }
    function balanceBridge(summary) {
      const { opening, adjustments, closing } = summaryBalances(summary);
      return [
        { key: 'periodEndBalance', cents: opening, caption: previousPeriodEnd(summary.start) },
        { key: 'normalNet', cents: summary.balance_cents, signed: true },
        { key: 'balanceAdjustments', cents: adjustments, signed: true },
        { key: 'closingBalance', cents: closing, caption: summary.end },
      ];
    }
    function reconciliationDate(range, today) {
      return range && range.end < today ? range.end : today;
    }
    function validReconciliationDate(date, today) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date.startsWith('0000-') || date > today) return false;
      const parsed = new Date(`${date}T00:00:00Z`);
      return Number.isFinite(+parsed) && parsed.toISOString().slice(0, 10) === date;
    }
    function signedCents(value, t) {
      const match = /^([+-]?)(\d+(?:\.\d{1,2})?)$/.exec(value.trim());
      if (!match) throw new Error(t('invalidAmount'));
      const cents = toCents(match[2], t, false);
      return match[1] === '-' && cents !== 0 ? -cents : cents;
    }
    function signedAmountText(cents) {
      return `${cents < 0 ? '-' : ''}${amountText(Math.abs(cents))}`;
    }
    const savingsActions = {
      deposit: ['depositSavings', 'depositSavingsHelp'], withdraw: ['withdrawSavings', 'withdrawSavingsHelp'],
      allocate: ['allocateSavings', 'allocateSavingsHelp'], release: ['releaseSavings', 'releaseSavingsHelp'],
    };
    function savingsLimit(savings, action, goal) {
      if (!savings) return 0;
      const cents = action === 'deposit' ? savings.depositable_cents : action === 'release' ? goal?.saved_cents : savings.unallocated_cents;
      return Math.max(0, Math.min(MAX_CENTS, cents ?? 0));
    }
    function checkedReconciliation(value, date, t) {
      if (value?.date !== date || !Number.isSafeInteger(value.book_balance_cents) || !Array.isArray(value.adjustments)) throw new Error(t('invalidResponse'));
      const snapshot = value.snapshot;
      if (snapshot === null ? value.difference_cents !== null : !snapshot || snapshot.date !== date ||
        !Number.isSafeInteger(snapshot.actual_cents) || !Number.isSafeInteger(snapshot.version) || snapshot.version < 1 ||
        !Number.isSafeInteger(value.difference_cents) || snapshot.actual_cents - value.book_balance_cents !== value.difference_cents) throw new Error(t('invalidResponse'));
      return value;
    }
    function snapshotArgs(view, date, form, t) {
      if (view?.date !== date) throw new Error(t('reconcileConflict'));
      return { date, actual_cents: signedCents(form.actual, t), note: form.note, expected_version: view.snapshot?.version ?? null };
    }
    function adjustmentDraft(view, date) {
      if (view?.date !== date || !view.snapshot || !view.difference_cents) return null;
      return { date, expected_version: view.snapshot.version, expected_book_balance_cents: view.book_balance_cents, difference_cents: view.difference_cents, actual_cents: view.snapshot.actual_cents };
    }
    function adjustmentArgs(draft, view, date, reason, t) {
      const current = adjustmentDraft(view, date);
      if (!current || current.date !== draft.date || current.expected_version !== draft.expected_version ||
        current.expected_book_balance_cents !== draft.expected_book_balance_cents || current.difference_cents !== draft.difference_cents) throw new Error(t('reconcileConflict'));
      const text = reason.trim();
      if (!text) throw new Error(t('requiredReason'));
      const { difference_cents, actual_cents, ...expected } = draft;
      return { ...expected, reason: text };
    }
    function budgetCategoryRows(amounts = {}, spending = {}, locale) {
      const rows = new Map(Object.entries(amounts).map(([name, limit]) => [name, { name, limit, spent: 0 }]));
      for (const [name, spent] of Object.entries(spending)) {
        const row = rows.get(name) ?? { name, limit: 0 };
        rows.set(name, { ...row, spent });
      }
      return [...rows.values()]
        .filter(({ limit, spent }) => limit > 0 || spent > 0)
        .map((row) => ({ ...row, remaining: row.limit - row.spent }))
        .sort((a, b) => Number(b.remaining < 0) - Number(a.remaining < 0) ||
          (a.remaining < 0 ? a.remaining - b.remaining : 0) || a.name.localeCompare(b.name, locale));
    }
    function deleteErrorKey(error) {
      if (error.reason === 'FUNDED_GOAL') return 'fundedGoalDelete';
      if (error.reason === 'LINKED_ENTRY') return 'linkedEntry';
      if (error.code === 'INSUFFICIENT_AVAILABLE') return 'deleteBlocked';
      if (error.code === 'CONFLICT' || error.code === 'NOT_FOUND') return 'deleteStale';
      return null;
    }
    function consumeQueuedEntry({ queued, ready, editor, savingsEditor, confirmDelete, entryPreview, discard }, open, clear) {
      if (!queued || !ready || editor || savingsEditor || confirmDelete || entryPreview || discard) return;
      if (open('entries')) clear();
    }
    async function call(action, args, t, signal) {
      const response = await fetch('/api/personal-ledger', {
        method: 'POST', credentials: 'same-origin', signal,
        headers: { 'Content-Type': 'application/json', 'X-DSH-Ledger-UI': '1' },
        body: JSON.stringify({ action, args: args || {} }),
      });
      const envelope = await response.json().catch(() => { throw new Error(t('invalidResponse')); });
      if (!response.ok || envelope.ok !== true) {
        const error = new Error(envelope.error && envelope.error.message || t('requestFailed'));
        error.code = envelope.error && envelope.error.code;
        error.reason = envelope.error?.reason;
        throw error;
      }
      return envelope.value;
    }
    function WalletIcon({ size = 22 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true },
        h('path', { d: 'M4 7V6a2 2 0 0 1 2-2h13v16H6a2 2 0 0 1-2-2V7Zm0 0h15M19 11h-5v5h5' }),
        h('path', { d: 'M16 13.5h.01' }));
    }
    function Modal({ title, children, onClose, busy, t }) {
      const root = React.useRef(null);
      const latest = React.useRef({ busy, onClose });
      latest.current = { busy, onClose };
      React.useEffect(() => {
        const previous = document.activeElement;
        const element = root.current;
        const focusable = () => [...element.querySelectorAll('button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex="0"]')];
        (element.querySelector('[data-modal-initial]') || focusable()[0] || element).focus();
        function keydown(event) {
          if (event.key === 'Escape' && !latest.current.busy) { event.preventDefault(); latest.current.onClose(); }
          if (event.key === 'Tab') {
            const nodes = focusable(), first = nodes[0], last = nodes[nodes.length - 1];
            if (!first) { event.preventDefault(); return; }
            if (event.shiftKey && (document.activeElement === first || document.activeElement === element)) { event.preventDefault(); last.focus(); }
            else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
          }
        }
        element.addEventListener('keydown', keydown);
        return () => { element.removeEventListener('keydown', keydown); if (previous && previous.isConnected) previous.focus(); };
      }, []);
      return h('div', { className: 'pl-modal-backdrop' }, h('section', { ref: root, className: 'pl-modal', role: 'dialog', 'aria-modal': true, 'aria-label': title, tabIndex: -1 },
        h('header', { className: 'pl-line' }, h('h2', null, title), h('button', { type: 'button', onClick: onClose, disabled: busy, 'aria-label': t('close') }, t('close'))), children));
    }
    function ReconciliationPanel({ initialDate, today, busy, acquireMutation, onAdjustment, drafts, money, t }) {
      const [date, setDate] = React.useState(initialDate);
      const [revision, setRevision] = React.useState(0);
      const [view, setView] = React.useState(null);
      const [readError, setReadError] = React.useState('');
      const [writeError, setWriteError] = React.useState('');
      const [notice, setNotice] = React.useState(null);
      const [form, setForm] = React.useState({ actual: '', note: '' });
      const formRef = React.useRef(form);
      const [confirmation, setConfirmation] = React.useState(null);
      const [reason, setReason] = React.useState('');
      const currentDate = React.useRef(initialDate);
      const dateInput = React.useRef(null);
      const returnFocusToDate = React.useRef(false);
      const currentView = React.useRef(null);
      const pendingRead = React.useRef(null);
      const pendingWrite = React.useRef(false);
      const mounted = React.useRef(false);
      const retry = React.useRef(null);
      const isDateValid = validReconciliationDate(date, today);
      const signedMoney = (value) => money(value, 'exceptZero');
      function acceptView(value) {
        currentView.current = value;
        setView(value);
        const next = drafts.get(value.date) || snapshotForm(value);
        formRef.current = next;
        setForm(next);
      }
      function clearRead() {
        pendingRead.current?.abort();
        currentView.current = null;
        setView(null);
        setReadError('');
      }
      function changeDate(next) {
        if (busy || pendingWrite.current || next === currentDate.current) return;
        currentDate.current = next;
        clearRead();
        setConfirmation(null); setReason(''); setNotice(null); setWriteError('');
        setDate(next);
      }
      function reload() {
        clearRead();
        setRevision(value => value + 1);
      }
      React.useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);
      React.useEffect(() => {
        if (!isDateValid) return;
        const controller = new AbortController();
        pendingRead.current = controller;
        call('reconcile', { date }, t, controller.signal)
          .then(value => {
            if (!controller.signal.aborted && currentDate.current === date) acceptView(checkedReconciliation(value, date, t));
          })
          .catch(error => { if (!controller.signal.aborted && currentDate.current === date) setReadError(error.message); });
        return () => controller.abort();
      }, [date, isDateValid, revision]);
      React.useEffect(() => {
        if (busy || confirmation || !returnFocusToDate.current) return;
        returnFocusToDate.current = false;
        dateInput.current?.focus();
      }, [busy, confirmation]);
      async function write(action, args) {
        if (pendingWrite.current || args.date !== currentDate.current || currentView.current !== view) return;
        const release = acquireMutation();
        if (!release) return;
        pendingWrite.current = true;
        setWriteError(''); setNotice(null);
        try {
          const signature = JSON.stringify([action, args]);
          if (retry.current?.signature !== signature) retry.current = { signature, key: crypto.randomUUID() };
          const value = checkedReconciliation(await call(action, { ...args, idempotency_key: retry.current.key }, t), args.date, t);
          retry.current = null;
          if (!mounted.current || currentDate.current !== args.date) return;
          if (action === 'save_balance_snapshot') drafts.delete(args.date);
          acceptView(value);
          if (action === 'apply_balance_adjustment') {
            returnFocusToDate.current = true;
            setConfirmation(null); setReason(''); setNotice('adjustmentSaved'); onAdjustment();
          } else setNotice('snapshotSaved');
        } catch (error) {
          if (!mounted.current || currentDate.current !== args.date) return;
          if (error.code === 'CONFLICT') {
            retry.current = null;
            if (confirmation) returnFocusToDate.current = true;
            setConfirmation(null); setReason(''); setWriteError(t('reconcileConflict')); reload();
          } else setWriteError(`${t('requestFailed')}: ${error.message}`);
        } finally { pendingWrite.current = false; release(); }
      }
      function saveSnapshot(event) {
        event.preventDefault();
        if (busy || pendingWrite.current || !isDateValid || !view || view.date !== date || currentDate.current !== date || !dirty) return;
        try { void write('save_balance_snapshot', snapshotArgs(view, date, form, t)); }
        catch (error) { setWriteError(error.message); }
      }
      function applyAdjustment(event) {
        event.preventDefault();
        if (busy || pendingWrite.current || !isDateValid || !confirmation || dirty || currentDate.current !== date) return;
        try { void write('apply_balance_adjustment', adjustmentArgs(confirmation, currentView.current, date, reason, t)); }
        catch (error) { setWriteError(error.message); }
      }
      function updateForm(name, value) {
        if (busy || pendingWrite.current) return;
        const next = { ...formRef.current, [name]: value };
        const baseline = snapshotForm(view);
        if (next.actual === baseline.actual && next.note === baseline.note) drafts.delete(date);
        else drafts.set(date, next);
        formRef.current = next;
        setForm(next);
        setWriteError(''); setNotice(null);
      }
      function snapshotForm(value) {
        return { actual: value.snapshot ? signedAmountText(value.snapshot.actual_cents) : '', note: value.snapshot?.note || '' };
      }
      const baseline = view ? snapshotForm(view) : null;
      const dirty = !!baseline && (form.actual !== baseline.actual || form.note !== baseline.note);
      const candidate = adjustmentDraft(view, date);
      const errorNotice = (message) => message ? h('p', { className: 'pl-notice pl-error', role: 'alert' }, message) : null;
      const detailRows = (rows) => h('dl', { className: 'pl-entry-preview' }, rows.map(([key, text]) => h('div', { key, className: 'pl-row' }, h('dt', null, t(key)), h('dd', { className: 'pl-money' }, text))));
      const button = (key, onClick, props = {}) => h('button', { type: 'button', disabled: busy, onClick, ...props }, t(key));
      const input = (key, value, onChange, props) => h('label', { className: 'pl-field' }, h('span', null, t(key)), h('input', { ...props, value, disabled: busy, onChange: event => onChange(event.target.value) }));
      const difference = view?.difference_cents;
      const status = !view?.snapshot ? 'unrecorded' : difference === 0 ? 'matched' : 'mismatch';
      const statusLabel = status === 'unrecorded' ? 'noSnapshot' : status === 'matched' ? 'balancesMatch' : 'reconcileMismatch';
      const metrics = view && [
        ['bookBalance', money(view.book_balance_cents)],
        ['actualBalance', view.snapshot ? money(view.snapshot.actual_cents) : '—'],
        ['difference', difference === null ? '—' : signedMoney(difference)],
      ];
      return h(React.Fragment, null,
        h('section', { className: 'pl-card pl-recon-summary' },
          h('div', { className: 'pl-recon-head' },
            h('div', null, h('h2', null, t('reconciliation')), h('p', { className: 'pl-muted' }, t('reconciliationIntro'))),
            h('div', { className: 'pl-recon-date' },
              input('reconcileDate', date, changeDate, { ref: dateInput, type: 'date', max: today, required: true }),
              date !== today ? button('reconcileToday', () => changeDate(today)) : null,
              button(readError ? 'retry' : 'refresh', () => { setNotice(null); setWriteError(''); reload(); }, { disabled: busy || !isDateValid }))),
          !isDateValid ? errorNotice(t('reconcileDateHelp')) : null,
          errorNotice(readError), !view && !confirmation ? errorNotice(writeError) : null,
          isDateValid && !view && !readError ? h('p', { role: 'status' }, t('loading')) : null,
          metrics ? h(React.Fragment, null,
            h('dl', { className: 'pl-recon-metrics' }, metrics.map(([key, value]) =>
              h('div', { key, className: 'pl-recon-metric', 'data-state': key === 'difference' ? status : undefined },
                h('dt', null, t(key)), h('dd', { className: 'pl-money' }, value)))),
            h('div', { className: 'pl-recon-foot' },
              h('div', { role: 'status', className: 'pl-recon-status', 'data-state': status }, t(statusLabel)),
              candidate ? h('div', { className: 'pl-actions' }, dirty ? h('small', null, t('saveBeforeAdjustment')) : null,
                button('reviewAdjustment', () => {
                  if (pendingWrite.current || dirty || currentView.current !== view || currentDate.current !== date) return;
                  setWriteError(''); setReason(''); setConfirmation(candidate);
                }, { disabled: busy || dirty })) : null)) : null),
        notice === 'adjustmentSaved' ? h('p', { className: 'pl-notice pl-success', role: 'status' }, t(notice)) : null,
        view ? h('div', { className: 'pl-recon-work' },
          h('section', { className: 'pl-card pl-recon-snapshot' }, h('h2', null, t('snapshot')),
            h('p', { className: 'pl-muted' }, t('snapshotHelp')), h('p', { className: 'pl-muted' }, t(date === today ? 'snapshotToday' : 'snapshotPast')),
            h('form', { className: 'pl-form', onSubmit: saveSnapshot },
              input('snapshotAmount', form.actual, value => updateForm('actual', value), { required: true }),
              input('note', form.note, value => updateForm('note', value), { maxLength: 2000 }),
              dirty ? h('small', null, t('snapshotDraft')) : null,
              notice === 'snapshotSaved' ? h('p', { className: 'pl-notice pl-success', role: 'status' }, t(notice)) : null,
              !confirmation ? errorNotice(writeError) : null,
              h('div', { className: 'pl-actions' }, h('button', { type: 'submit', className: 'pl-primary', disabled: busy || !dirty }, t(busy && !confirmation ? 'saving' : 'saveSnapshot'))))),
          h('section', { className: 'pl-card pl-recon-history' },
            h('div', { className: 'pl-recon-history-head' }, h('h2', null, t('adjustmentHistory')), h('span', { className: 'pl-recon-count', 'aria-label': `${t('count')}: ${view.adjustments.length}` }, view.adjustments.length)),
            h('p', { className: 'pl-muted' }, t('adjustmentHistoryHelp')),
            view.adjustments.length ? h('ul', { className: 'pl-recon-list' }, view.adjustments.map(row => h('li', { key: row.id, className: 'pl-recon-record' },
              h('div', { className: 'pl-row-copy' }, h('time', { dateTime: row.date }, row.date), h('strong', null, row.reason)),
              h('strong', { className: 'pl-money' }, signedMoney(row.amount_cents))))) : h('div', { className: 'pl-empty' }, t('noAdjustments')))) : null,
        confirmation ? h(Modal, { title: t('confirmAdjustment'), onClose: () => { if (!pendingWrite.current) { setConfirmation(null); setWriteError(''); } }, busy, t },
          h('form', { className: 'pl-form', onSubmit: applyAdjustment }, h('p', { className: 'pl-muted' }, t('adjustmentHelp')),
            detailRows([['reconcileDate', confirmation.date], ['bookBalance', money(confirmation.expected_book_balance_cents)],
              ['actualBalance', money(confirmation.actual_cents)], ['adjustmentAmount', signedMoney(confirmation.difference_cents)],
              ['adjustedBalance', money(confirmation.expected_book_balance_cents + confirmation.difference_cents)]]),
            h('label', { className: 'pl-field' }, h('span', null, t('adjustmentReason')), h('textarea', { value: reason, disabled: busy, required: true, maxLength: 2000, onChange: event => { setReason(event.target.value); setWriteError(''); } })),
            errorNotice(writeError), h('div', { className: 'pl-actions' },
              h('button', { type: 'submit', className: 'pl-primary', disabled: busy || !reason.trim() }, t(busy ? 'saving' : 'confirmAdjustment')),
              button('cancel', () => { setConfirmation(null); setWriteError(''); })))) : null);
    }
    const css = `
/* Personal workspace — ledger scope */
.pl-root{height:100%;min-height:0;box-sizing:border-box;overflow:auto;padding:calc(var(--dsh-frame-top-clearance,0px) + 22px) clamp(18px,3.2vw,44px) 52px;background:radial-gradient(1100px 380px at 112% -160px,color-mix(in srgb,var(--dsw-alias-state-business-primary) 8%,transparent),transparent 70%),var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit;font-size:14px;line-height:1.55}
.pl-root *{box-sizing:border-box}
.pl-shell{max-width:1180px;margin:auto}
.pl-root h1{font-size:clamp(26px,2.4vw,32px);line-height:1.18;font-weight:600;letter-spacing:-.02em;margin:0}
.pl-root h2{font-size:19px;line-height:1.3;font-weight:600;letter-spacing:-.01em;margin:0 0 14px}
.pl-root h3{font-size:15px;font-weight:600;margin:0}
.pl-root p{margin:6px 0 12px}
.pl-muted,.pl-root small{color:var(--dsw-alias-label-secondary);font-size:12.5px;line-height:1.6}
.pl-muted{margin:0}
.pl-line{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.pl-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.pl-root button,.pl-root input,.pl-root select,.pl-root textarea{font:inherit;color:var(--dsw-alias-label-primary);border:1px solid var(--dsw-alias-border-l2);border-radius:10px;background:var(--dsw-alias-bg-layer-1);padding:7px 12px;max-width:100%;transition:background .16s,border-color .16s,box-shadow .16s,color .16s,transform .08s}
.pl-root button{cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:34px}
.pl-root button:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover);border-color:var(--dsw-alias-border-l3)}
.pl-root button:active:not(:disabled){transform:translateY(1px)}
.pl-root button:disabled{opacity:.45;cursor:not-allowed}
.pl-root :focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:2px}
.pl-root input:not([type=checkbox]),.pl-root select,.pl-root textarea{min-height:38px;background:var(--dsw-alias-bg-layer-1)}
.pl-root input:not([type=checkbox]):hover,.pl-root select:hover,.pl-root textarea:hover{border-color:var(--dsw-alias-border-l3)}
.pl-root input:not([type=checkbox]):focus,.pl-root select:focus,.pl-root textarea:focus{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:1px;border-color:var(--dsw-alias-state-business-primary);box-shadow:0 0 0 4px color-mix(in srgb,var(--dsw-alias-state-business-primary) 14%,transparent)}
.pl-root input[type=checkbox]{width:16px;height:16px;accent-color:var(--dsw-alias-state-business-primary);margin:0;padding:0}
.pl-root .pl-primary{background:var(--dsw-alias-brand-primary);border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-label-primary-foreground);font-weight:600;box-shadow:0 10px 22px -16px color-mix(in srgb,var(--dsw-alias-brand-primary) 65%,transparent)}
.pl-root .pl-primary:hover:not(:disabled){background:var(--dsw-alias-button-primary-hover);border-color:var(--dsw-alias-button-primary-hover);color:var(--dsw-alias-label-primary-foreground)}
.pl-root .pl-danger{color:var(--dsw-alias-state-error-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 32%,var(--dsw-alias-border-l2))}
.pl-root .pl-danger:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover-danger)}
.pl-tabs{display:inline-flex;gap:3px;flex-wrap:wrap;margin:0 0 20px;padding:4px;border:1px solid var(--dsw-alias-border-l2);border-radius:12px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 4%,transparent)}
.pl-tabs button{border:0;background:transparent;border-radius:9px;min-height:30px;padding:5px 14px;color:var(--dsw-alias-label-secondary);font-size:13px;box-shadow:none}
.pl-tabs button:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.pl-tabs button[aria-selected=true]{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font-weight:600;box-shadow:inset 0 0 0 1px var(--dsw-alias-border-l3),0 1px 2px rgb(16 24 40 / 10%)}
.pl-toolbar{display:flex;gap:12px;align-items:end;flex-wrap:wrap;margin-bottom:16px;padding:14px;border:1px solid var(--dsw-alias-border-l2);border-radius:12px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 4%,transparent)}
.pl-field{display:grid;gap:7px;font-size:13px;min-width:0}
.pl-field>span{color:var(--dsw-alias-label-secondary);font-size:12px;font-weight:500}
.pl-field textarea{min-height:100px;resize:vertical}
.pl-toolbar .pl-field{min-width:150px}
.pl-period-range{flex:1 1 100%;font-size:12px;color:var(--dsw-alias-label-secondary);line-height:1.5;font-variant-numeric:tabular-nums}
.pl-card{padding:18px;border:1px solid var(--dsw-alias-border-l2);border-radius:16px;background:var(--dsw-alias-bg-layer-1);margin-bottom:16px;box-shadow:0 1px 2px rgb(16 24 40 / 5%),0 10px 24px -16px rgb(16 24 40 / 22%)}
.pl-card .pl-card{background:color-mix(in srgb,var(--dsw-alias-label-primary) 3%,transparent);box-shadow:none;border-color:var(--dsw-alias-border-l1);padding:16px;margin:12px 0}
.pl-totals{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-bottom:18px}
.pl-total{display:grid;gap:4px;padding:16px 18px;border:1px solid var(--dsw-alias-border-l2);border-radius:12px;background:linear-gradient(165deg,color-mix(in srgb,var(--dsw-alias-state-business-primary) 9%,var(--dsw-alias-bg-layer-1)),var(--dsw-alias-bg-layer-1) 58%);box-shadow:0 1px 2px rgb(16 24 40 / 4%);position:relative;overflow:hidden}
.pl-total::before{content:'';position:absolute;left:0;right:0;top:0;height:2px;background:linear-gradient(90deg,var(--dsw-alias-state-business-primary),transparent)}
.pl-total:nth-child(1)::before{background:linear-gradient(90deg,var(--dsw-alias-state-success-primary),transparent)}
.pl-total:nth-child(2)::before{background:linear-gradient(90deg,var(--dsw-alias-state-warn-primary),transparent)}
.pl-total>span{font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);font-weight:500}
.pl-total strong{font-size:clamp(20px,3.2vw,26px);line-height:1.2;white-space:nowrap;overflow-wrap:normal;font-variant-numeric:tabular-nums;letter-spacing:-.02em;font-weight:600}
.pl-total small{font-size:11.5px;color:var(--dsw-alias-label-secondary)}
.pl-income{color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 55%,var(--dsw-alias-label-primary))}
.pl-expense{color:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 55%,var(--dsw-alias-label-primary))}
.pl-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.pl-grid>.pl-card{margin:0}
.pl-list{display:grid;gap:2px}
.pl-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:11px 10px;border-radius:10px;border-bottom:1px solid var(--dsw-alias-border-l1);transition:background .14s}
.pl-row:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 3%,transparent)}
.pl-row:last-child{border-bottom:0}
.pl-row-copy{min-width:0;flex:1;overflow-wrap:anywhere}
.pl-row-copy strong{font-size:13.5px;font-weight:600}
.pl-row-copy small{display:block;font-size:11.5px}
.pl-row-copy span{display:block;font-size:12.5px;color:var(--dsw-alias-label-secondary);margin-top:2px}
.pl-money{font-variant-numeric:tabular-nums;white-space:nowrap;font-weight:600}
.pl-empty{padding:34px 12px;text-align:center;color:var(--dsw-alias-label-secondary);border:1px dashed var(--dsw-alias-border-l2);border-radius:14px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 2%,transparent)}
.pl-notice{position:relative;padding:12px 14px 12px 16px;border:1px solid color-mix(in srgb,var(--dsw-alias-state-business-primary) 18%,var(--dsw-alias-border-l1));border-radius:12px;margin-bottom:12px;overflow-wrap:anywhere;background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 6%,transparent)}
.pl-notice::before{content:'';position:absolute;left:0;top:10px;bottom:10px;width:3px;border-radius:99px;background:var(--dsw-alias-state-business-primary)}
.pl-notice.pl-error{border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 26%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 7%,transparent)}
.pl-notice.pl-error::before{background:var(--dsw-alias-state-error-primary)}
.pl-notice.pl-success{border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 26%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 7%,transparent)}
.pl-notice.pl-success::before{background:var(--dsw-alias-state-success-primary)}
.pl-error{color:var(--dsw-alias-state-error-primary)}
.pl-success{color:var(--dsw-alias-state-success-primary)}
.pl-root progress{display:block;width:100%;height:8px;margin:10px 0;appearance:none;border:0;border-radius:999px;overflow:hidden;background:color-mix(in srgb,var(--dsw-alias-label-primary) 8%,transparent)}
.pl-root progress::-webkit-progress-bar{background:color-mix(in srgb,var(--dsw-alias-label-primary) 8%,transparent);border-radius:999px}
.pl-root progress::-webkit-progress-value{background:linear-gradient(90deg,var(--dsw-alias-state-business-primary),color-mix(in srgb,var(--dsw-alias-state-business-primary) 55%,var(--dsw-alias-state-success-primary)));border-radius:999px}
.pl-root progress::-moz-progress-bar{background:var(--dsw-alias-state-business-primary);border-radius:999px}
.pl-table-wrap{overflow:auto}
.pl-root table{width:100%;border-collapse:separate;border-spacing:0;text-align:left;font-size:13px}
.pl-root th,.pl-root td{padding:10px 12px;border-bottom:1px solid var(--dsw-alias-border-l1);white-space:nowrap}
.pl-root th{color:var(--dsw-alias-label-secondary);font-size:11.5px;font-weight:500;letter-spacing:.05em;text-transform:uppercase;background:color-mix(in srgb,var(--dsw-alias-label-primary) 3%,transparent)}
.pl-root tbody tr:hover td{background:color-mix(in srgb,var(--dsw-alias-label-primary) 3%,transparent)}
.pl-root td:first-child{font-weight:500}
.pl-form{display:grid;gap:16px}
.pl-form-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.pl-check{display:flex;gap:8px;align-items:center;min-height:32px;padding-block:2px;font-size:13px;cursor:pointer}
.pl-root .pl-check input{width:16px;height:16px}
.pl-import-input{display:block;margin:12px 0}
.pl-report{white-space:pre-wrap;overflow-wrap:anywhere;font:12px/1.6 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;max-height:220px;overflow:auto;padding:12px;border-radius:10px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 4%,transparent);border:1px solid var(--dsw-alias-border-l1)}
.pl-modal-backdrop{position:fixed;inset:0;z-index:1000;background:var(--dsw-alias-bg-mask-3);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:18px}
.pl-modal{background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l2);border-radius:16px;padding:22px;width:min(660px,100%);max-height:90vh;overflow:auto;box-shadow:0 32px 80px rgb(0 0 0 / 32%)}
.pl-modal>header{margin-bottom:18px;padding-bottom:14px;border-bottom:1px solid var(--dsw-alias-border-l1)}
.pl-modal>header h2{margin:0;font-size:18px}
.pl-modal>header button{flex:none}
.pl-entry-preview{margin:0}
.pl-entry-preview dd{margin:0;min-width:0;overflow-wrap:anywhere;white-space:pre-wrap}
.pl-chart{width:100%;height:auto;display:block;margin:6px 0;overflow:visible}
.pl-chart text{fill:var(--dsw-alias-label-secondary);font-size:13px}
.pl-chart line{stroke:var(--dsw-alias-border-l1)}
.pl-chart rect{rx:3px;transition:opacity .14s}
.pl-chart rect:hover{opacity:.82}
.pl-root [role=status]{color:var(--dsw-alias-label-secondary);font-size:13px}
.pl-recon-head,.pl-recon-foot,.pl-recon-history-head{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px}
.pl-recon-head h2,.pl-recon-history-head h2{margin:0}
.pl-recon-head p{margin:3px 0 0}
.pl-recon-date{display:flex;align-items:flex-end;flex-wrap:wrap;gap:8px}
.pl-recon-date input,.pl-recon-date button{min-height:38px}
.pl-recon-metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,15rem),1fr));gap:10px;margin:18px 0 12px}
.pl-recon-metric{min-width:0;padding:13px 15px;border:1px solid var(--dsw-alias-border-l1);border-radius:12px;background:var(--dsw-alias-bg-layer-2)}
.pl-recon-metric dt{font-size:12px;color:var(--dsw-alias-label-secondary)}
.pl-root .pl-recon-metric dd{margin:4px 0 0;font-size:clamp(1.2rem,2.35vw,1.9rem);font-weight:650;line-height:1.25;white-space:normal;overflow-wrap:anywhere}
.pl-recon-metric[data-state=matched]{border-color:var(--dsw-alias-state-success-primary)}
.pl-recon-metric[data-state=mismatch]{border-color:var(--dsw-alias-state-warn-primary)}
.pl-recon-foot{min-height:38px}
.pl-root .pl-recon-status,.pl-recon-count{font-size:12px;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-2);padding:4px 8px;border:1px solid var(--dsw-alias-border-l2);border-radius:8px}
.pl-recon-status[data-state=matched]{border-inline-start:3px solid var(--dsw-alias-state-success-primary)}
.pl-recon-status[data-state=mismatch]{border-inline-start:3px solid var(--dsw-alias-state-warn-primary)}
.pl-recon-work{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,22rem),1fr));align-items:start;gap:0 16px}
.pl-recon-work>*{min-width:0}
.pl-recon-snapshot .pl-form{margin-top:14px}
.pl-recon-list{list-style:none;padding:0;margin:12px 0 0}
.pl-recon-record{display:flex;align-items:flex-start;justify-content:space-between;gap:6px 12px;flex-wrap:wrap;padding:9px 0;border-top:1px solid var(--dsw-alias-border-l1)}
.pl-recon-record time{color:var(--dsw-alias-label-secondary);font-size:12px;font-variant-numeric:tabular-nums}
.pl-recon-record .pl-row-copy{display:grid;min-width:min(100%,11rem);overflow-wrap:anywhere}
.pl-root .pl-recon-record>.pl-money{max-width:100%;white-space:normal;overflow-wrap:anywhere}
@media(max-width:820px){.pl-totals{grid-template-columns:repeat(2,minmax(0,1fr))}.pl-grid{grid-template-columns:1fr}.pl-row{flex-wrap:wrap}.pl-row-copy{flex-basis:55%}.pl-form-grid{grid-template-columns:1fr}.pl-root{padding-inline:16px}.pl-toolbar{gap:8px}.pl-toolbar .pl-field{flex:1 1 140px}.pl-tabs button{padding:6px 10px}}
@media(max-width:560px){.pl-totals{grid-template-columns:1fr 1fr;gap:8px}.pl-total{padding:13px 14px}.pl-total strong{font-size:21px}.pl-card{padding:14px}.pl-tabs{width:100%}.pl-tabs button{flex:1}.pl-root input,.pl-root select,.pl-root textarea{font-size:16px}}

.pl-savings-goal h3,.pl-savings-goal p{overflow-wrap:anywhere}
.pl-root .pl-savings [role=status].pl-error{color:var(--dsw-alias-state-error-primary)}
/* Card header alignment */
.pl-line>h2{margin-bottom:0}

@media (pointer:coarse){.pl-root input:not([type=checkbox]),.pl-root select,.pl-root textarea{font-size:16px}}
@media (prefers-reduced-motion:reduce){.pl-root *,.pl-root *::before,.pl-root *::after{transition:none!important;transform:none!important}}
@media (hover:none){.pl-row:hover{background:transparent}.pl-root tbody tr:hover td{background:transparent}}
` + workspaceCss;
    function Panel({ locale, t }) {
      const localeSnapshot = React.useSyncExternalStore((fn) => locale.subscribe(fn), () => locale.getSnapshot());
      const money = (value, signDisplay = 'auto') => new Intl.NumberFormat(localeSnapshot.active, { style: 'currency', currency: 'CNY', signDisplay }).format((value || 0) / 100);
      const initialMonth = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit' }).format(new Date());
      const [tab, setTab] = React.useState('overview');
      const subscriptionsActive = tab === 'subscriptions';
      const reconciliationActive = tab === 'reconciliation';
      const reconcileTab = React.useRef(null);
      const planningTab = React.useRef(null);
      const reconciliationDrafts = React.useRef(new Map());
      const [subscriptionsVisited, setSubscriptionsVisited] = React.useState(false);
      const [createQueued, setCreateQueued] = React.useState(false);
      const [subscriptionIntent, setSubscriptionIntent] = React.useState(null);
      const showTab = next => {
        if (next === 'subscriptions') setSubscriptionsVisited(true);
        setTab(next);
      };
      React.useEffect(() => {
        if (typeof workspaceNavigation === 'undefined') return;
        const panel = 'personal-ledger';
        const receive = () => {
          const intent = workspaceNavigation.take(panel);
          if (intent?.create === true) { setCreateQueued(true); return; }
          if (!Subscriptions || intent?.area !== 'subscriptions' || !['personal', 'work'].includes(intent.scope)) return;
          setSubscriptionIntent(intent);
          setSubscriptionsVisited(true);
          setTab('subscriptions');
        };
        const stop = workspaceNavigation.subscribe(panel, receive);
        receive();
        return stop;
      }, []);
      const [month, setMonth] = React.useState(initialMonth);
      const [period, setPeriod] = React.useState('month');
      const [yearInput, setYearInput] = React.useState(initialMonth.slice(0,4));
      const [revision, setRevision] = React.useState(0);
      const [data, setData] = React.useState(null);
      const [loading, setLoading] = React.useState(true);
      const [loadError, setLoadError] = React.useState('');
      const [notice, setNotice] = React.useState(null);
      const [entryPreview, setEntryPreview] = React.useState(null);
      const viewSavedEntryButton = React.useRef(null);
      const focusedNotice = React.useRef(null);
      const savedEntryStatusId = React.useId();
      const [busy, setBusy] = React.useState(false);
      React.useEffect(() => {
        if (!busy && notice?.entry && focusedNotice.current !== notice && viewSavedEntryButton.current) {
          focusedNotice.current = notice;
          viewSavedEntryButton.current.focus();
        }
      }, [busy, notice]);
      const busyRef = React.useRef(false);
      const mounted = React.useRef(true);
      const downloads = React.useRef(new Map());
      const [filters, setFilters] = React.useState({ type: '', category: '', query: '' });
      const [draftFilters, setDraftFilters] = React.useState(filters);
      const [offset, setOffset] = React.useState(0);
      const [entries, setEntries] = React.useState({ items: [], total: 0 });
      const [queryLoading, setQueryLoading] = React.useState(false);
      const [queryError, setQueryError] = React.useState('');
      const [editor, setEditor] = React.useState(null);
      const [savingsEditor, setSavingsEditor] = React.useState(null);
      const savingsRequest = React.useRef(null);
      const savingsLimitId = React.useId();
      const savingsErrorId = React.useId();
      React.useEffect(() => {
        if (!busy && notice?.key === 'savingsMoved') planningTab.current?.focus();
      }, [busy, notice]);
      const [confirmDelete, setConfirmDelete] = React.useState(null);
      const [discard, setDiscard] = React.useState(false);
      const [formError, setFormError] = React.useState('');
      const [importState, setImportState] = React.useState(null);
      const [optionsForm, setOptionsForm] = React.useState(null);
      const optionsKey = React.useRef(null);
      const optionsDirty = React.useRef(false);
      const range = rangeOf(month, period);
      const monthValue = Number(month.slice(5,7)), quarterValue = Math.floor((monthValue-1)/3)+1;
      const applyYear = (value) => { setYearInput(value); if (!/^\d{4}$/.test(value)) return; const year = Number(value); if (year < 1 || year > 9999) return; setMonth(`${value}-${month.slice(5,7)}`); };
      const commitYear = () => { const digits = String(yearInput).trim(); if (!/^\d{1,4}$/.test(digits) || Number(digits) < 1) { setYearInput(month.slice(0,4)); return; } const value = digits.padStart(4,'0'); setYearInput(value); if (value !== month.slice(0,4)) setMonth(`${value}-${month.slice(5,7)}`); };
      const setQuarter = (value) => { const q = Number(value); if (!Number.isInteger(q) || q < 1 || q > 4) return; const current = Number(month.slice(5,7)); const within = current >= (q-1)*3+1 && current <= q*3 ? current : (q-1)*3+1; setMonth(`${month.slice(0,4)}-${String(within).padStart(2,'0')}`); };
      const yearLabel = range ? new Intl.DateTimeFormat(localeSnapshot.active, { year: 'numeric', timeZone: 'UTC' }).format(new Date(`${month.slice(0,4)}-01-01T00:00:00Z`)) : '';
      const periodTitle = !range ? '' : period === 'year' ? yearLabel : period === 'quarter' ? `${yearLabel} · ${t('q'+quarterValue)}` : new Intl.DateTimeFormat(localeSnapshot.active, { year: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(`${month}-01T00:00:00Z`));
      React.useEffect(() => { mounted.current = true; return () => { mounted.current = false; for (const [url, timer] of downloads.current) { clearTimeout(timer); URL.revokeObjectURL(url); } downloads.current.clear(); }; }, []);
      React.useEffect(() => {
        const controller = new AbortController();
        if (!range) { setLoadError(t('invalidMonth')); setLoading(false); return () => controller.abort(); }
        setLoading(true); setLoadError('');
        Promise.all([call('options', {}, t, controller.signal), call('summary', range, t, controller.signal), call('planning', {}, t, controller.signal)])
          .then(([options, summary, planning]) => { if (!controller.signal.aborted) setData({ options, summary, planning }); })
          .catch((error) => { if (!controller.signal.aborted) setLoadError(error.message); })
          .finally(() => { if (!controller.signal.aborted) setLoading(false); });
        return () => controller.abort();
      }, [month, period, revision]);
      React.useEffect(() => {
        if (!range || !data) return;
        const controller = new AbortController();
        setQueryLoading(true); setQueryError('');
        call('query', { ...range, ...filters, offset, limit: LIMIT }, t, controller.signal)
          .then((value) => { if (!controller.signal.aborted) setEntries(value); })
          .catch((error) => { if (!controller.signal.aborted) setQueryError(error.message); })
          .finally(() => { if (!controller.signal.aborted) setQueryLoading(false); });
        return () => controller.abort();
      }, [month, period, filters, offset, revision, !!data]);
      React.useEffect(() => { setOffset(0); }, [month, period]);
      React.useEffect(() => { setYearInput(month.slice(0,4)); }, [month, period]);
      React.useEffect(() => {
        if (data && !optionsDirty.current) {
          setOptionsForm({ income: data.options.income_categories.join('\n'), expense: data.options.expense_categories.join('\n'), alerts: !!data.options.budget_alerts, version: data.options.version });
          optionsKey.current = crypto.randomUUID();
        }
      }, [data]);
      const button = (key, onClick, props) => h('button', { type: 'button', onClick, disabled: busy, ...props }, t(key));
      const field = (key, value, onChange, props = {}) => h('label', { className: 'pl-field' }, h('span', null, t(key)), h('input', { value: value == null ? '' : value, onChange: (event) => onChange(event.target.value), disabled: busy, ...props }));
      const select = (key, value, onChange, choices) => h('label', { className: 'pl-field' }, h('span', null, t(key)), h('select', { value, onChange: (event) => onChange(event.target.value), disabled: busy }, choices.map(([v, label]) => h('option', { value: v, key: v }, label))));
      const empty = () => h('div', { className: 'pl-empty' }, t('empty'));
      const refresh = () => setRevision((value) => value + 1);
      function acquireMutation() {
        if (busyRef.current) return null;
        busyRef.current = true;
        setBusy(true);
        return () => { busyRef.current = false; if (mounted.current) setBusy(false); };
      }
      async function mutate(action, args, success, after, onError) {
        if (busyRef.current) return;
        busyRef.current = true; setBusy(true); setFormError(''); setNotice(null);
        try {
          const value = await call(action, args, t);
          if (mounted.current) {
            if (after) after(value);
            setNotice({ key: success, entry: success === 'entrySaved' ? value : null,
              savingsMove: success === 'savingsMoved' ? { type: args.type, amount: args.amount_cents, goal: activeSavingsGoal?.title } : null });
            refresh();
          }
          return true;
        } catch (error) {
          const handled = onError ? await onError(error) : false;
          if (mounted.current && !handled) setFormError(`${t('requestFailed')}: ${error.message}. ${t('operationFailed')}`);
          return false;
        } finally { busyRef.current = false; if (mounted.current) setBusy(false); }
      }
      const savings = data?.planning.savings;
      const activeSavingsGoal = savingsEditor?.goalId ? data.planning.goals.find(goal => goal.id === savingsEditor.goalId) : null;
      const activeSavingsLimit = savingsEditor ? savingsLimit(savings, savingsEditor.type, activeSavingsGoal) : 0;
      const retryingSavings = !!savingsEditor && savingsRequest.current === savingsEditor.key;
      function openSavings(type, goal) {
        if (busyRef.current || !savingsLimit(savings, type, goal)) return;
        setFormError('');
        setSavingsEditor({ type, goalId: goal?.id, amount: '', key: crypto.randomUUID() });
      }
      function changeSavingsAmount(amount) {
        setFormError('');
        setSavingsEditor(old => ({ ...old, amount, key: old.amount.trim() === amount.trim() ? old.key : crypto.randomUUID() }));
      }
      function closeSavings() {
        if (busyRef.current) return;
        setSavingsEditor(null);
        setFormError('');
      }
      async function submitSavings(event) {
        event.preventDefault();
        if (busyRef.current || !savingsEditor) return;
        try {
          const { type, goalId, amount, key } = savingsEditor;
          const amount_cents = toCents(amount, t);
          if (!retryingSavings && amount_cents > activeSavingsLimit) throw new Error(`${t('savingsOverLimit')}: ${money(activeSavingsLimit)}`);
          savingsRequest.current = key;
          await mutate('savings_move', { type, amount_cents, ...(goalId ? { goal_id: goalId } : {}), idempotency_key: key }, 'savingsMoved', () => {
            savingsRequest.current = null;
            setSavingsEditor(null);
          }, async error => {
            if (!['CONFLICT', 'INSUFFICIENT_AVAILABLE'].includes(error.code)) return false;
            savingsRequest.current = null;
            try {
              const planning = await call('planning', {}, t);
              if (mounted.current) setData(current => ({ ...current, planning }));
            } catch { /* Keep the Host rejection visible even if refreshing is unavailable. */ }
            if (mounted.current) setFormError(`${t('requestFailed')}: ${error.message} ${t('savingsCurrentLimit')}`);
            return true;
          });
        } catch (error) { setFormError(error.message); }
      }
       function settlementType(owner) { return owner.resource === 'ledger_reimbursements' || (owner.kind === 'loan' && owner.direction === 'out') ? 'income' : 'expense'; }
       function open(kind, record = null, owner = null) {
        if (!data || busy) return;
        setFormError(''); setDiscard(false);
        const value = record || {};
        let form;
        if (kind === 'entries') form = { type: value.type || 'expense', category: value.category || data.options.expense_categories[0], amount: record ? amountText(value.amount_cents) : '', date: value.date || data.options.today, description: value.description || '' };
        else if (kind === 'budgets') form = { month: value.month || (period === 'month' ? month : ''), amounts: Object.fromEntries([...new Set([...data.options.expense_categories, ...Object.keys(value.amounts || {})])].map((name) => [name, amountText((value.amounts || {})[name] || 0)])) };
        else if (kind === 'settlements') { const type = settlementType(owner); form = { amount: amountText(value.amount_cents || owner.next_amount_cents || owner.remaining_cents || 0), date: value.date || data.options.today, category: value.category || data.options[`${type}_categories`][0], sync_entry: record ? value.sync_entry : true }; }
        else form = { title: value.title || '', note: value.note || '', amount: record ? amountText(value.target_cents || value.total_cents) : '', start_month: value.start_month || month, deadline: value.deadline || '', kind: value.kind || 'installment', direction: value.direction || 'out', periods: value.periods || 1, start_date: value.start_date || '', date: value.date || data.options.today, closed: !!value.closed, source: value.source || '' };
        setEditor({ kind, record, owner, form, key: crypto.randomUUID() });
        return true;
      }
      React.useEffect(() => {
        consumeQueuedEntry({ queued: createQueued, ready: data && !loading && !loadError && !busy && !busyRef.current,
          editor, savingsEditor, confirmDelete, entryPreview, discard }, open, () => {
          if (subscriptionsActive || reconciliationActive) showTab('entries');
          setCreateQueued(false);
        });
      }, [createQueued, data, loading, loadError, busy, editor, savingsEditor, confirmDelete, entryPreview, discard, subscriptionsActive, reconciliationActive]);
      function change(name, value) { setEditor((current) => ({ ...current, key: crypto.randomUUID(), form: { ...current.form, [name]: value } })); }
      function closeEditor() { if (!busy) setDiscard(true); }
      async function submit(event) {
        event.preventDefault(); if (!editor || busyRef.current) return;
        try {
          const { kind, record, form: f, key, owner } = editor;
          let value;
          if (kind === 'entries') value = { type: f.type, category: f.category, amount_cents: toCents(f.amount, t), date: f.date, description: f.description };
          else if (kind === 'budgets') value = { month: f.month, amounts: Object.fromEntries(Object.entries(f.amounts).map(([name, amount]) => [name, toCents(amount || '0', t, false)])) };
          else if (kind === 'settlements') value = { owner_kind: owner.resource.replace(/^ledger_/, ''), owner_id: owner.id, owner_version: owner.version, amount_cents: toCents(f.amount, t), date: f.date, category: f.category, sync_entry: f.sync_entry };
          else {
            value = { title: f.title, note: f.note, ...(record && record.reminder_at ? { reminder_at: record.reminder_at } : {}) };
            if (kind === 'goals') Object.assign(value, { target_cents: toCents(f.amount, t), start_month: f.start_month || null, deadline: f.deadline || null });
            if (kind === 'debts') {
              const n = Number(f.periods);
              if (!Number.isInteger(n) || n < 1 || n > 360) throw new Error(t('invalidPeriod'));
              Object.assign(value, { total_cents: toCents(f.amount, t), kind: f.kind, direction: f.direction, periods: n, start_date: f.start_date || null, closed: f.closed });
            }
            if (kind === 'reimbursements') Object.assign(value, { total_cents: toCents(f.amount, t), source: f.source, date: f.date, closed: f.closed });
          }
          if (kind === 'settlements') await mutate('settle', { data: { ...value, ...(record ? { version: record.version } : {}) }, ...(record ? { id: record.id } : {}), idempotency_key: key }, 'saved', () => setEditor(null));
          else await mutate('save', { kind, data: value, ...(record ? { id: record.id, version: record.version } : {}), idempotency_key: key }, kind === 'entries' ? 'entrySaved' : 'saved', () => { setEditor(null); if (kind === 'budgets') setMonth(f.month); });
        } catch (error) { setFormError(error.message); }
      }
      function deleteError(error) {
        if (!mounted.current) return true;
        const key = deleteErrorKey(error);
        if (key) {
          setConfirmDelete(null);
          setFormError(t(key));
          refresh();
          return true;
        }
        return false;
      }
      async function askDelete(kind, record) {
        const release = acquireMutation();
        if (!release) return;
        setFormError(''); setNotice(null);
        const target = { kind, id: record.id, version: record.version };
        try {
          const impact = await call('delete_preview', target, t);
          if (!impact?.fingerprint || impact.target?.id !== target.id || impact.target.version !== target.version || ![impact.balance_before_cents, impact.balance_after_cents, impact.all_dates_delta_cents,
            impact.settlements_deleted, impact.entries_deleted, impact.entries_retained].every(Number.isSafeInteger)) throw new Error(t('invalidResponse'));
          if (mounted.current) setConfirmDelete({ record: impact.target, impact, request: { ...target, fingerprint: impact.fingerprint, idempotency_key: crypto.randomUUID() } });
        } catch (error) {
          if (!deleteError(error)) setFormError(t('requestFailed') + ': ' + error.message);
        } finally { release(); }
      }
      async function remove() {
        if (!confirmDelete) return;
        await mutate('delete', confirmDelete.request, 'deleted', () => setConfirmDelete(null), deleteError);
      }
      function deleteDialog({ record, impact, request }) {
        const description = [t(request.kind), impact.owner_title, record.title, record.category, record.date || record.month,
          record.type && t(record.type), record.amount_cents && money(record.amount_cents), record.description].filter(Boolean).join(' · ');
        return h(Modal, { title: t('deleteTitle'), onClose: () => { if (!busy) setConfirmDelete(null); }, busy, t },
          h('strong', null, description), h('p', null, t('deleteHelp')),
          h('p', null, `${t('deletePayments')}: ${impact.settlements_deleted} · ${t('deleteEntries')}: ${impact.entries_deleted} · ${t('retainEntries')}: ${impact.entries_retained}`),
          h('p', null, `${t('deleteBalance')}: ${money(impact.balance_before_cents)} → ${money(impact.balance_after_cents)}`),
          h('p', null, `${t('deleteDelta')}: ${money(impact.all_dates_delta_cents, 'exceptZero')}`),
          formError && h('div', { className: 'pl-error', role: 'alert' }, formError),
          h('div', { className: 'pl-actions' }, button('cancel', () => setConfirmDelete(null)), button('remove', remove, { className: 'pl-danger' })));
      }
      async function previewImport(payload) {
        if (busyRef.current) return;
        setFormError(''); setNotice(null); setImportState(null); setBusy(true); busyRef.current = true;
        try { const report = await call('import_preview', { payload }, t); if (mounted.current) setImportState({ payload, report, key: crypto.randomUUID() }); }
        catch (error) { if (mounted.current) setFormError(error.message); }
        finally { busyRef.current = false; if (mounted.current) setBusy(false); }
      }
      async function importFile(event) {
        const file = event.target.files && event.target.files[0]; event.target.value = ''; if (!file) return;
        try { if (file.size > 20 * 1024 * 1024) throw new Error(t('fileTooLarge')); await previewImport(JSON.parse(await file.text())); }
        catch (error) { setFormError(error.message); }
      }
      async function importLegacy() {
        try {
          const raw = localStorage.getItem('dsh.personal-ledger.v1');
          if (!raw) throw new Error(t('noLegacy'));
          const rows = JSON.parse(raw);
          if (!Array.isArray(rows) || !rows.length) throw new Error(t('noLegacy'));
          const records = rows.map((row) => {
            if (!row || typeof row.id !== 'string' || !/^[A-Za-z0-9_-]{1,64}$/.test(row.id) || !Number.isSafeInteger(row.cents) || row.cents <= 0 || row.cents > MAX_CENTS || !['income', 'expense'].includes(row.type) || typeof row.category !== 'string' || typeof row.date !== 'string') throw new Error(t('invalidLegacy'));
            const stamp = new Date(row.createdAt || Date.now()).toISOString();
            return { kind: 'entries', id: row.id, created_at: stamp, updated_at: stamp, data: { type: row.type, category: row.category, description: typeof row.memo === 'string' ? row.memo : '', amount_cents: row.cents, date: row.date, origin: 'import' } };
          });
          await previewImport({ app: 'pardo-secretary-ledger', version: 2, records });
        } catch (error) { setFormError(error.message); }
      }
      async function exportData() {
        if (busyRef.current) return;
        setBusy(true); busyRef.current = true; setFormError('');
        try {
          const payload = await call('export', {}, t);
          const url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }));
          const anchor = document.createElement('a'); anchor.href = url; anchor.download = `dsh-ledger-${data.options.today}.json`; anchor.click(); downloads.current.set(url, setTimeout(() => { URL.revokeObjectURL(url); downloads.current.delete(url); }, 1000));
          if (mounted.current) setNotice({ key: 'exported' });
        } catch (error) { if (mounted.current) setFormError(error.message); }
        finally { busyRef.current = false; if (mounted.current) setBusy(false); }
      }
      const summary = data && data.summary;
      function totals() {
        const cards = balanceCards(summary);
        const all = cards.pop();
        return h(React.Fragment, null,
          h('section', { className: 'pl-totals', 'aria-label': t('periodTotals') }, cards.map(({ key, cents, caption }) => h('article', { key, className: 'pl-total' },
            h('span', { className: 'pl-muted' }, t(key)), h('strong', { className: key === 'income' ? 'pl-income' : key === 'expense' ? 'pl-expense' : '' }, money(cents)), h('small', null, caption)))),
          h('p', { className: 'pl-muted' }, `${t(all.key)}（${t(all.captionKey)}）：`, h('strong', { className: 'pl-money' }, money(all.cents))),
          h('section', { className: 'pl-card' },
            h('div', { className: 'pl-line' }, h('h2', null, t('balanceBridge')), button('reconciliation', () => {
              showTab('reconciliation');
              reconcileTab.current?.focus();
            })),
            h('dl', { className: 'pl-entry-preview' }, balanceBridge(summary).map(({ key, cents, caption, signed }) => h('div', { className: 'pl-row', key },
              h('dt', null, t(key), caption ? h('small', null, ` · ${caption}`) : null),
              h('dd', { className: 'pl-money' }, money(cents, signed ? 'exceptZero' : 'auto')))))));
      }
      function categories() {
        return h('section', { className: 'pl-card' }, h('h2', null, t('categoryStats')), (summary.categories || []).length ? h('div', { className: 'pl-list' }, summary.categories.map((row) => h('div', { className: 'pl-row', key: `${row.type}:${row.category}` }, h('div', { className: 'pl-row-copy' }, h('strong', null, row.category), h('small', null, t(row.type))), h('strong', { className: 'pl-money' }, money(row.amount_cents))))) : empty());
      }
      function trend() {
        const points = period === 'month' ? summary.daily || [] : summary.series || [];
        const max = Math.max(100, ...points.flatMap((row) => [row.income_cents || 0, row.expense_cents || 0]));
        const step = 560 / Math.max(1, points.length), base = 170;
        return h('section', { className: 'pl-card' }, h('h2', null, t('trend')), !points.length ? empty() : h(React.Fragment, null,
          h('div', { className: 'pl-chart-scroll', tabIndex: 0, role: 'region', 'aria-label': t('trend') },
            h('svg', { className: 'pl-chart', viewBox: '0 0 620 215', role: 'img', 'aria-label': t('trend') },
            [0, 1, 2].map((i) => h('g', { key: i }, h('line', { x1: 48, x2: 610, y1: 20 + i * 75, y2: 20 + i * 75 }), h('text', { x: 44, y: 24 + i * 75, textAnchor: 'end' }, Math.round(max * (1 - i / 2) / 100)))),
            points.map((row, index) => h('g', { key: row.month || index }, ['income_cents', 'expense_cents'].map((key, k) => h('rect', { key, x: 50 + index * step + k * step * .34, y: base - (row[key] || 0) / max * 150, width: Math.max(1, step * .3), height: (row[key] || 0) / max * 150, fill: k ? 'var(--dsw-alias-state-warn-primary)' : 'var(--dsw-alias-state-success-primary)' }, h('title', null, `${row.month} ${t(k ? 'expense' : 'income')}: ${money(row[key])}`))), (points.length <= 12 || index % 5 === 0) ? h('text', { x: 50 + index * step, y: 195 }, (row.month || '').slice(5)) : null)))),
          h('div', { className: 'pl-actions pl-legend' }, h('span', { className: 'pl-income' }, t('income')), h('span', { className: 'pl-expense' }, t('expense')))));
      }
      function entryList() {
        const categories = [...new Set([...data.options.income_categories, ...data.options.expense_categories])];
        return h('section', { className: 'pl-card' }, h('h2', null, t('entries')),
          h('form', { className: 'pl-toolbar', onSubmit: (event) => { event.preventDefault(); setOffset(0); setFilters({ ...draftFilters }); } },
            select('type', draftFilters.type, (value) => setDraftFilters((f) => ({ ...f, type: value })), [['', t('allTypes')], ['income', t('income')], ['expense', t('expense')]]),
            select('category', draftFilters.category, (value) => setDraftFilters((f) => ({ ...f, category: value })), [['', t('allCategories')], ...categories.map((name) => [name, name])]),
            field('search', draftFilters.query, (value) => setDraftFilters((f) => ({ ...f, query: value })), { maxLength: 200 }), h('button', { type: 'submit', disabled: busy || queryLoading }, t('applyFilter'))),
          h('small', null, t('filterNote')),
          queryError ? h('div', { className: 'pl-notice pl-error', role: 'alert' }, queryError, button('retry', refresh)) : queryLoading ? h('p', { role: 'status' }, t('loading')) : entries.items.length ? h('div', { className: 'pl-list' }, entries.items.map((row) => h('article', { key: row.id, className: 'pl-row' }, h('div', { className: 'pl-row-copy' }, h('strong', null, row.category), h('small', null, `${row.date} · ${t(row.type)}`), row.description ? h('span', null, row.description) : null), h('strong', { className: `pl-money ${row.type === 'income' ? 'pl-income' : 'pl-expense'}` }, money(row.amount_cents)), h('div', { className: 'pl-actions' }, row.settlement_id ? h('small', null, t('linkedEntry')) : null, button('edit', () => open('entries', row), { disabled: busy || !!row.settlement_id }), button('remove', () => askDelete('entries', row), { className: 'pl-danger', disabled: busy || !!row.settlement_id }))))) : empty(),
          h('footer', { className: 'pl-line' }, h('small', null, `${t('total')}: ${entries.total} · ${t('page')}: ${Math.floor(offset / LIMIT) + 1}`), h('div', { className: 'pl-actions' }, button('previous', () => setOffset(Math.max(0, offset - LIMIT)), { disabled: busy || queryLoading || offset === 0 }), button('next', () => setOffset(offset + LIMIT), { disabled: busy || queryLoading || offset + LIMIT >= entries.total }))));
      }
      function budgetList() {
        const budgets = [...(summary.budgets || [])].reverse();
        const currentBudget = period === 'month' ? budgets.find((budget) => budget.month === month) : null;
        return h('section', { className: 'pl-card' }, h('div', { className: 'pl-line' }, h('h2', null, t('budgetTitle')), button(currentBudget ? 'editMonthBudget' : 'newBudget', () => open('budgets', currentBudget || null), { className: 'pl-primary' })),
          budgets.length ? budgets.map((budget) => {
            const { total_cents: total, spent_cents: spent, remaining_cents: remaining } = budget;
            const rows = budgetCategoryRows(budget.amounts, budget.spent_by_category, localeSnapshot.active);
            const remainingText = (amount) => `${t(amount < 0 ? 'overBudget' : 'remaining')}: ${money(Math.abs(amount))}`;
            return h('article', { className: 'pl-card', key: budget.id }, h('div', { className: 'pl-line' }, h('h3', null, budget.month), h('div', { className: 'pl-actions' }, button('edit', () => open('budgets', budget)), button('remove', () => askDelete('budgets', budget), { className: 'pl-danger' }))),
              h('p', null, `${t('budgetTotal')}: ${money(total)}`),
              total > 0 ? h('progress', { value: Math.min(spent, total), max: total, 'aria-label': t('budgetProgress') }) : null,
              h('small', null, `${t('spent')}: ${money(spent)} · ${remainingText(remaining)}`),
              data.options.budget_alerts && total > 0 && spent >= total * .8 ? h('p', { className: 'pl-expense', role: 'status' }, t(spent >= total ? 'budgetExceeded' : 'budgetWarning')) : null,
              h('div', { className: 'pl-list' }, rows.map((row) => h('div', { className: 'pl-row', key: row.name },
                h('div', { className: 'pl-row-copy' }, h('strong', null, row.name), h('small', null, `${t('spent')}: ${money(row.spent)} · ${row.limit > 0 ? `${t('budgetLimit')}: ${money(row.limit)}` : t('unbudgeted')}`)),
                h('strong', { className: `pl-money${row.remaining < 0 ? ' pl-expense' : ''}` }, remainingText(row.remaining))))));
          }) : h('div', { className: 'pl-empty' }, t('noPeriodBudgets')));
      }
      function savingsPool(manage = false) {
        if (!savings) return manage ? h('p', { className: 'pl-notice', role: 'status' }, t('savingsUnavailable')) : null;
        const { book_balance_cents, reserved_cents, available_cents, allocated_cents, unallocated_cents, depositable_cents } = savings;
        const metrics = [['currentBookBalance', book_balance_cents], ['reservedSavings', reserved_cents], ['availableSpending', available_cents]];
        return h('section', { className: 'pl-card pl-savings' },
          h('div', { className: 'pl-line' }, h('h2', null, t('savingsPool')), !manage ? button('manageSavings', () => {
            showTab('planning');
            planningTab.current?.focus();
          }) : null),
          h('p', { className: 'pl-muted' }, t('savingsHelp')),
          h('dl', { className: 'pl-recon-metrics' }, metrics.map(([key, cents]) => h('div', { key, className: 'pl-recon-metric' },
            h('dt', null, t(key)), h('dd', { className: `pl-money${cents < 0 ? ' pl-error' : ''}` }, money(cents))))),
          available_cents < 0 ? h('p', { className: 'pl-error', role: 'status' }, t('savingsDeficit')) : null,
          manage ? h(React.Fragment, null,
            h('dl', { className: 'pl-entry-preview' }, [['allocatedSavings', allocated_cents], ['unallocatedSavings', unallocated_cents]].map(([key, cents]) =>
              h('div', { key, className: 'pl-row' }, h('dt', null, t(key)), h('dd', { className: 'pl-money' }, money(cents))))),
            depositable_cents < available_cents ? h('p', { className: 'pl-muted' }, `${t('savingsDepositLimit')} ${money(depositable_cents)}`) : null,
            h('div', { className: 'pl-actions' },
              button('depositSavings', () => openSavings('deposit'), { className: 'pl-primary', disabled: busy || !savingsLimit(savings, 'deposit') }),
              button('withdrawSavings', () => openSavings('withdraw'), { disabled: busy || !savingsLimit(savings, 'withdraw') })),
            available_cents === 0 && !savingsLimit(savings, 'deposit') ? h('p', { className: 'pl-muted' }, t('savingsNoAvailable')) : null,
            reserved_cents > 0 && unallocated_cents === 0 ? h('p', { className: 'pl-muted' }, t('savingsAllAllocated')) : null) : null);
      }
      function goalSectionHint(kind) {
        if (savings && savings.unallocated_cents === 0 && kind === 'goals' && data.planning.goals.length) return t(savings.reserved_cents ? 'savingsNoUnallocated' : 'savingsNoReserve');
        return '';
      }
      function goalProgress(row) {
        if (!savings) return null;
        return h(React.Fragment, null,
          h('p', null, `${t('goalAllocated')}: ${money(row.saved_cents)} · ${t('remaining')}: ${money(row.remaining_cents)}`,
            row.done ? ` · ${t('goalReached')}${row.saved_cents > row.target_cents ? ` (${t('goalOverfunded')} ${money(row.saved_cents - row.target_cents)})` : ''}` : null),
          h('progress', { value: Math.min(row.saved_cents, row.target_cents), max: row.target_cents, 'aria-label': `${row.title} · ${t('savingsProgress')}` }));
      }
      function planList() {
        return h(React.Fragment, null, savingsPool(true), h('div', { className: 'pl-grid' }, ['goals', 'debts', 'reimbursements'].map((kind) => h('section', { className: 'pl-card', key: kind }, h('div', { className: 'pl-line' }, h('h2', null, t(kind)), button(({ goals: 'newGoal', debts: 'newDebt', reimbursements: 'newReimbursement' })[kind], () => open(kind))),
          goalSectionHint(kind) ? h('p', { className: 'pl-muted' }, goalSectionHint(kind)) : null,
          (data.planning[kind] || []).length ? data.planning[kind].map((row) => {
            const isGoal = kind === 'goals';
            const funded = isGoal && !!savings && row.saved_cents > 0;
            return h('article', { className: isGoal ? 'pl-card pl-savings-goal' : 'pl-card', key: row.id }, h('h3', null, row.title), row.note ? h('p', { className: 'pl-muted' }, row.note) : null,
              h('p', null, `${t(isGoal ? 'targetAmount' : 'totalAmount')}: ${money(isGoal ? row.target_cents : row.total_cents)}`),
              isGoal ? goalProgress(row) : h('p', null, `${t('paid')}: ${money(row.paid_cents)} · ${t('remaining')}: ${money(row.remaining_cents)}`),
              row.deadline ? h('p', { className: 'pl-muted' }, `${t('deadline')}: ${row.deadline}`) : null, row.closed ? h('p', { className: 'pl-muted' }, t('closed')) : null,
              h('div', { className: 'pl-actions' },
                isGoal && savings ? button('allocateSavings', () => openSavings('allocate', row), { className: 'pl-primary', disabled: busy || !savingsLimit(savings, 'allocate', row) }) : null,
                funded ? button('releaseSavings', () => openSavings('release', row)) : null,
                button('edit', () => open(kind, row)),
                !isGoal ? button('settle', () => open('settlements', null, row), { disabled: busy || row.closed || row.remaining_cents <= 0 }) : null,
                button('remove', () => askDelete(kind, row), { className: 'pl-danger', disabled: busy || funded })),
              funded ? h('small', null, t('fundedGoalDelete')) : null);
          }) : empty())),
          h('section', { className: 'pl-card' }, h('h2', null, t('settlements')), (data.planning.settlements || []).length ? data.planning.settlements.map((row) => {
            const owner = (data.planning[row.owner_kind] || []).find((item) => item.id === row.owner_id);
            return h('article', { className: 'pl-row', key: row.id }, h('div', { className: 'pl-row-copy' }, h('strong', null, owner ? owner.title : row.owner_id), h('small', null, row.date)), h('strong', null, money(row.amount_cents)), h('div', { className: 'pl-actions' }, owner ? button('edit', () => open('settlements', row, owner)) : null, button('remove', () => askDelete('settlements', row), { className: 'pl-danger' })));
          }) : empty())));
      }
      function settings() {
        return h('div', { className: 'pl-grid' }, h('section', { className: 'pl-card' }, h('h2', null, t('settings')), h('p', { className: 'pl-muted' }, t('optionsHelp')), h('p', { className: 'pl-muted' }, t('reloadHelp')), button('reloadOptions', () => { optionsDirty.current = false; setOptionsForm(null); refresh(); }),
          optionsForm ? h('form', { className: 'pl-form', onSubmit: async (event) => {
            event.preventDefault();
            const list = (text) => [...new Set(text.split('\n').map((v) => v.trim()).filter(Boolean))];
            await mutate('save_options', { data: { income_categories: list(optionsForm.income), expense_categories: list(optionsForm.expense), budget_alerts: optionsForm.alerts }, version: optionsForm.version, idempotency_key: optionsKey.current }, 'saved', () => { optionsDirty.current = false; });
          } }, ['income', 'expense'].map((kind) => h('label', { className: 'pl-field', key: kind }, h('span', null, t(kind === 'income' ? 'incomeCategories' : 'expenseCategories')), h('textarea', { value: optionsForm[kind], disabled: busy, onChange: (event) => { const value = event.target.value; optionsDirty.current = true; optionsKey.current = crypto.randomUUID(); setOptionsForm((f) => ({ ...f, [kind]: value })); } }))),
            h('label', { className: 'pl-check' }, h('input', { type: 'checkbox', checked: optionsForm.alerts, disabled: busy, onChange: (event) => { const checked = event.target.checked; optionsDirty.current = true; optionsKey.current = crypto.randomUUID(); setOptionsForm((f) => ({ ...f, alerts: checked })); } }), t('budgetAlerts')), h('button', { type: 'submit', disabled: busy, className: 'pl-primary' }, t(busy ? 'saving' : 'save'))) : null),
          h('section', { className: 'pl-card' }, h('h2', null, t('importFile')), h('p', { className: 'pl-muted' }, t('dataHelp')), h('div', { className: 'pl-actions' }, button('export', exportData), button('legacyImport', importLegacy)), h('label', { className: 'pl-field pl-import-input' }, h('span', null, t('importFile')), h('input', { type: 'file', accept: '.json,application/json', disabled: busy, onChange: importFile })),
            importState ? h('section', null, h('h3', null, t('importPreview')), h('p', { className: importState.report.can_apply ? 'pl-success' : 'pl-error' }, t(importState.report.can_apply ? 'canImport' : 'cannotImport')), ['counts', 'monthly', 'conflicts'].map((key) => h('div', { key }, h('h3', null, t(key)), h('pre', { className: 'pl-report' }, JSON.stringify(key === 'counts' ? Object.fromEntries(Object.entries(importState.report.counts || {}).map(([kind, count]) => [['balance_snapshots', 'balance_adjustments', 'savings_movements'].includes(kind) ? t(kind) : kind, count])) : importState.report[key] || [], null, 2)))),
              h('div', { className: 'pl-actions' }, button('importApply', () => mutate('import_apply', { payload: importState.payload, fingerprint: importState.report.fingerprint, idempotency_key: importState.key }, 'imported', () => { setImportState(null); optionsDirty.current = false; }), { disabled: busy || !importState.report.can_apply, className: 'pl-primary' }), button('cancel', () => setImportState(null)))) : null));
      }
      function editorFields() {
        const { kind, form: f, record } = editor;
        const input = (key, name, props) => field(key, f[name], (value) => change(name, value), props);
        const check = (key, name) => h('label', { className: 'pl-check' }, h('input', { type: 'checkbox', checked: f[name], disabled: busy, onChange: (event) => change(name, event.target.checked) }), t(key));
        if (kind === 'entries') {
          const names = [...new Set([...(data.options[`${f.type}_categories`] || []), ...(record && record.type === f.type ? [record.category] : [])])];
          return h(React.Fragment, null, select('type', f.type, (type) => { change('type', type); change('category', data.options[`${type}_categories`][0]); }, [['expense', t('expense')], ['income', t('income')]]),
            h('div', { className: 'pl-form-grid' }, input('amount', 'amount', { inputMode: 'decimal', required: true }), input('date', 'date', { type: 'date', required: true })), select('category', f.category, (value) => change('category', value), names.map((name) => [name, name])), input('description', 'description', { maxLength: 2000 }));
        }
        if (kind === 'budgets') return h(React.Fragment, null, input('month', 'month', { type: 'month', required: true }), h('p', { className: 'pl-muted' }, t('budgetHelp')), h('div', { className: 'pl-form-grid' }, Object.entries(f.amounts).map(([name, value]) => h('label', { className: 'pl-field', key: name }, h('span', null, name), h('input', { inputMode: 'decimal', value, disabled: busy, onChange: (event) => change('amounts', { ...f.amounts, [name]: event.target.value }) })))));
        if (kind === 'settlements') { const type = settlementType(editor.owner); const names = data.options[`${type}_categories`]; return h(React.Fragment, null, h('p', null, `${t('owner')}: ${editor.owner.title}`), h('p', { className: 'pl-muted' }, t('settleHelp')), input('amount', 'amount', { inputMode: 'decimal', required: true }), input('date', 'date', { type: 'date', required: true }), select('settlementCategory', f.category, (value) => change('category', value), names.map((name) => [name, name])), check('syncEntry', 'sync_entry')); }
        return h(React.Fragment, null, input('name', 'title', { maxLength: 200, required: true }), input('note', 'note', { maxLength: 2000 }), input(kind === 'goals' ? 'target' : 'totalAmount', 'amount', { inputMode: 'decimal', required: true }),
          kind === 'goals' ? h('div', { className: 'pl-form-grid' }, input('plannedStartMonth', 'start_month', { type: 'month' }), input('deadline', 'deadline', { type: 'date' })) : null,
          kind === 'debts' ? h(React.Fragment, null, select('debtKind', f.kind, (value) => change('kind', value), [['installment', t('installment')], ['loan', t('loan')]]), f.kind === 'loan' ? select('direction', f.direction, (value) => change('direction', value), [['out', t('out')], ['in', t('in')]]) : null, h('div', { className: 'pl-form-grid' }, f.kind === 'installment' ? input('periods', 'periods', { type: 'number', min: 1, max: 360, step: 1, required: true }) : null, input('startDate', 'start_date', { type: 'date' }))) : null,
          kind === 'reimbursements' ? h(React.Fragment, null, input('source', 'source', { maxLength: 200 }), input('date', 'date', { type: 'date', required: true })) : null,
          kind !== 'goals' ? check('closed', 'closed') : null);
      }
      return h('main', { className: 'pl-root dwp-page' }, h('style', null, css), h('div', { className: 'pl-shell dwp-content' },
        h('header', { className: 'dwp-heading' },
          h('div', { className: 'dwp-identity' }, h('span', { className: 'dwp-mark' }, h(WalletIcon)), h('div', { className: 'dwp-copy' }, h('h1', null, t('title')))),
          !subscriptionsActive && !reconciliationActive && h('div', { className: 'dwp-actions' }, button('refresh', refresh, { disabled: busy || loading }), data && !loading && !loadError && button('newEntry', () => open('entries'), { className: 'pl-primary', disabled: busy }))),
        h('nav', { className: 'pl-tabs dwp-segments', role: 'tablist', 'aria-label': t('ledger') }, tabs.map((key) => h('button', { type: 'button', key, role: 'tab', ref: key === 'reconciliation' ? reconcileTab : key === 'planning' ? planningTab : undefined, 'aria-selected': tab === key, tabIndex: tab === key ? 0 : -1, disabled: busy, onKeyDown: (event) => { let index = tabs.indexOf(key); if (event.key === 'ArrowRight') index = (index + 1) % tabs.length; else if (event.key === 'ArrowLeft') index = (index + tabs.length - 1) % tabs.length; else if (event.key === 'Home') index = 0; else if (event.key === 'End') index = tabs.length - 1; else return; event.preventDefault(); showTab(tabs[index]); event.currentTarget.parentElement.querySelectorAll('[role="tab"]')[index].focus(); }, onClick: () => showTab(key) }, t(key)))),
        createQueued && (editor || savingsEditor || confirmDelete || entryPreview) && h('div', { className: 'pl-notice', role: 'status' }, t('createQueued'), button('cancel', () => setCreateQueued(false))),
        !subscriptionsActive && !reconciliationActive && notice ? h('div', { className: 'pl-notice pl-success pl-line' },
          h('span', { id: savedEntryStatusId, role: 'status' }, t(notice.key), notice.entry ? `: ${notice.entry.category} · ${money(notice.entry.amount_cents)} · ${notice.entry.date}` : null,
            notice.savingsMove ? ` ${t(savingsActions[notice.savingsMove.type][0])} · ${money(notice.savingsMove.amount)}${notice.savingsMove.goal ? ` · ${notice.savingsMove.goal}` : ''}` : null),
          notice.entry ? button('viewEntry', () => setEntryPreview(notice.entry), { ref: viewSavedEntryButton, 'aria-describedby': savedEntryStatusId }) : null) : null,
        !subscriptionsActive && !reconciliationActive && formError && !editor && !savingsEditor && !confirmDelete ? h('div', { className: 'pl-notice pl-error', role: 'alert' }, formError) : null,
        !subscriptionsActive && (!reconciliationActive || !data) && loadError ? h('div', { className: 'pl-notice pl-error', role: 'alert' }, `${t('loadFailed')}: ${loadError} `, button('retry', refresh)) : null,
        tab === 'overview' && data && !loading && !loadError ? savingsPool() : null,
        ['overview', 'entries', 'analysis', 'budgets'].includes(tab) ? h('div', { className: 'pl-toolbar' },
          period === 'month' ? field('month', month, setMonth, { type: 'month' }) : field('year', yearInput, applyYear, { type: 'number', min: 1, max: 9999, step: 1, inputMode: 'numeric', onBlur: commitYear }),
          period === 'quarter' ? select('quarter', String(quarterValue), setQuarter, [['1', t('q1')], ['2', t('q2')], ['3', t('q3')], ['4', t('q4')]]) : null,
          select('granularity', period, setPeriod, [['month', t('monthRange')], ['quarter', t('quarter')], ['year', t('year')]]),
          range ? h('small', { className: 'pl-period-range', 'aria-live': 'polite' }, `${periodTitle} · ${range.start} – ${range.end}`) : null
        ) : null,
        subscriptionsVisited && h('section', { role: 'tabpanel', 'aria-label': t('subscriptions'), hidden: !subscriptionsActive },
          h(Subscriptions, { locale, active: subscriptionsActive, intent: subscriptionIntent })),
        !subscriptionsActive && (!reconciliationActive || !data) && loading ? h('p', { role: 'status', 'aria-live': 'polite' }, t('loading')) : null,
        reconciliationActive && data ? h('div', { role: 'tabpanel', 'aria-label': t(tab) },
          hasReconciliationSummary(summary) ? h(ReconciliationPanel, { initialDate: reconciliationDate(range, data.options.today), today: data.options.today, busy, acquireMutation, onAdjustment: refresh, drafts: reconciliationDrafts.current, money, t }) :
            h('p', { className: 'pl-notice', role: 'status' }, t('reconciliationUnavailable'))) : null,
        !subscriptionsActive && !reconciliationActive && data && !loading && !loadError ? h('div', { role: 'tabpanel', 'aria-label': t(tab) },
          tab === 'overview' ? h(React.Fragment, null, totals(), h('p', { className: 'pl-muted' }, `${t('count')}: ${summary.count || 0}`), h('div', { className: 'pl-grid' }, trend(), categories())) : null,
          tab === 'entries' ? entryList() : null,
          tab === 'analysis' ? h(React.Fragment, null, totals(), trend(), categories(), h('section', { className: 'pl-card' }, h('h2', null, t('cumulative')), h('div', { className: 'pl-table-wrap', tabIndex: 0, role: 'region', 'aria-label': t('cumulative') }, h('table', null, h('thead', null, h('tr', null, ['month', 'income', 'expense', 'balance', 'cumulative'].map((key) => h('th', { key, scope: 'col' }, t(key))))), h('tbody', null, (summary.series || []).map((row) => h('tr', { key: row.month }, h('td', null, row.month), ...['income_cents', 'expense_cents', 'balance_cents', 'cumulative_cents'].map((key) => h('td', { key }, money(row[key])))))))))) : null,
          tab === 'budgets' ? budgetList() : null, tab === 'planning' ? planList() : null, tab === 'settings' ? settings() : null) : null),
        entryPreview ? h(Modal, { title: t('savedEntryDetails'), onClose: () => setEntryPreview(null), busy, t },
          h('dl', { className: 'pl-entry-preview' }, [
            ['type', t(entryPreview.type)], ['category', entryPreview.category], ['amount', money(entryPreview.amount_cents)],
            ['date', entryPreview.date], ['description', entryPreview.description || '—'],
          ].map(([key, value]) => h('div', { className: 'pl-row', key }, h('dt', null, t(key)), h('dd', null, value))))) : null,
        savingsEditor ? h(Modal, { title: t(savingsActions[savingsEditor.type][0]), onClose: closeSavings, busy, t },
          h('form', { className: 'pl-form', onSubmit: submitSavings },
            activeSavingsGoal ? h('p', null, `${t('goals')}: ${activeSavingsGoal.title}`) : null,
            h('p', { className: 'pl-muted' }, t(savingsActions[savingsEditor.type][1])),
            h('p', { id: savingsLimitId, className: 'pl-muted' }, `${t('savingsMoveMax')}: ${money(activeSavingsLimit)}`),
            field('amount', savingsEditor.amount, changeSavingsAmount, { inputMode: 'decimal', required: true, 'data-modal-initial': true,
              'aria-describedby': formError ? `${savingsLimitId} ${savingsErrorId}` : savingsLimitId }),
            formError ? h('div', { id: savingsErrorId, className: 'pl-error', role: 'alert' }, formError) : null,
            h('div', { className: 'pl-actions' }, h('button', { type: 'submit', className: 'pl-primary', disabled: busy || (!activeSavingsLimit && !retryingSavings) },
              t(busy ? 'saving' : savingsActions[savingsEditor.type][0])), button('cancel', closeSavings)))) : null,
        editor ? h(Modal, { title: `${t(editor.record ? 'edit' : 'add')} · ${t(editor.kind)}`, onClose: closeEditor, busy, t },
          discard ? h('div', { className: 'pl-form' }, h('p', null, t('unsaved')), h('div', { className: 'pl-actions' }, button('confirmDiscard', () => { setEditor(null); setDiscard(false); setFormError(''); }, { className: 'pl-danger' }), button('cancel', () => setDiscard(false)))) :
            h('form', { className: 'pl-form', onSubmit: submit }, editorFields(), formError ? h('div', { className: 'pl-error', role: 'alert' }, formError) : null, h('div', { className: 'pl-actions' }, h('button', { type: 'submit', className: 'pl-primary', disabled: busy }, t(busy ? 'saving' : 'save')), button('cancel', closeEditor)))) : null,
        confirmDelete ? deleteDialog(confirmDelete) : null);
    }
    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        const cleanups = [];
        cleanups.push(ctx.locale.register(NS, 'zh', dictionaries.zh));
        cleanups.push(ctx.locale.register(NS, 'en', dictionaries.en));
        const t = ctx.locale.bind(NS);
        cleanups.push(ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({ name: 'sidebar.panellist', id: 'personal-ledger', order: 20, label: () => t('ledger') }, WalletIcon)));
        cleanups.push(ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: 'personal-ledger' }, () => h(Panel, { locale: ctx.locale, t }))));
        return () => { for (const dispose of cleanups.reverse()) dispose(); };
      },
    };
}

function create_desk(require) {
    const React = require('react');
    const { createElement: h, useCallback, useEffect, useRef, useState, useSyncExternalStore } = React;
    const NS = 'workspace-desk';
    const dictionaries = {
      zh: {
        'work-desk': '工作办公台', 'personal-desk': '个人办公台',
        renewalMoved: '续期台账已移至侧栏「账本」→「订阅」。', subscriptionScope: '订阅分区', personal: '个人订阅', work: '工作订阅',
        subscriptionHelp: '个人与工作订阅分开保存。订阅仅供跟踪，不会发送通知、自动续费或取消，也不计入账本收支、预算或账本导出的备份。',
        areas: '事务台功能', meeting: '纪要拆解', waiting: '等别人', renewal: '续期台账',
        navMail: '邮件', navCalendar: '日程', navTasks: '待办', navPlans: '计划', navNotes: '笔记',
        title: '标题', person: '负责人／联系人', note: '备注', status: '状态', save: '保存', edit: '编辑', cancel: '取消',
        refresh: '刷新', retry: '用同一请求重试', loading: '加载中…', saving: '处理中…', failed: '请求失败。',
        saved: '已保存。', unknown: '无法确认是否已经写入。请重试同一请求，避免重复记录。',
        storageBlocked: '此标签页无法恢复待确认请求。请留在本页重试。',
        versionConflict: '记录已变更。你的输入还在；复制需要的内容后，取消编辑并重新打开最新记录。',
        addWaiting: '新增等待项', editWaiting: '编辑等待项', waitingHelp: '跟进日期仅供查看，不会发送通知。',
        waitingFilter: '筛选等待项', due: '该跟进', open: '等待中', done: '已结束', all: '全部', follow_up_on: '跟进日期', emptyWaiting: '这里没有符合筛选的等待项。',
        addRenewal: '新增续期记录', editRenewal: '编辑续期记录', renewalHelp: '同时记到期日和最晚取消日。临近日期按仍需处理的期限查看。',
        renewalFilter: '筛选续期记录', upcoming: '即将到期', active: '跟踪中', inactive: '已停用', expires_on: '到期日',
        cancel_by: '最晚取消日', deadline: '处理期限', left: '剩余天数', days: '查看未来天数', amount: '金额（人民币元，可选）', money: '金额（元）', auto_renew: '标记为自动续费',
        today: '今天', autoRenewSet: '已标记自动续费', emptyRenewal: '这里没有符合筛选的续期记录。',
        meetingHelp: '粘贴一份纪要。模型只生成可供核对的预览；你勾选并确认后，才写入当前分区。',
        meetingTitle: '纪要标题', source: '纪要原文', modelConsent: '我同意将本次标题和原文发送给以下模型生成预览：',
         modelLabel: '分析模型', modelDefault: '跟随 DSH 默认', modelLoading: '正在读取 DSH 模型…', modelRetry: '刷新模型列表',
         modelMissing: '所选模型已不在列表中，请刷新或重新选择。不会自动换模型。', modelPartial: '部分供应商未返回模型列表，可刷新重试。',
         modelHint: '仅列出 DSH 已配置的模型。换模型可重新拆解未确认的纪要；已确认的纪要不会重写。发送前请先移除不想交给模型的内容。',
         modelUnknown: '旧预览未记录模型', previewReused: '已打开已有预览，本次未调用模型。', previewDiscarded: '拆解期间已有预览被确认，已保留该版本，未覆盖。',
        preview: '生成拆解预览', recent: '最近的拆解草稿', noRecent: '尚无拆解草稿。', reopen: '打开预览',
        previewReady: '预览已生成，请核对项目和原文依据。', previewHeading: '核对拆解预览', noItems: '这份纪要没有提取出条目。',
        evidence: '原文依据', due_on: '提及日期', noDueTime: '有明确截止日期的行动项会按日期加入待办，不设置具体时刻。',
        decision: '决议', task: '待办', risk: '风险', question: '待确认', waitingItem: '等待项',
        selected: '已选条数', confirmWrite: '确认写入所选项目', applied: '该草稿已处理，不会重复写入。',
        lockedSelection: '这份草稿已有确认过的选择。可以继续未完成的写入，但不能更改所选条目。',
        resumeWrite: '继续写入已确认条目', draftPending: '已确认，待完成', rejected: '无法核对原文依据而略过的条目',
        results: '写入结果', item: '条目', linked: '记录编号', papertrail: '这里也包括 Agent 在当前分区生成的预览。',
        writeDestinations: '决议、风险和待确认项归档到笔记；行动项进入待办；等待项进入「等别人」。',
        noteDestination: '笔记', taskDestination: '待办', waitingDestination: '等别人',
        timezone: '时区', events: '今日日程', tasks: '今日待办', plans: '今日打卡', subscriptions: '订阅', search: '搜索', searchLabel: '搜索本分区待办、日程、笔记、计划、等别人和订阅', searchHint: '每类最多显示 10 条，含归档笔记，不含邮件和账目。', noResults: '没有匹配结果。',
        planLabel: '计划', windowLabel: '订阅提前展示天数', windowHelp: '含逾期，0 表示只看今天及以前。', preferenceError: '偏好仅本次有效。',
        quickAdd: '快速新增', addEvent: '日程', addEntry: '记账', completeNow: '完成', resolved: '已回复', recordChanged: '记录已变更，请核对最新状态。', dayChanged: '日期已变化，已请求刷新，请核对后再打卡。', markToday: '打卡', skipToday: '跳过',
        urgent: '高优先级', updatedAt: '更新于', actionSaved: '已更新', verifyWrite: '未能确认操作结果，请刷新核对。',
        overdueTasks: '历史逾期', seeAll: '查看全部', moreRows: '未显示', noAlerts: '仅在此展示，不发送通知。',
        allDay: '全天', overdue: '已逾期', checkDone: '已打卡', checkSkipped: '已跳过', checkPending: '待打卡',
        openRecord: '打开记录', openDay: '打开当天日程', openSection: '打开列表', openSubscription: '打开本分区订阅', noTodayRows: '暂无事项。', sectionUnavailable: '暂时无法加载此部分。',
        resultCount: '已写入条目', showingFirst: '此处只显示前几条，打开列表查看全部：',
        navigationFailed: '无法打开对应页面，请从侧栏打开。', targetMissing: '未找到这条记录，可能已被删除。', targetAfterDraft: '已保留你正在编辑的内容；保存或取消后将定位刚打开的记录。',
        writtenStatus: '已写入', skippedStatus: '已跳过', failedStatus: '写入失败',
      },
      en: {
        'work-desk': 'Work desk', 'personal-desk': 'Personal desk',
        renewalMoved: 'Renewals have moved to Ledger → Subscriptions in the sidebar.', subscriptionScope: 'Subscription space', personal: 'Personal subscriptions', work: 'Work subscriptions',
        subscriptionHelp: 'Personal and work subscriptions are separate. Tracking only: no notifications, renewals, or cancellations. Subscriptions are not included in ledger totals, budgets, or ledger backup exports.',
        areas: 'Desk sections', meeting: 'Meeting breakdown', waiting: 'Waiting on others', renewal: 'Renewals',
        navMail: 'Mail', navCalendar: 'Calendar', navTasks: 'Tasks', navPlans: 'Plans', navNotes: 'Notes',
        title: 'Title', person: 'Owner or contact', note: 'Note', status: 'Status', save: 'Save', edit: 'Edit', cancel: 'Cancel',
        refresh: 'Refresh', retry: 'Retry the same request', loading: 'Loading…', saving: 'Working…', failed: 'Request failed.',
        saved: 'Saved.', unknown: 'The write result is unconfirmed. Retry the same request to avoid duplicate records.',
        storageBlocked: 'This tab cannot recover the pending request after a reload. Stay on this page to retry.',
        versionConflict: 'The record changed. Your input is still here. Copy what you need, cancel the edit and reopen the latest record.',
        addWaiting: 'New waiting item', editWaiting: 'Edit waiting item', waitingHelp: 'Follow-up dates are for reference only; no notifications are sent.',
        waitingFilter: 'Filter waiting items', due: 'Due to follow up', open: 'Waiting', done: 'Closed', all: 'All', follow_up_on: 'Follow-up date', emptyWaiting: 'No waiting items match this filter.',
        addRenewal: 'New renewal', editRenewal: 'Edit renewal', renewalHelp: 'Track both expiry and the last day to cancel. Review records by the date that needs action.',
        renewalFilter: 'Filter renewals', upcoming: 'Upcoming', active: 'Tracking', inactive: 'Inactive', expires_on: 'Expiry date',
        cancel_by: 'Last day to cancel', deadline: 'Action deadline', left: 'Days left', days: 'Look ahead (days)', amount: 'Amount in CNY (optional)', money: 'Amount (CNY)', auto_renew: 'Mark as auto-renewing',
        today: 'Today', autoRenewSet: 'Marked as auto-renewing', emptyRenewal: 'No renewals match this filter.',
        meetingHelp: 'Paste meeting notes. The model returns a reviewable preview; only items you select and confirm are written to this space.',
        meetingTitle: 'Meeting title', source: 'Source notes', modelConsent: 'I agree to send this title and transcript to the following model for the preview:',
         modelLabel: 'Analysis model', modelDefault: 'Follow DSH default', modelLoading: 'Loading DSH models…', modelRetry: 'Refresh models',
         modelMissing: 'The selected model is no longer listed. Refresh or pick another model. No automatic fallback.', modelPartial: 'Some providers did not return their models. Refresh to try again.',
         modelHint: 'Choose a model configured in DSH. Changing models can replace an unconfirmed preview, but never rewrites confirmed minutes. Remove anything you do not want to send first.',
         modelUnknown: 'Model not recorded for this older preview', previewReused: 'Opened an existing preview without calling a model.', previewDiscarded: 'The earlier preview was confirmed during analysis and was not replaced.',
        preview: 'Generate preview', recent: 'Recent meeting drafts', noRecent: 'No meeting drafts yet.', reopen: 'Open preview',
        previewReady: 'Preview ready. Review each item and its evidence.', previewHeading: 'Review extracted items', noItems: 'No items were extracted from these notes.',
        evidence: 'Source evidence', due_on: 'Date mentioned', noDueTime: 'Explicit deadlines are saved as dates without a time.',
        decision: 'Decision', task: 'Task', risk: 'Risk', question: 'Open question', waitingItem: 'Waiting item',
        selected: 'Selected', confirmWrite: 'Confirm and write selected items', applied: 'This draft was already processed and will not be written again.',
        lockedSelection: 'This draft already has a confirmed selection. You can finish writing those items, but you cannot change the selection.',
        resumeWrite: 'Continue writing confirmed items', draftPending: 'Confirmed, incomplete', rejected: 'Items skipped because their evidence could not be verified',
        results: 'Write results', item: 'Item', linked: 'Record ID', papertrail: 'This also lists previews generated by the agent in this space.',
         writeDestinations: 'Decisions, risks and questions go to Notes; actions go to Tasks; waiting items go to Waiting on others.',
         noteDestination: 'Notes', taskDestination: 'Tasks', waitingDestination: 'Waiting on others',
         timezone: 'Time zone', events: 'Today’s calendar', tasks: 'Due today', plans: 'Today’s check-ins', subscriptions: 'Subscriptions', search: 'Search', searchLabel: 'Search tasks, events, notes, plans, follow-ups and subscriptions in this space', searchHint: 'Up to 10 per group, including archived notes. No mail or transactions.', noResults: 'No matches.',
         planLabel: 'Plans', windowLabel: 'Look ahead (days)', windowHelp: 'Includes overdue. Choose 0 for due today or earlier.', preferenceError: 'Preference saved for this view only.',
         quickAdd: 'Quick add', addEvent: 'Event', addEntry: 'Transaction', completeNow: 'Complete', resolved: 'Replied', recordChanged: 'Record changed. Review its latest status.', dayChanged: 'The date changed. Check the refreshed day before checking in.', markToday: 'Check in', skipToday: 'Skip',
         urgent: 'High priority', updatedAt: 'Updated', actionSaved: 'Updated', verifyWrite: 'Could not confirm the change. Refresh to check.',
         overdueTasks: 'Past due', seeAll: 'View all', moreRows: 'Not shown', noAlerts: 'Shown here only; no notifications.',
         allDay: 'All day', overdue: 'Overdue', checkDone: 'Checked in', checkSkipped: 'Skipped', checkPending: 'Not checked in',
         openRecord: 'Open record', openDay: 'Open calendar day', openSection: 'Open list', openSubscription: 'Open subscriptions for this space', noTodayRows: 'Nothing here right now.', sectionUnavailable: 'This section could not be loaded.',
         resultCount: 'Items written', showingFirst: 'Only the first items are shown here. Open the list for all items:',
         navigationFailed: 'Could not open this page. Try opening it from the sidebar.', targetMissing: 'This record was not found. It may have been deleted.', targetAfterDraft: 'Your editor is unchanged. Save or cancel it to reveal the requested record.',
        writtenStatus: 'Written', skippedStatus: 'Skipped', failedStatus: 'Write failed',
      },
    };
    const css = `
/* Workspace desk. Shared headings and segmented buttons come from workspace.css. */
.wd-page{height:100%;min-width:0;box-sizing:border-box;overflow:auto;overscroll-behavior:contain;padding:calc(var(--dsh-frame-top-clearance,0px) + 22px) clamp(14px,3.2vw,44px) 52px;color:var(--dsw-alias-label-primary);font:inherit;font-size:14px;line-height:1.55;scrollbar-gutter:stable}
.wd-content{margin-inline:auto;display:grid;gap:16px;min-width:0;container:wd-pane / inline-size}
.wd-content>.dwp-heading{margin-bottom:0}.wd-content p{margin:0;overflow-wrap:anywhere}
.wd-content h2,.wd-content h3{margin:0;line-height:1.3;overflow-wrap:anywhere}.wd-content h2{font-size:19px;font-weight:650;letter-spacing:-.01em}.wd-content h3{font-size:15px;font-weight:650}
.wd-card{border:1px solid var(--dwp-line);border-radius:16px;padding:18px;background:color-mix(in srgb,var(--dwp-surface) 96%,transparent);min-width:0;box-shadow:0 1px 2px rgb(16 24 40 / 3%)}
.wd-hero{padding:clamp(16px,2.4%,24px);border-color:color-mix(in srgb,var(--dwp-line) 78%,var(--dwp-accent) 22%);background:radial-gradient(440px 170px at 100% -50%,color-mix(in srgb,var(--dwp-accent) 12%,transparent),transparent 72%),linear-gradient(140deg,color-mix(in srgb,var(--dwp-accent) 3%,var(--dwp-surface)),var(--dwp-surface) 54%)}
.wd-hero-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap}
.wd-kicker{color:var(--dwp-accent);font-size:11px;font-weight:700;letter-spacing:.14em;line-height:1.4;text-transform:uppercase}
.wd-hero-title{font-size:clamp(24px,3.2vw,34px)!important;font-weight:680!important;line-height:1.12!important;letter-spacing:-.03em!important;font-variant-numeric:tabular-nums}
.wd-stack{display:grid;gap:12px;min-width:0}.wd-stack[hidden]{display:none}.wd-row{display:flex;align-items:center;flex-wrap:wrap;gap:8px 10px;min-width:0}.wd-spread{justify-content:space-between}.wd-muted{color:var(--dwp-muted)}.wd-labeled{display:grid;gap:4px;min-width:0}
.wd-content :is(input,textarea,select,button){font:inherit;color:inherit;box-sizing:border-box}.wd-content button{padding:6px 12px;min-height:34px;border:1px solid var(--dwp-line);border-radius:9px;background:var(--dwp-surface);cursor:pointer;max-width:100%;overflow-wrap:anywhere;transition:background .16s,border-color .16s,color .16s,transform .08s}
.wd-content button:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover);border-color:var(--dsw-alias-border-l3)}
.wd-content button:active:not(:disabled){transform:translateY(1px)}
.wd-content button:disabled{opacity:.55;cursor:not-allowed}.wd-content :focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dwp-accent));outline-offset:2px}
.wd-content .wd-primary{background:var(--dwp-accent);border-color:var(--dwp-accent);color:var(--dsw-alias-label-primary-foreground);font-weight:600}.wd-content .wd-primary:hover:not(:disabled){background:color-mix(in srgb,var(--dwp-accent) 90%,var(--dwp-surface));border-color:color-mix(in srgb,var(--dwp-accent) 90%,var(--dwp-surface))}
.wd-content :is(input:not([type=checkbox]),textarea,select){width:100%;min-width:0;min-height:38px;border:1px solid var(--dwp-line);border-radius:10px;padding:6px 10px;background:var(--dwp-surface);transition:border-color .16s,box-shadow .16s}.wd-content textarea{resize:vertical}.wd-content .wd-source{min-height:132px;line-height:1.6}
.wd-content input[type=checkbox]{accent-color:var(--dwp-accent);inline-size:16px;block-size:16px;flex:none;margin:2px 0 0}.wd-check{display:flex;align-items:flex-start;gap:8px;cursor:pointer;min-width:0}
.wd-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 14px}.wd-full{grid-column:1/-1}
.wd-recent{overflow-wrap:anywhere}.wd-recent summary{cursor:pointer;font-weight:600}.wd-inline{border:0;margin:0;padding:0;min-width:0}
.wd-list{display:grid;gap:8px;list-style:none;padding:0;margin:0}.wd-list>li{border:1px solid var(--dwp-line);border-radius:11px;padding:11px 12px;min-width:0;overflow-wrap:anywhere;background:color-mix(in srgb,var(--dwp-ink) 1.5%,transparent);transition:background .16s,border-color .16s}.wd-list>li:hover{background:color-mix(in srgb,var(--dwp-ink) 3%,transparent)}.wd-list>li:has(input:checked){border-color:var(--dwp-accent);background:color-mix(in srgb,var(--dwp-accent) 6%,var(--dwp-surface))}
.wd-evidence{border-inline-start:2px solid var(--dwp-line);margin:6px 0 0 24px;padding-inline-start:9px;white-space:pre-wrap;color:var(--dwp-muted)}.wd-readtext{white-space:pre-wrap}.wd-chip{border:1px solid var(--dwp-line);border-radius:999px;padding:1px 8px;color:var(--dwp-muted);font-size:12px}.wd-row-text{flex:1 1 180px;min-width:0;overflow-wrap:anywhere}.wd-meta{color:var(--dwp-muted);font-size:12px;line-height:1.55}.wd-error{border-inline-start:3px solid var(--dsw-alias-state-error-primary);padding-inline-start:9px}.wd-note{border-inline-start:3px solid var(--dwp-accent);padding-inline-start:9px}
.wd-summary{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.wd-summary button{--wd-tone:var(--dwp-accent);position:relative;display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;gap:8px;min-height:92px;padding:12px 14px;text-align:start;border:1px solid color-mix(in srgb,var(--wd-tone) 18%,var(--dwp-line));border-radius:13px;background:color-mix(in srgb,var(--wd-tone) 6%,var(--dwp-surface))}
.wd-summary button::after{content:'→';position:absolute;inset-block-start:11px;inset-inline-end:12px;color:var(--wd-tone);font-size:14px;line-height:1;opacity:.65;transition:transform .16s,opacity .16s}
.wd-summary button:hover:not(:disabled){border-color:color-mix(in srgb,var(--wd-tone) 34%,var(--dwp-line));background:color-mix(in srgb,var(--wd-tone) 11%,var(--dwp-surface))}
.wd-summary button:hover::after{opacity:1;transform:translateX(2px)}
.wd-summary button[data-section=events]{--wd-tone:var(--dwp-success)}.wd-summary button[data-section=plans]{--wd-tone:var(--dwp-warn)}
.wd-summary .wd-stat-label{color:var(--dwp-muted);font-size:12px;font-weight:550;line-height:1.4}
.wd-summary strong{color:var(--dwp-ink);font-size:clamp(24px,2.6vw,30px);font-weight:680;line-height:1.05;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.wd-quick{display:flex;flex-wrap:wrap;align-items:center;gap:6px;min-width:0}.wd-quick-label{margin-inline-end:2px;color:var(--dwp-muted);font-size:11px;font-weight:650;letter-spacing:.08em;text-transform:uppercase}
.wd-quick button{min-height:32px;padding:5px 11px;border-radius:999px;border-color:color-mix(in srgb,var(--dwp-accent) 18%,var(--dwp-line));background:color-mix(in srgb,var(--dwp-accent) 6%,var(--dwp-surface));font-size:12.5px;font-weight:550}
.wd-quick button:hover:not(:disabled){border-color:color-mix(in srgb,var(--dwp-accent) 34%,var(--dwp-line));background:color-mix(in srgb,var(--dwp-accent) 12%,var(--dwp-surface))}
.wd-search{display:grid;gap:8px}.wd-search form{gap:8px}.wd-search input{min-height:40px;border-radius:11px;background:var(--dwp-surface)}.wd-search button[type=submit]{min-height:40px;padding-inline:16px}
.wd-today-grid{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(300px,1fr);gap:16px;align-items:start;min-width:0}
.wd-col{display:grid;gap:14px;min-width:0}
.wd-row-actions{display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:6px;flex:0 0 auto;margin-inline-start:auto}
.wd-row-actions button{min-height:31px;padding:4px 10px;font-size:12.5px}
.wd-card-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.wd-card-title{display:flex;align-items:center;gap:9px;min-width:0}
.wd-section-mark{display:grid;place-items:center;flex:none;inline-size:30px;block-size:30px;border:1px solid color-mix(in srgb,var(--wd-tone,var(--dwp-accent)) 18%,var(--dwp-line));border-radius:9px;color:var(--wd-tone,var(--dwp-accent));background:color-mix(in srgb,var(--wd-tone,var(--dwp-accent)) 9%,var(--dwp-surface))}
.wd-card[data-section=tasks]{--wd-tone:var(--dwp-accent)}.wd-card[data-section=events]{--wd-tone:var(--dwp-success)}.wd-card[data-section=plans]{--wd-tone:var(--dwp-warn)}.wd-card[data-section=waiting]{--wd-tone:var(--dwp-accent)}.wd-card[data-section=subscriptions]{--wd-tone:var(--dwp-success)}
.wd-badge{display:inline-grid;place-items:center;min-inline-size:22px;block-size:22px;padding:0 7px;border-radius:999px;color:var(--dwp-muted);background:color-mix(in srgb,var(--dwp-ink) 6%,transparent);font-size:11px;font-weight:650;line-height:1;font-variant-numeric:tabular-nums}
.wd-card-link{min-height:30px!important;padding:4px 9px!important;border-color:transparent!important;background:transparent!important;color:var(--dwp-muted);font-size:12px}
.wd-card-link:hover:not(:disabled){border-color:var(--dwp-line)!important;background:var(--dsw-alias-interactive-bg-hover)!important;color:var(--dwp-ink)}
.wd-pref{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 11px;border:1px solid var(--dwp-line-soft);border-radius:11px;background:color-mix(in srgb,var(--dwp-ink) 2.5%,transparent);font-size:12.5px}
.wd-content .wd-pref select{width:auto;min-height:32px;padding:3px 8px;border-radius:8px}
.wd-empty{margin:0;padding:20px 14px;border:1px dashed color-mix(in srgb,var(--dwp-line) 80%,var(--dwp-ink) 20%);border-radius:12px;color:var(--dwp-muted);font-size:13px;line-height:1.6;text-align:center;background:color-mix(in srgb,var(--dwp-ink) 1.5%,transparent)}
.wd-urgent{display:inline-flex;align-items:center;border-radius:999px;padding:1px 7px;margin-inline-end:8px;background:color-mix(in srgb,var(--dwp-accent) 10%,transparent);font-size:11px!important;line-height:1.6;color:var(--dwp-accent)}
.wd-past summary{cursor:pointer;padding-block:4px;color:var(--dwp-muted);font-size:12.5px;font-weight:600}.wd-past[open] summary{margin-block-end:6px}
.wd-itemActions button{min-width:4em}.wd-count{font-variant-numeric:tabular-nums}.wd-topnav{justify-self:start}
.wd-content .wd-more{align-self:flex-start;min-height:30px;padding:4px 10px;border-color:transparent;background:transparent;color:var(--dwp-muted);font-size:12px}
.wd-content .wd-more:hover:not(:disabled){color:var(--dwp-ink);border-color:var(--dwp-line);background:var(--dsw-alias-interactive-bg-hover)}
.wd-embedded{margin-inline:auto;margin-top:16px;min-width:0}
.wd-embedded[hidden]{display:none}
.wd-embedded>.dwp-page{height:auto;min-height:0;overflow:visible;padding:0;background:transparent}
.wd-embedded>.dwp-page>.dwp-content{max-width:none;margin-inline:0}
.wd-embedded>.dwp-page .dwp-heading{padding:14px 18px;margin-bottom:14px;border-radius:14px}
.wd-embedded>.dwp-page .dwp-mark{inline-size:36px;block-size:36px;border-radius:10px}
.wd-embedded>.dwp-page .dwp-heading h1{font-size:clamp(18px,2vw,22px)}
@container wd-pane (max-width:800px){.wd-today-grid{grid-template-columns:minmax(0,1fr)}}
@container wd-pane (max-width:560px){.wd-summary{grid-template-columns:repeat(auto-fit,minmax(96px,1fr))}.wd-grid{grid-template-columns:minmax(0,1fr)}.wd-card{padding:14px}.wd-evidence{margin-inline-start:0}.wd-content :is(input:not([type=checkbox]),textarea,select){font-size:16px}.wd-card-head{align-items:flex-start}}
@media(max-width:500px){.wd-page{padding-inline:12px}.wd-content :is(input:not([type=checkbox]),textarea,select){font-size:16px}.wd-hero-title{font-size:26px!important}}
@media (prefers-reduced-motion:reduce){.wd-content *{transition:none!important}}
` + workspaceCss;
    const emptyWaiting = { title: '', person: '', follow_up_on: '', note: '', status: 'open' };
    const emptyRenewal = { title: '', expires_on: '', cancel_by: '', auto_renew: false, amount: '', note: '', status: 'active' };
    const kindKey = kind => kind === 'waiting' ? 'waitingItem' : kind;
    const statusKey = status => ({ applied: 'writtenStatus', written: 'writtenStatus', created: 'writtenStatus', saved: 'writtenStatus', skipped: 'skippedStatus', failed: 'failedStatus' })[status];

    function Icon({ size = 18 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true },
        h('rect', { x: 4, y: 3, width: 16, height: 18, rx: 3 }), h('path', { d: 'M8 8h8M8 12h8m-8 4h4m2 0 1 1 2-2' }));
    }
    function SectionIcon({ section, size = 16 }) {
      const marks = {
        tasks: [['path', { d: 'M9 6h10M9 12h10M9 18h10' }], ['path', { d: 'm3.5 6 1.5 1.5L7.5 5M3.5 12 5 13.5 7.5 11M3.5 18 5 19.5 7.5 17' }]],
        events: [['rect', { x: 3, y: 5, width: 18, height: 16, rx: 3 }], ['path', { d: 'M8 3v4M16 3v4M3 10h18' }]],
        plans: [['path', { d: 'M4 12a8 8 0 1 0 2.4-5.7L4 8.5' }], ['path', { d: 'M4 4v4.5h4.5M9 12l2 2 4-4' }]],
        waiting: [['circle', { cx: 12, cy: 12, r: 8.5 }], ['path', { d: 'M12 7.5V12l3 2' }]],
        subscriptions: [['rect', { x: 3, y: 5, width: 18, height: 14, rx: 3 }], ['path', { d: 'M3 9h18M7 15h3' }], ['path', { d: 'M18 13.5a2 2 0 1 0 0 3' }]],
      };
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true },
        (marks[section] || marks.tasks).map(([tag, attrs], index) => h(tag, { key: index, ...attrs })));
    }
    function Button({ children, ...props }) { return h('button', { type: 'button', ...props }, children); }
    function Field({ label, full, children }) { return h('label', { className: 'wd-labeled' + (full ? ' wd-full' : '') }, h('span', null, label), children); }
    function Check({ label, ...props }) { return h('label', { className: 'wd-check' }, h('input', { type: 'checkbox', ...props }), h('span', null, label)); }
    function Alert({ children }) { return children ? h('p', { role: 'alert', className: 'wd-error' }, children) : null; }
    function Segments({ t, label, choices, labels, selected, onChange, top }) {
      return h('div', { className: 'dwp-segments' + (top ? ' wd-topnav' : ''), role: 'group', 'aria-label': t(label) }, choices.map(key => h(Button, { key, 'aria-pressed': key === selected, onClick: () => onChange(key) }, t(labels?.[key] || key))));
    }
    async function api(scope, action, args, signal) {
      try {
        const response = await fetch('/api/workspace-desk/' + scope + '/' + action, { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'X-DSH-Desk-UI': '1' }, body: JSON.stringify(args), signal });
        const result = await response.json();
        if (!response.ok || !result?.ok) {
          const error = new Error(result?.error?.message || '');
          error.code = result?.error?.code;
          error.uncertain = response.status >= 500 || !error.code || ['STORAGE_ERROR', 'REQUEST_FAILED', 'PARTIAL_FAILURE', 'WRITE_INCOMPLETE', 'APPLY_INCOMPLETE'].includes(error.code);
          throw error;
        }
        if (result.value === undefined) throw new Error();
        return result.value;
      } catch (error) {
        if (error.uncertain === undefined) error.uncertain = true;
        throw error;
      }
    }
    function useOperation(scope) {
      const operation = useRef(null), [busy, setBusy] = useState(false);
      useEffect(() => () => { operation.current?.abort(); operation.current = null; }, []);
      return { busy, locked: () => !!operation.current, async run(action, args) {
        if (operation.current) return null;
        const controller = new AbortController();
        operation.current = controller; setBusy(true);
        try {
          const value = await api(scope, action, args, controller.signal);
          return controller.signal.aborted ? null : { value };
        } catch (error) { return controller.signal.aborted ? null : { error }; }
        finally { if (operation.current === controller) { operation.current = null; setBusy(false); } }
      } };
    }
    function useList(scope, action, active, options, revision) {
      const [state, setState] = useState({ loading: true }), fingerprint = JSON.stringify(options);
      useEffect(() => {
        if (!active) return;
        const controller = new AbortController();
        const previous = state => action === 'today' && state.scope === scope ? state : {};
        setState(old => ({ ...previous(old), loading: true, error: null }));
        api(scope, action, JSON.parse(fingerprint), controller.signal).then(
          value => { if (!controller.signal.aborted) setState({ value, fingerprint, revision, scope, updated: Date.now() }); },
          error => { if (!controller.signal.aborted) setState(old => ({ ...previous(old), loading: false, error })); },
        );
        return () => controller.abort();
      }, [scope, action, active, fingerprint, revision]);
      return state;
    }

    function storedRecord(key) {
      try {
        const data = JSON.parse(sessionStorage.getItem(key) || 'null');
        return typeof data?.request_id === 'string' && typeof data.item?.title === 'string' ? data : null;
      } catch { return null; }
    }
    function recordFields(blank, record) {
      return Object.fromEntries(Object.keys(blank).map(key => [key, record?.[key] ?? blank[key]]));
    }
    function Records({ t, scope, active, kind, showScope = false, target = null }) {
      const scopeLabel = showScope ? t(scope) : null;
      const waiting = kind === 'waiting', blank = waiting ? emptyWaiting : emptyRenewal;
      const storageKey = 'workspace-desk:record:' + scope + ':' + kind;
      const [recovered] = useState(() => storedRecord(storageKey));
      const [view, setView] = useState(waiting ? 'due' : 'upcoming'), [days, setDays] = useState(30), [revision, reload] = useState(0);
      const [form, setForm] = useState(() => recovered ? { record: recovered.item.id ? { id: recovered.item.id, version: recovered.version } : null, fields: recordFields(blank, recovered.item) } : null);
      const [pending, setPending] = useState(recovered), [warning, setWarning] = useState(false), [notice, setNotice] = useState(''), [error, setError] = useState('');
      const listRevision = React.useMemo(() => ({ revision, target }), [revision, target]);
      const list = useList(scope, kind + '_list', active, !waiting && view === 'upcoming' ? { view, days } : { view }, listRevision);
      const op = useOperation(scope), formTitle = useRef(null), targetRef = useRef(null), focusedTarget = useRef(null);
      const targetReady = !!target?.id && list.revision === listRevision && list.fingerprint === '{"view":"all"}' && view === 'all';
      useEffect(() => { if (active && target?.id) setView('all'); }, [active, target]);
      useEffect(() => {
        if (active && !form && targetReady && targetRef.current && focusedTarget.current !== target) {
          focusedTarget.current = target;
          targetRef.current.focus();
        }
      }, [active, form, targetReady, list.value, target]);
      const locked = op.busy || !!pending;
      const retain = args => {
        setPending(args);
        try {
          if (args) sessionStorage.setItem(storageKey, JSON.stringify(args));
          else sessionStorage.removeItem(storageKey);
          setWarning(false);
        } catch { setWarning(!!args); }
      };
      const start = record => {
        setForm({ record, fields: recordFields(blank, record) }); setNotice(''); setError('');
      };
      useEffect(() => {
        if (active && target?.create && !form && !locked && focusedTarget.current !== target) {
          focusedTarget.current = target;
          start(null);
        }
      }, [active, target, !!form, locked]);
      useEffect(() => { if (active && form) formTitle.current?.focus(); }, [active, !!form]);
      const setField = (key, value) => setForm(old => ({ ...old, fields: { ...old.fields, [key]: value } }));
      const save = async args => {
        if (op.locked()) return;
        retain(args); setError(''); setNotice('');
        const result = await op.run(kind + '_save', args);
        if (!result) return;
        if (result.error) {
          if (!result.error.uncertain) retain(null);
          setError(result.error.code === 'VERSION_CONFLICT' ? t('versionConflict') : (result.error.message || t('failed')));
          return;
        }
        const saved = result.value.item;
        if (saved) {
          if (waiting && saved.status === 'done') setView('all');
          else if (waiting && view === 'due' && (!saved.follow_up_on || !list.value?.today || saved.follow_up_on > list.value.today)) setView('open');
          else if (!waiting && saved.status === 'inactive') setView('all');
          else if (!waiting && view === 'upcoming') setView('active');
        }
        retain(null); setForm(null); setNotice(t('saved')); reload(n => n + 1);
      };
      const submit = event => {
        event.preventDefault();
        if (locked || !form || !form.fields.title.trim()) return;
        const { record, fields } = form;
        const item = Object.fromEntries(Object.entries(fields).filter(([, value]) => value !== '').map(([key, value]) => [key, typeof value === 'string' ? value.trim() : value]).filter(([, value]) => value !== ''));
        if (record) item.id = record.id;
        void save({ item, ...(record ? { version: record.version } : {}), request_id: crypto.randomUUID() });
      };
      const text = (key, props = {}, full = false) => h(Field, { label: t(key), full }, h('input', { ...props, value: form.fields[key], onChange: event => setField(key, event.target.value) }));
      return h('section', { hidden: !active, className: 'wd-stack', 'aria-label': t(kind) },
        h('div', { className: 'wd-card wd-stack' }, h('div', { className: 'wd-row wd-spread' }, h('h2', null, scopeLabel || t(kind)),
          h('div', { className: 'wd-row' }, h(Button, { onClick: () => reload(n => n + 1), disabled: list.loading }, t('refresh')), h(Button, { className: 'wd-primary', disabled: !!form, onClick: () => start(null) }, t(waiting ? 'addWaiting' : 'addRenewal')))),
          h('p', { className: 'wd-muted' }, t(waiting ? 'waitingHelp' : 'renewalHelp')),
          h('div', { className: 'wd-row' }, h(Segments, { t, label: waiting ? 'waitingFilter' : 'renewalFilter', choices: waiting ? ['due', 'open', 'all'] : ['upcoming', 'active', 'all'], selected: view, onChange: setView }),
            !waiting && view === 'upcoming' && h(Field, { label: t('days') }, h('select', { value: days, onChange: e => setDays(Number(e.target.value)) }, [7, 30, 90].map(day => h('option', { key: day, value: day }, day)))))),
        form && h('form', { className: 'wd-card wd-stack', onSubmit: submit }, h('h3', null, t(waiting ? (form.record ? 'editWaiting' : 'addWaiting') : (form.record ? 'editRenewal' : 'addRenewal'))),
          h('fieldset', { className: 'wd-inline wd-grid', disabled: locked },
            text('title', { ref: formTitle, required: true, maxLength: 200 }, true),
            ...(waiting ? [text('person', { maxLength: 120 }), text('follow_up_on', { type: 'date', min: '0001-01-01', max: '9999-12-31' })] : [text('expires_on', { type: 'date', required: true, min: '0001-01-01', max: '9999-12-31' }), text('cancel_by', { type: 'date', min: '0001-01-01', max: '9999-12-31' }), text('amount', { inputMode: 'decimal', pattern: '(0|[1-9][0-9]{0,8})([.][0-9]{1,2})?', maxLength: 12 }), h(Check, { checked: form.fields.auto_renew, onChange: e => setField('auto_renew', e.target.checked), label: t('auto_renew') })]),
            h(Field, { label: t('status') }, h('select', { value: form.fields.status, onChange: e => setField('status', e.target.value) }, (waiting ? ['open', 'done'] : ['active', 'inactive']).map(status => h('option', { key: status, value: status }, t(status))))),
            h(Field, { label: t('note'), full: true }, h('textarea', { maxLength: 4000, rows: 3, value: form.fields.note, onChange: e => setField('note', e.target.value) }))),
          h(Alert, null, error), warning && h(Alert, null, t('storageBlocked')), pending && !op.busy && h('div', { className: 'wd-note wd-stack' }, h('p', { role: 'status' }, t('unknown')), h('div', null, h(Button, { onClick: () => void save(pending) }, t('retry')))),
          h('div', { className: 'wd-row' }, h('button', { className: 'wd-primary', type: 'submit', disabled: locked || !form.fields.title.trim() }, t(op.busy ? 'saving' : 'save')), h(Button, { disabled: locked, onClick: () => { setForm(null); setError(''); } }, t('cancel')))),
        notice && h('p', { className: 'wd-note', role: 'status' }, notice),
        h('div', { className: 'wd-card wd-stack', 'aria-busy': !!list.loading },
          list.value?.today && h('p', { className: 'wd-meta' }, t('today') + ' · ' + list.value.today),
          active && target?.id && form && focusedTarget.current !== target && h('p', { role: 'status', className: 'wd-note' }, t('targetAfterDraft')),
          targetReady && !list.value?.items.some(row => row.id === target.id) && h(Alert, null, t('targetMissing')),
          list.loading ? h('p', { role: 'status', className: 'wd-muted' }, t('loading')) : list.error ? h(Alert, null, list.error.message || t('failed')) : list.value?.items?.length ?
            h('ul', { className: 'wd-list' }, list.value.items.map(record => h('li', { key: record.id, ...(record.id === target?.id ? { ref: targetRef, tabIndex: -1, 'aria-current': 'true' } : {}) }, h('div', { className: 'wd-row wd-spread' },
              h('div', { className: 'wd-row-text' }, h('h3', null, record.title),
                h('p', { className: 'wd-meta' },
                  (waiting ? [[t(record.status)], record.person && [t('person'), record.person], record.follow_up_on && [t('follow_up_on'), record.follow_up_on]] : [[t(record.status)], [t('expires_on'), record.expires_on], record.cancel_by && [t('cancel_by'), record.cancel_by], record.deadline && [t('deadline'), record.deadline], Number.isInteger(record.days_left) && [t('left'), record.days_left], record.auto_renew && [t('autoRenewSet')], record.amount != null && [t('money'), record.amount]]).filter(Boolean).map(bits => bits.join('：')).join(' · ')),
                record.note && h('p', { className: 'wd-readtext' }, record.note)),
              h('div', { className: 'wd-itemActions' }, h(Button, { disabled: !!form, onClick: () => start(record), 'aria-label': t('edit') + ' · ' + record.title }, t('edit'))))))) :
            h('p', { className: 'wd-muted' }, t(waiting ? 'emptyWaiting' : 'emptyRenewal'))));
    }

    function storedMeeting(scope) {
      try {
        const data = JSON.parse(sessionStorage.getItem('workspace-desk:meeting:' + scope) || 'null');
        const id = typeof data?.id === 'string' ? data.id : '';
        const p = data?.pending;
        const pending = id && p?.id === id && typeof p.request_id === 'string' && Array.isArray(p.selected_ids) && p.selected_ids.every(x => typeof x === 'string') ? p : null;
        return { id, pending };
      } catch { return { id: '', pending: null }; }
    }
    const modelKey = (provider, model) => JSON.stringify([provider, model]);
    const storedModel = scope => { try { return localStorage.getItem('workspace-desk:model:' + scope) || ''; } catch { return ''; } };
    const modelLabel = (name, id) => name && name !== id ? `${name} (${id})` : id;
    function modelName(directory, route) {
      if (!route) return '';
      const group = directory?.providers.find(g => g.id === route.provider);
      return modelLabel(group?.name, route.provider) + ' / ' + modelLabel(group?.models.find(m => m.id === route.model)?.name, route.model);
    }
    function Meeting({ t, scope, active, go }) {
      const [resume] = useState(() => storedMeeting(scope));
      const [title, setTitle] = useState(''), [source, setSource] = useState(''), [consent, setConsent] = useState('');
      const [model, setModel] = useState(() => storedModel(scope)), [modelRevision, reloadModels] = useState(0);
      const [draft, setDraft] = useState(null), [picked, setPicked] = useState([]), [pending, setPending] = useState(resume.pending), [report, setReport] = useState(null);
      const [warning, setWarning] = useState(false), [notice, setNotice] = useState(''), [error, setError] = useState(''), [revision, reload] = useState(0);
      const resumed = useRef(false), focus = useRef(null), resultHeading = useRef(null), focusResult = useRef(false), op = useOperation(scope);
      const recent = useList(scope, 'meeting_list', active, {}, revision);
      const catalog = useList(scope, 'meeting_models', active, {}, modelRevision);
      const directory = catalog.value;
      const explicitRoute = model && directory?.providers.flatMap(g => g.models.map(m => ({provider:g.id,model:m.id}))).find(r => modelKey(r.provider,r.model) === model);
      const effectiveRoute = model ? explicitRoute : directory?.default;
      const approvalKey = effectiveRoute ? JSON.stringify([model,effectiveRoute.provider,effectiveRoute.model]) : '';
      const chooseModel = value => {
        setModel(value); setConsent('');
        try { localStorage.setItem('workspace-desk:model:' + scope,value); } catch { /* selection remains available for this visit */ }
      };
      const refreshModels = () => { setConsent(''); reloadModels(n => n + 1); };
      const clear = () => { setError(''); setNotice(''); setReport(null); };
      const persist = (id, op) => {
        try { sessionStorage.setItem('workspace-desk:meeting:' + scope, JSON.stringify({ id, pending: op })); setWarning(false); }
        catch { setWarning(!!op); }
      };
      const open = async (id, retry = pending, preserveError = false) => {
        if (!id || op.locked() || (pending && pending.id !== id)) return false;
        if (!preserveError) clear();
        const result = await op.run('meeting_get', { id });
        if (!result) return false;
        if (result.error) { setError(result.error.message || t('failed')); return true; }
        setDraft(result.value); setPicked(retry?.selected_ids || result.value.locked_ids || []);
        setReport(result.value.results?.length ? result.value.results : null); persist(result.value.id, retry);
        return true;
      };
      useEffect(() => {
        if (active && !resumed.current && resume.id) void open(resume.id, resume.pending).then(handled => { if (handled) resumed.current = true; });
      }, [active]);
      useEffect(() => { if (active && draft?.id) focus.current?.focus(); }, [active, draft?.id]);
      useEffect(() => {
        if (active && focusResult.current && resultHeading.current) {
          focusResult.current = false;
          resultHeading.current.focus();
        }
      }, [active, report]);
      const preview = async event => {
        event.preventDefault();
        if (op.locked() || pending || !approvalKey || consent !== approvalKey || !title.trim() || !source.trim()) return;
        clear(); setConsent(''); setDraft(null); setPicked([]); persist('', null);
        const result = await op.run('meeting_preview', { title: title.trim(), source, consent:true, ...(model ? {model:effectiveRoute} : {expected_default:effectiveRoute}) });
        if (!result) return;
        if (result.error) {
          if (['MODEL_CHANGED','MODEL_UNAVAILABLE'].includes(result.error.code)) refreshModels();
          setError(result.error.message || t('failed')); return;
        }
        setDraft(result.value); setPicked(result.value.locked_ids || []);
        if (result.value.id) persist(result.value.id, null);
        setNotice(t(result.value.discarded ? 'previewDiscarded' : result.value.reused ? 'previewReused' : 'previewReady')); reload(n => n + 1);
      };
      const apply = async args => {
        if (op.locked()) return;
        clear(); setPending(args); persist(args.id, args);
        const result = await op.run('meeting_apply', args);
        if (!result) return;
        if (result.error) {
          // A failed multi-record commit can be partial; retain the exact selection and idempotency key.
          const code = result.error.code;
          const definite = !result.error.uncertain && ['NOT_FOUND', 'VALIDATION', 'CAPACITY', 'SELECTION_LOCKED', 'IDEMPOTENCY_CONFLICT'].includes(code);
          if (definite) { setPending(null); persist(args.id, null); }
          setError(result.error.message || t('failed'));
          if (definite && ['VALIDATION', 'SELECTION_LOCKED', 'IDEMPOTENCY_CONFLICT'].includes(code)) await open(args.id, null, true);
          return;
        }
        setPending(null); persist(args.id, null); focusResult.current = true; setReport(result.value.applied || []);
        setDraft(old => old && { ...old, applied: true, locked_ids: args.selected_ids }); reload(n => n + 1);
      };
      const busy = op.busy || !!pending;
      const confirmed = draft?.locked_ids?.length > 0;
      const selected = new Set(confirmed ? draft.locked_ids : picked);
      return h('section', { hidden: !active, className: 'wd-stack', 'aria-label': t('meeting') },
        h('form', { className: 'wd-card wd-stack', onSubmit: preview }, h('h2', null, t('meeting')), h('p', { className: 'wd-muted' }, t('meetingHelp')),
          h('fieldset', { className: 'wd-inline wd-stack', disabled: busy },
            h(Field, { label: t('meetingTitle') }, h('input', { required: true, maxLength: 200, value: title, onChange: e => { setTitle(e.target.value); setConsent(''); } })),
            h(Field, { label: t('source') }, h('textarea', { required: true, className: 'wd-source', rows: 6, maxLength: 50000, value: source, onChange: e => { setSource(e.target.value); setConsent(''); } })),
            h(Field, { label:t('modelLabel') }, h('select', {value:model,disabled:!directory,onChange:e=>chooseModel(e.target.value)},
              h('option',{value:''},t('modelDefault')+(directory?.default ? ' · '+modelName(directory,directory.default) : '')),
              model && !explicitRoute && h('option',{value:model,disabled:true},t('modelMissing')),
              directory?.providers.filter(g=>g.models.length).map(g=>h('optgroup',{key:g.id,label:modelLabel(g.name,g.id)},g.models.map(m=>h('option',{key:m.id,value:modelKey(g.id,m.id)},modelLabel(m.name,m.id))))))),
            h('div',{className:'wd-row'},h(Button,{disabled:catalog.loading,onClick:refreshModels},t('modelRetry')),
              catalog.loading && h('span',{role:'status',className:'wd-muted'},t('modelLoading')),
              directory?.providers.some(g=>g.unavailable) && h('span',{className:'wd-muted'},t('modelPartial'))),
            h(Alert,null,catalog.error?.message || (directory && model && !explicitRoute ? t('modelMissing') : '')),
            h('p',{className:'wd-muted'},t('modelHint')),
            h(Check, { label:t('modelConsent')+' '+(effectiveRoute ? modelName(directory,effectiveRoute) : '—'), disabled:!approvalKey, checked:!!approvalKey && consent===approvalKey, onChange:e=>setConsent(e.target.checked ? approvalKey : '') }),
            h('div', null, h('button', { type:'submit', className:'wd-primary', disabled:!approvalKey || consent!==approvalKey || !title.trim() || !source.trim() }, t('preview'))))),
        h('details', { className: 'wd-card wd-recent' }, h('summary', null, t('recent')),
          h('div', { className: 'wd-stack' }, h('p', { className: 'wd-muted' }, t('papertrail')),
            h('div', null, h(Button, { disabled: recent.loading, onClick: () => reload(n => n + 1) }, t('refresh'))),
            recent.loading ? h('p', { role: 'status' }, t('loading')) : recent.error ? h(Alert, null, recent.error.message || t('failed')) : recent.value?.items?.length ?
              h('ul', { className: 'wd-list' }, recent.value.items.map(entry => h('li', { key: entry.id, className: 'wd-row wd-spread' },
                h('div', { className: 'wd-row-text' }, h('strong', null, entry.title), entry.applied ? h('p', { className: 'wd-meta' }, t('applied')) : entry.locked_ids?.length ? h('p', { className: 'wd-meta' }, t('draftPending')) : null),
                h(Button, { disabled: busy, onClick: () => void open(entry.id), 'aria-label': t('reopen') + ' · ' + entry.title }, t('reopen'))))) : h('p', null, t('noRecent')))),
        h(Alert, null, error), op.busy && h('p', { role: 'status', className: 'wd-muted' }, t('saving')), notice && h('p', { role: 'status', className: 'wd-note' }, notice),
        warning && h(Alert, null, t('storageBlocked')),
        pending && !op.busy && h('div', { className: 'wd-card wd-stack' }, h('p', { role: 'status', className: 'wd-note' }, t('unknown')),
          h('div', null, h(Button, { className: 'wd-primary', onClick: () => void apply(pending) }, t('retry')))),
        draft && h('div', { className: 'wd-card wd-stack' }, h('h2', { ref: focus, tabIndex: -1 }, t('previewHeading') + ' · ' + draft.title),
          h('p',{className:'wd-meta'},t('modelLabel')+'：'+(draft.analysis_model ? modelName(directory,draft.analysis_model) : t('modelUnknown'))),
          draft.applied ? h('p', { role: 'status', className: 'wd-note' }, t('applied')) : confirmed ? h('p', { className: 'wd-note' }, t('lockedSelection')) : h('p', { className: 'wd-muted' }, t('writeDestinations') + ' ' + t('noDueTime')),
          draft.rejected > 0 && h('p', { className: 'wd-meta' }, t('rejected') + '：' + draft.rejected),
          draft.items.length ? h('ul', { className: 'wd-list' }, draft.items.map(row => h('li', { key: row.id },
            h(Check, { checked: selected.has(row.id), disabled: busy || draft.applied || confirmed, onChange: e => { const checked = e.target.checked; setPicked(ids => checked ? [...ids, row.id] : ids.filter(id => id !== row.id)); }, label:
              h('span', null, h('span', { className: 'wd-chip' }, t(kindKey(row.kind))), ' ', h('strong', null, row.title),
                (row.person || row.due_on) && h('span', { className: 'wd-meta' }, ' · ', [row.person && t('person') + '：' + row.person, row.due_on && t('due_on') + '：' + row.due_on].filter(Boolean).join(' · '))) }),
            row.evidence && h('blockquote', { className: 'wd-evidence' }, h('strong', null, t('evidence') + '：'), row.evidence)))) : h('p', { className: 'wd-muted' }, t('noItems')),
          draft.id && !draft.applied && h('div', { className: 'wd-row wd-spread' }, h('p', { className: 'wd-count', role: 'status' }, t('selected') + '：' + selected.size),
            h(Button, { className: 'wd-primary', disabled: busy || !selected.size, onClick: () => void apply({ id: draft.id, selected_ids: draft.items.filter(item => selected.has(item.id)).map(item => item.id), request_id: crypto.randomUUID() }) }, t(confirmed ? 'resumeWrite' : 'confirmWrite')))),
        report && h('div', { className: 'wd-card wd-stack' }, h('h3', { ref: resultHeading, tabIndex: -1 }, `${t('results')} · ${t('resultCount')}: ${report.length}`),
          h('ul', { className: 'wd-list' }, report.map(row => {
            const title = draft?.items.find(item => item.id === row.id)?.title || t(kindKey(row.kind));
            const destination = row.kind === 'task' ? ['taskDestination', scope + '-tasks', { id: row.target_id }]
              : row.kind === 'waiting' ? ['waitingDestination', scope + '-desk', { area: 'waiting', id: row.target_id }]
              : ['noteDestination', scope + '-notes', { id: row.target_id }];
            return h('li', { key: row.id, className: 'wd-row wd-spread' },
              h('div', { className: 'wd-row-text' }, h('strong', null, title), ' · ', statusKey(row.status) ? t(statusKey(row.status)) : row.status),
              row.target_id && h(Button, { onClick: () => go(destination[1], destination[2]), 'aria-label': `${t('openRecord')} · ${title}` }, `${t('openRecord')} · ${t(destination[0])}`));
          }))));
    }
    function todayDestination(scope, section, date, id) {
      if (section === 'events') return [scope + '-calendar', { date, id }];
      if (section === 'tasks') return [scope + '-tasks', id ? { id } : { group: 'dueToday' }];
      if (section === 'plans') return [scope + '-plans', { id }];
      if (section === 'waiting') return [scope + '-desk', { area: 'waiting', id }];
      return ['personal-ledger', { area: 'subscriptions', scope, id }];
    }
    function SpaceSearch({ scope, t, go, active }) {
      const [term, setTerm] = useState(''), [query, setQuery] = useState(''), [revision, retry] = useState(0);
      const list = useList(scope, 'search', active && !!query, { query }, revision);
      const result = query && list.scope === scope && list.fingerprint === JSON.stringify({ query }) ? list.value : null;
      const labels = { tasks: 'taskDestination', events: 'addEvent', notes: 'noteDestination', plans: 'planLabel', waiting: 'waitingDestination', subscriptions: 'subscriptions' };
      const open = (section, id) => {
        if (section === 'notes') go(scope + '-notes', { id });
        else if (section === 'events') go(scope + '-calendar', { id, record: true });
        else go(...todayDestination(scope, section, null, id));
      };
      return h('div', { className: 'wd-stack wd-search' },
        h('form', { className: 'wd-row', role: 'search', onSubmit: e => { e.preventDefault(); setQuery(term.trim()); retry(n => n + 1); } },
          h('div', { className: 'wd-row-text' }, h('input', { type: 'search', maxLength: 120, value: term, placeholder: t('searchLabel'), 'aria-label': t('searchLabel'),
            onChange: e => { setTerm(e.target.value); setQuery(''); } })),
          h(Button, { type: 'submit', disabled: !term.trim() }, t('search'))),
        query && h('p', { className: 'wd-meta' }, t('searchHint')),
        query && list.loading && h('p', { role: 'status' }, t('loading')),
        query && list.error && h(Alert, null, list.error.message || t('failed')),
        result && Object.values(result.sections).every(data => data.count === 0) && h('p', { role: 'status' }, t('noResults')),
        result && Object.entries(result.sections).map(([section, data]) => data.count === 0 ? null :
          h('div', { key: section, className: 'wd-stack' }, h('h3', null, t(labels[section]) + (data.unavailable ? '' : ` (${data.count})`)),
            data.unavailable ? h(Alert, null, t('sectionUnavailable')) : h('div', { className: 'wd-row' },
              data.items.map(row => h(Button, { key: row.id, onClick: () => open(section, row.id) }, row.title))))));
    }
    async function writeToday(scope, section, row, day, status, signal) {
      if (section === 'waiting') {
        const { items } = await api(scope, 'waiting_list', { view:'open' }, signal);
        const current = items.find(item => item.id === row.id && item.version === row.version);
        if (!current) return { code:'VERSION_CONFLICT' };
        const { id, title, person, note, follow_up_on, version } = current;
        await api(scope, 'waiting_save', { item:{ id, title, person, note, follow_up_on, status:'done' }, version, request_id:crypto.randomUUID() }, signal);
        return { saved:true };
      }
      const task = section === 'tasks';
      const target = task ? 'planner' : 'plans';
      const args = { id: row.id, version: row.version, status,
        ...(task ? { kind: 'tasks' } : { date: day, today_only: true, note: '', request_id: crypto.randomUUID() }) };
      const response = await fetch(`/api/split-${target}/${scope}/${task ? 'status' : 'checkin'}`, {
        method: 'POST', credentials: 'same-origin', signal,
        headers: { 'Content-Type': 'application/json', [task ? 'X-DSH-Planner-UI' : 'X-DSH-Plans-UI']: '1' }, body: JSON.stringify(args),
      });
      const result = await response.json();
      if (!response.ok || !result?.ok) return { code: result?.error?.code, error: result?.error?.message || '' };
      return { saved: true };
    }
    function Today({ t, locale, scope, active, go }) {
      const [revision, reload] = useState(0), [feedback, setFeedback] = useState(null), [busy, setBusy] = useState(false);
      const operation = useRef(null);
      const preference = 'workspace:subscriptionDays:' + scope;
      const [days, setDays] = useState(() => {
        try { const n = Number(localStorage.getItem(preference) ?? 7); return [0, 1, 3, 7, 30].includes(n) ? n : 7; }
        catch { return 7; }
      });
      const [temporary, setTemporary] = useState(false);
      const list = useList(scope, 'today', active, { days }, revision);
      const snapshot = list.scope === scope ? list.value : null;
      const refresh = useCallback(() => reload(n => n + 1), []);
      useEffect(() => () => operation.current?.abort(), []);
      useEffect(() => {
        if (!active) return;
        const update = () => { if (!document.hidden && !operation.current) refresh(); };
        const timer = setInterval(update, 60_000);
        window.addEventListener('focus', update);
        document.addEventListener('visibilitychange', update);
        return () => {
          clearInterval(timer);
          window.removeEventListener('focus', update);
          document.removeEventListener('visibilitychange', update);
        };
      }, [active, refresh]);
      const act = async (section, row, status) => {
        if (operation.current || list.loading || list.error) return;
        const controller = new AbortController();
        operation.current = controller; setBusy(true); setFeedback(null);
        try {
          const result = await writeToday(scope, section, row, snapshot.today, status, controller.signal);
          const message = result.code === 'DAY_CHANGED' ? t('dayChanged') : result.code === 'VERSION_CONFLICT' ? t('recordChanged') : result.error;
          if (!controller.signal.aborted) setFeedback({ ok: result.saved, text: result.saved ? `${t('actionSaved')} · ${row.title}` : message || t('verifyWrite') });
        } catch (error) {
          if (!controller.signal.aborted) setFeedback({ text: error.code === 'VERSION_CONFLICT' ? t('recordChanged') : t('verifyWrite') });
        } finally {
          operation.current = null;
          if (!controller.signal.aborted) { setBusy(false); refresh(); }
        }
      };
      const timestamp = value => new Intl.DateTimeFormat(locale, { timeZone: snapshot.timezone, dateStyle: 'short', timeStyle: 'short' }).format(new Date(value));
      const rowDetail = (section, row) => {
        if (section === 'plans') return t(row.checkin === 'done' ? 'checkDone' : row.checkin === 'skipped' ? 'checkSkipped' : 'checkPending');
        if (section === 'events') return row.all_day ? t('allDay') : timestamp(row.occurrence_start);
        const date = row.due_at ? timestamp(row.due_at) : row.due_on || row.follow_up_on || row.deadline;
        return [row.overdue && t('overdue'), date].filter(Boolean).join(' · ');
      };
      const open = (section, row) => go(...todayDestination(scope, section, row?.calendar_date || snapshot.today, row?.id));
      const action = (section, row, status, label) => h(Button, {
        disabled: busy || !!list.loading || !!list.error || !Number.isInteger(row.version),
        onClick: () => act(section, row, status), 'aria-label': `${t(label)} · ${row.title}`,
      }, t(label));
      const rows = (section, items) => h('ul', { className: 'wd-list' }, items.map(row => {
        const label = t(section === 'events' ? 'openDay' : 'openRecord');
        return h('li', { key: `${row.id}:${row.occurrence_start || ''}`, className: 'wd-row wd-spread' },
          h('div', { className: 'wd-row-text' }, row.priority === 'high' && h('strong', { className: 'wd-urgent' }, t('urgent')),
            h('strong', null, row.title), h('p', { className: 'wd-meta' }, rowDetail(section, row))),
          h('div', { className: 'wd-row-actions' },
            section === 'tasks' && action(section, row, 'done', 'completeNow'),
            section === 'waiting' && action(section, row, 'done', 'resolved'),
            section === 'plans' && !row.checkin && action(section, row, 'done', 'markToday'),
            section === 'plans' && !row.checkin && action(section, row, 'skipped', 'skipToday'),
            h(Button, { onClick: () => open(section, row), 'aria-label': `${label} · ${row.title}` }, label)));
      }));
      const count = (section, data) => section === 'plans' ? `${data.completed}/${data.count}` : section === 'tasks' ? data.count - data.overdue : data.count;
      const card = section => {
        const data = section === 'subscriptions' && list.fingerprint !== JSON.stringify({ days }) ? { unavailable: true, changing: !list.error } : snapshot.sections[section];
        const current = data.items?.filter(row => section !== 'tasks' || !row.overdue) || [];
        const past = section === 'tasks' && data.overdue ? data.items.filter(row => row.overdue) : [];
        return h('div', { className: 'wd-card wd-stack', key: section, 'data-section': section },
          h('div', { className: 'wd-card-head' },
            h('div', { className: 'wd-card-title' },
              h('span', { className: 'wd-section-mark' }, h(SectionIcon, { section })),
              h('h3', null, t(section)),
              !data.unavailable && h('span', { className: 'wd-badge' }, String(count(section, data)))),
            h(Button, { className: 'wd-card-link', onClick: () => open(section), 'aria-label': `${t('openSection')} · ${t(section)}` }, t('openSection'))),
          section === 'subscriptions' && h('div', { className: 'wd-stack' },
            h('label', { className: 'wd-pref' }, t('windowLabel'), h('select', { value: days, onChange: e => {
              setDays(Number(e.target.value));
              try { localStorage.setItem(preference, e.target.value); setTemporary(false); } catch { setTemporary(true); }
            } }, [0, 1, 3, 7, 30].map(n => h('option', { key: n, value: n }, n)))),
            h('p', { className: 'wd-meta' }, t('windowHelp') + ' ' + t('noAlerts')),
            temporary && h('p', { role: 'status' }, t('preferenceError'))),
          data.changing ? h('p', { role:'status' }, t('loading')) : data.unavailable ? h(Alert, null, t('sectionUnavailable')) : current.length ? rows(section, current) : h('p', { className: 'wd-empty' }, t('noTodayRows')),
          section === 'tasks' && data.overdue > 0 && h('details', { className: 'wd-past' },
            h('summary', null, `${t('overdueTasks')} (${data.overdue})`), rows(section, past),
            past.length < data.overdue && h(Button, { className: 'wd-more', onClick: () => go(scope + '-tasks', { group: 'overdue' }) }, t('seeAll'))),
          !data.unavailable && current.length < data.count - (data.overdue || 0) && h(Button, { className: 'wd-more', onClick: () => open(section) }, `${t('moreRows')}: ${data.count - (data.overdue || 0) - current.length} · ${t('seeAll')}`));
      };
      const shortcuts = [['taskDestination', scope + '-tasks'], ['addEvent', scope + '-calendar'], ['noteDestination', scope + '-notes'], ['waitingDestination', scope + '-desk', {area:'waiting', create:true}]];
      if (scope === 'personal') shortcuts.push(['addEntry', 'personal-ledger']);
      return h('section', { hidden: !active, className: 'wd-stack', 'aria-label': t('today') },
        h('div', { className: 'wd-card wd-hero wd-stack' },
          h('div', { className: 'wd-hero-head' },
            h('div', { className: 'wd-stack' },
              h('p', { className: 'wd-kicker' }, t('today')),
              h('h2', { className: 'wd-hero-title' }, snapshot ? snapshot.today : t('today'))),
            h(Button, { onClick: refresh, disabled: busy || !!list.loading }, t('refresh'))),
          snapshot && h('p', { className: 'wd-meta' }, `${snapshot.timezone} · ${t('updatedAt')} ${timestamp(list.updated)}`),
          snapshot && h('div', { className: 'wd-summary' }, ['tasks', 'events', 'plans'].map(section => {
            const data = snapshot.sections[section];
            return h(Button, { key: section, 'data-section': section, onClick: () => open(section) },
              h('span', { className: 'wd-stat-label' }, t(section)), h('strong', null, data.unavailable ? '—' : count(section, data)));
          })),
          h('div', { className: 'wd-quick', role: 'group', 'aria-label': t('quickAdd') },
            h('span', { className: 'wd-quick-label', 'aria-hidden': true }, t('quickAdd')),
            shortcuts.map(([label, panel, intent]) =>
              h(Button, { key: panel, onClick: () => go(panel, intent || { create: true }) }, `＋ ${t(label)}`))),
          h(SpaceSearch, { scope, t, go, active }),
          (busy || (!snapshot && list.loading)) && h('p', { role: 'status' }, t(busy ? 'saving' : 'loading')),
          list.error && h(Alert, null, list.error.message || t('failed')),
          feedback && (feedback.ok ? h('p', { role: 'status' }, feedback.text) : h(Alert, null, feedback.text))),
        snapshot && h('div', { className: 'wd-today-grid' },
          h('div', { className: 'wd-col wd-col-main' }, ['tasks', 'events', 'plans'].map(card)),
          h('div', { className: 'wd-col wd-col-side' }, ['waiting', 'subscriptions'].map(card))));
    }
    function Subscriptions({ locale, active, intent }) {
      const t = locale.bind(NS);
      const [scope, setScope] = useState(() => intent?.scope || 'personal');
      useEffect(() => { if (intent?.scope) setScope(intent.scope); }, [intent]);
      return h('div', { hidden: !active, className: 'wd-content wd-stack' },
        active && h('style', null, css),
        h('p', { className: 'wd-muted' }, t('subscriptionHelp')),
        h(Segments, { t, label: 'subscriptionScope', choices: ['personal', 'work'], selected: scope, onChange: setScope, top: true }),
        ['personal', 'work'].map(space => h(Records, { key: space, t, scope: space, active: active && scope === space, kind: 'renewal', showScope: true, target: intent?.scope === space ? intent : null })));
    }
    return { Subscriptions, inject: ['slots', 'locale', 'layout'], apply(ctx) {
      for (const [locale, entries] of Object.entries(dictionaries)) ctx.effect(() => ctx.locale.register(NS, locale, entries));
      const translate = ctx.locale.bind(NS);
      function Page({ scope }) {
        const locale = useSyncExternalStore(useCallback(fn => ctx.locale.subscribe(fn), []), useCallback(() => ctx.locale.getSnapshot(), []));
        const t = translate, [area, setArea] = useState('today'), [visited, setVisited] = useState({});
        const [waitingTarget, setWaitingTarget] = useState(null), [navError, setNavError] = useState(false);
        const embeddedAreas = ['mail', 'calendar', 'tasks', 'plans', 'notes'];
        const views = typeof deskViews !== 'undefined' ? deskViews : null;
        const areaChoices = views ? ['today', 'mail', 'calendar', 'tasks', 'plans', 'notes', 'meeting', 'waiting'] : ['today', 'meeting', 'waiting'];
        const areaLabels = { mail: 'navMail', calendar: 'navCalendar', tasks: 'navTasks', plans: 'navPlans', notes: 'navNotes' };
        const selectArea = useCallback(next => {
          setArea(next);
          if (embeddedAreas.includes(next)) setVisited(prev => prev[next] ? prev : { ...prev, [next]: true });
        }, []);
        useEffect(() => {
          if (typeof workspaceNavigation === 'undefined') return;
          const panel = scope + '-desk';
          const receive = () => {
            const intent = workspaceNavigation.take(panel);
            if (intent?.area === 'waiting') { setWaitingTarget(intent.id || intent.create ? intent : null); selectArea('waiting'); }
          };
          const receiveArea = () => {
            const nextArea = workspaceNavigation.takeArea?.(panel);
            if (nextArea) selectArea(nextArea);
          };
          const stop = workspaceNavigation.subscribe(panel, receive);
          const stopArea = workspaceNavigation.subscribeArea ? workspaceNavigation.subscribeArea(panel, receiveArea) : () => {};
          receiveArea();
          receive();
          return () => { stop(); stopArea(); };
        }, [scope, selectArea]);
        const go = (panel, intent) => {
          setNavError(false);
          try {
            if (typeof workspaceNavigation === 'undefined') throw new Error();
            workspaceNavigation.open(ctx.layout, panel, intent);
          } catch { setNavError(true); }
        };
        return h('section', { className: 'dwp-page wd-page', 'aria-label': t(scope + '-desk') }, h('style', null, css),
          h('div', { className: 'dwp-content wd-content' },
            h('header', { className: 'dwp-heading' }, h('div', { className: 'dwp-identity' }, h('span', { className: 'dwp-mark' }, h(Icon, { size: 22 })),
              h('div', { className: 'dwp-copy' }, h('h1', null, t(scope + '-desk')))),
              h('div', { className: 'dwp-actions' }, h(Button, { onClick: () => go('personal-ledger', { area: 'subscriptions', scope }) }, t('openSubscription')))),
            h(Segments, { t, label: 'areas', choices: areaChoices, labels: areaLabels, selected: area, onChange: selectArea, top: true }),
            navError && h(Alert, null, t('navigationFailed')),
            h(Today, { key: scope, t, locale: locale.active, scope, active: area === 'today', go }),
            h(Meeting, { t, scope, active: area === 'meeting', go }),
            h(Records, { key: 'waiting', t, scope, active: area === 'waiting', kind: 'waiting', target: waitingTarget })),
          ...embeddedAreas.map(key => visited[key] && views?.[key] ? h('div', { key: `${scope}:${key}`, className: 'dwp-content wd-embedded', hidden: area !== key }, views[key]({ scope })) : null));
      }
      for (const [scope, order] of [['work', 52], ['personal', 53]]) {
        const id = scope + '-desk';
        ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: id, locale: NS }, () => h(Page, { scope, key: scope })));
        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({ name: 'sidebar.panellist', id, order, locale: NS, label: () => translate(id) }, props => h(Icon, props)));
      }
    } };
}

function create_modes(require) {
    const { createElement: h, useEffect, useId, useRef, useState } = require('react');
    const NS = 'workspaceModes';
    const slot = 'conversation.input.dock';
    const modes = ['work-mode', 'personal-mode'];
    const copy = {
      zh: {
        title: '会话模式', hint: '发送第一条消息前可切换',
        work: '工作', workDetail: '工作邮件、笔记、日历、任务和计划',
        personal: '个人', personalDetail: '个人邮件、笔记、日历、任务、计划和账本',
        switching: '正在切换模式…', failed: '未能切换模式，请重试。',
      },
      en: {
        title: 'Session mode', hint: 'Switch before sending your first message',
        work: 'Work', workDetail: 'Work mail, notes, calendar, tasks and plans',
        personal: 'Personal', personalDetail: 'Personal mail, notes, calendar, tasks, plans and ledger',
        switching: 'Switching mode…', failed: 'Could not switch modes. Try again.',
      },
    };
    const css = `
      .dsh-wm-picker{margin:4px 16px 8px 20px;min-width:0;color:var(--dsw-alias-label-primary)}
      .dsh-wm-heading{display:flex;align-items:baseline;justify-content:space-between;flex-wrap:wrap;gap:2px 10px;margin:0 0 7px}
      .dsh-wm-title{margin:0;font-size:13px;line-height:1.35;font-weight:650}
      .dsh-wm-hint,.dsh-wm-detail,.dsh-wm-status{font-size:12px;line-height:1.4;color:var(--dsw-alias-label-secondary)}
      .dsh-wm-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%, 13rem),1fr));gap:8px}
      .dsh-wm-option{box-sizing:border-box;display:grid;grid-template-columns:auto minmax(0,1fr) 16px;align-items:center;gap:9px;min-width:0;padding:8px 10px;border:1px solid var(--dsw-alias-border-l2);border-radius:12px;background:var(--dsw-alias-bg-layer-1);color:inherit;font:inherit;text-align:start;cursor:pointer;touch-action:manipulation}
      .dsh-wm-option[aria-pressed=true]{border-color:var(--dsw-alias-brand-primary);background:var(--dsw-alias-bg-module-platform)}
      .dsh-wm-option[aria-disabled=true]{cursor:wait}
      @media (hover:hover){.dsh-wm-option[aria-pressed=false]:not([aria-disabled=true]):hover{background:var(--dsw-alias-interactive-bg-hover);border-color:var(--dsw-alias-border-selected)}}
      .dsh-wm-option:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}
      .dsh-wm-icon{display:grid;place-items:center;width:30px;height:30px;align-self:start;border-radius:8px;background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
      .dsh-wm-option[aria-pressed=true] .dsh-wm-icon{background:var(--dsw-alias-interactive-bg-active);color:var(--dsw-alias-brand-primary)}
      .dsh-wm-name,.dsh-wm-detail{display:block;overflow-wrap:anywhere}
      .dsh-wm-name{font-size:13px;line-height:1.35;font-weight:650;margin-bottom:2px}
      .dsh-wm-check{color:var(--dsw-alias-brand-primary)}
      .dsh-wm-status:not(:empty){margin-top:6px}
      .dsh-wm-status[role=alert]{color:var(--dsw-alias-label-primary)}
    `;
    const glyphs = {
      'work-mode': 'M8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M3 12a22 22 0 0 0 18 0M10 14h4M5 7h14a2 2 0 0 1 2 2v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a2 2 0 0 1 2-2Z',
      'personal-mode': 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 20v-1a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v1',
      check: 'm5 12 4 4L19 6',
    };
    function icon(id, size, className) {
      return h('svg', { viewBox: '0 0 24 24', width: size, height: size, fill: 'none',
        stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round',
        className, 'aria-hidden': true, focusable: 'false',
      }, h('path', { d: glyphs[id] }));
    }

    function Picker({ sessionId, current, load, select, inputBusy, t }) {
      const uid = useId();
      const inFlight = useRef(false);
      const [available, setAvailable] = useState(false);
      const [pending, setPending] = useState(false);
      const [failed, setFailed] = useState(false);
      useEffect(() => {
        let live = true;
        void load().then(ok => { if (live) setAvailable(ok); });
        return () => { live = false; };
      }, [load]);
      if (!available) return null;

      async function choose(id) {
        if (inFlight.current || inputBusy || current === id) return;
        inFlight.current = true;
        setFailed(false);
        setPending(true);
        try {
          setFailed(!await select(sessionId, id, t('switching')));
        } finally {
          inFlight.current = false;
          setPending(false);
        }
      }

      return h('section', { className: 'dsh-wm-picker', 'aria-labelledby': `${uid}-title` },
        h('style', null, css),
        h('div', { className: 'dsh-wm-heading' },
          h('h2', { id: `${uid}-title`, className: 'dsh-wm-title' }, t('title')),
          h('span', { className: 'dsh-wm-hint' }, t('hint'))),
        h('div', { className: 'dsh-wm-grid' }, modes.map((id, i) => {
          const selected = current === id;
          const label = i === 0 ? 'work' : 'personal';
          const nameId = `${uid}-${label}`;
          const detailId = `${nameId}-detail`;
          return h('button', { type: 'button', key: id, className: 'dsh-wm-option',
            'aria-pressed': selected, 'aria-disabled': pending || inputBusy,
            'aria-labelledby': nameId, 'aria-describedby': detailId,
            onClick: () => { void choose(id); },
          }, h('span', { className: 'dsh-wm-icon' }, icon(id, 17)),
          h('span', null, h('span', { id: nameId, className: 'dsh-wm-name' }, t(label)),
            h('span', { id: detailId, className: 'dsh-wm-detail' }, t(`${label}Detail`))),
          selected ? icon('check', 16, 'dsh-wm-check') : null);
        })),
        h('div', { className: 'dsh-wm-status', role: 'status' }, pending ? t('switching') : ''),
        h('div', { className: 'dsh-wm-status', role: 'alert' }, failed ? t('failed') : ''));
    }

    function Dock({ sessionId, useSessions, useSessionRetainInfo, input, load, select, t }) {
      const main = useSessionRetainInfo(info => (info?.retainedBy.mainView ?? 0) > 0);
      const blank = useSessions(state => state.byId[sessionId]?.blank === true);
      const current = useSessions(state => state.byId[sessionId]?.projectionValues?.agentPreset);
      if (!main || !blank) return null;
      return h(Picker, { key: sessionId, sessionId, current, load, select, inputBusy: input.phase !== 'plain', t });
    }

    return {
      inject: ['slots', 'locale', 'remote.agentPresets', 'sessions', 'conversation'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, copy));
        const blocks = ctx.conversation.blocks;
        const ownBlocks = new Map();
        const release = (id, block) => {
          if (ownBlocks.get(id) !== block) return;
          ownBlocks.delete(id);
          if (blocks.storeFor(id).getSnapshot() === block) blocks.set(id, undefined);
        };
        ctx.effect(() => () => {
          for (const [id, block] of ownBlocks) release(id, block);
        });
        const load = async () => {
          try {
            const result = await ctx.remote.agentPresets.list();
            return result.ok && modes.every(id => result.value.presets.some(p => p.id === id && p.broken === undefined));
          } catch {
            return false; // Leave the built-in picker available if the roster cannot load.
          }
        };
        const select = async (id, mode, reason) => {
          const summary = ctx.sessions.list.getSnapshot().byId[id];
          if (!summary?.blank || !(summary.retainedBy.mainView > 0) || !modes.includes(mode)) return false;
          const block = { reason };
          // Don't override another plugin's hold, or clear one that replaced ours.
          if (blocks.storeFor(id).getSnapshot() === undefined) {
            ownBlocks.set(id, block);
            blocks.set(id, block);
          }
          try {
            const result = await ctx.remote.agentPresets.select(id, mode);
            return result.ok && result.value === mode;
          } catch {
            return false;
          } finally {
            release(id, block);
          }
        };
        ctx.slots.inject(slot, () => ctx.slots.register({
          name: slot, id: 'workspace-mode-picker', order: -10, locale: NS, inject: () => ({ load, select }),
        }, Dock));
      },
    };
}

    const desk = create_desk(require);
    const modes = create_modes(require);
    const plugins = [create_mail(require), create_planner(require), create_plans(require), create_notes(require), create_ledger(require, desk.Subscriptions), desk];
    return { inject: ['slots', 'locale', 'layout'], apply(ctx) {
      for (const plugin of plugins) ctx.effect(() => plugin.apply(ctx));
      ctx.inject(modes.inject, scoped => scoped.effect(() => modes.apply(scoped)));
    } };
  },
});
