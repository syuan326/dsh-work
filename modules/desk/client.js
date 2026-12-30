window.__ModuleLoader__.load({
  id: '@syuan326/dsh-workspace-desk',
  factory(require) {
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
`;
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
  },
});
