window.__ModuleLoader__.load({
  id: '@syuan326/dsh-split-planner',
  factory(require) {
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
`;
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
  },
});
