window.__ModuleLoader__.load({
  id: '@syuan326/personal-ledger',
  factory(require, Subscriptions) {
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
`;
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
  },
});
