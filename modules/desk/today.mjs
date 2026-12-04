import { applyTracking } from './tracking.mjs';

const DAY = 86_400_000;
const MAX_ROWS = 12;
function dateInZone(formatter, instant) {
  const parts = Object.fromEntries(formatter.formatToParts(instant).map(({type, value}) => [type, value]));
  return `${parts.year.padStart(4, '0')}-${parts.month}-${parts.day}`;
}

// Find the first instant belonging to the given local date (also works on 23/25-hour days).
function boundary(formatter, date) {
  const utc = Date.parse(`${date}T00:00:00Z`);
  let lo = utc - 2 * DAY, hi = utc + 2 * DAY;
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (dateInZone(formatter, mid) < date) lo = mid + 1;
    else hi = mid;
  }
  return new Date(lo).toISOString();
}

export function dayBounds(formatter, date) {
  const next = new Date(Date.parse(`${date}T00:00:00Z`) + DAY).toISOString().slice(0, 10);
  return { from: boundary(formatter, date), to: boundary(formatter, next) };
}

function rows(items) {
  return { count: items.length, items: items.slice(0, MAX_ROWS) };
}
const identity = ({ id, title }) => ({ id, title });

export async function collectToday({ scope, state, context, clock, timezone, planner, plans }) {
  const { today } = context;
  const { from, to } = dayBounds(clock, today);
  const collect = async (section, load) => {
    try { return [section, rows(await load())]; }
    catch { return [section, { unavailable: true }]; }
  };
  const value = async (service, action, args) => {
    const result = await service?.call(scope, action, args);
    if (!result?.ok) throw new Error('Section unavailable');
    return result.value;
  };
  const sections = await Promise.all([
    collect('events', async () => (await value(planner, 'calendar', { from, to })).occurrences.map(event => {
      let calendar_date = today;
      if (event.timezone && event.timezone !== timezone) {
        const eventClock = new Intl.DateTimeFormat('en-CA', { timeZone: event.timezone, year: 'numeric', month: '2-digit', day: '2-digit' });
        calendar_date = dateInZone(eventClock, Math.max(Date.parse(from), Date.parse(event.occurrence_start)));
      }
      return { ...identity(event), occurrence_start: event.occurrence_start, occurrence_end: event.occurrence_end, all_day: !!event.all_day, calendar_date };
    })),
    collect('tasks', async () => (await value(planner, 'list', { kind: 'tasks', status: 'open' })).items
      .filter(task => task.due_at && Date.parse(task.due_at) < Date.parse(to))
      .sort((a, b) => Date.parse(a.due_at) - Date.parse(b.due_at))
      .map(task => ({ ...identity(task), due_at: task.due_at, overdue: Date.parse(task.due_at) < Date.parse(from) }))),
    collect('plans', async () => {
      const snapshot = await value(plans, 'summary', {});
      const scheduled = new Set(snapshot.today === today ? snapshot.today_scheduled : []);
      return snapshot.plans.filter(plan => plan.status === 'active' && scheduled.has(plan.id))
        .map(plan => ({ ...identity(plan), checkin: snapshot.today_checkins[plan.id] ?? null }));
    }),
    collect('waiting', async () => applyTracking('waiting_list', { view: 'due' }, state, context).items
      .map(row => ({ ...identity(row), follow_up_on: row.follow_up_on, overdue: row.follow_up_on < today }))),
    collect('subscriptions', async () => applyTracking('renewal_list', { view: 'upcoming', days: 0 }, state, context).items
      .map(row => ({ ...identity(row), deadline: row.deadline, overdue: row.deadline < today }))),
  ]);
  return { today, timezone, sections: Object.fromEntries(sections) };
}
