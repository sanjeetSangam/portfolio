// Experience maths. Everything is derived from 'YYYY-MM' strings and today's date.

const toMonths = (ym) => {
  const [y, m] = ym.split('-').map(Number);
  return y * 12 + (m - 1);
};

const nowMonths = (now = new Date()) => now.getFullYear() * 12 + now.getMonth();

/** Months in a role. Finished roles count both the start and end month; the current role counts completed months. */
export const roleMonths = (role, now) =>
  role.end ? toMonths(role.end) - toMonths(role.start) + 1 : nowMonths(now) - toMonths(role.start);

/** Whole years since the career start, for "4+ years". */
export const yearsSince = (start, now) => Math.floor((nowMonths(now) - toMonths(start)) / 12);

/** "2 yrs 1 mo", "6 mo", "1 yr". */
export const formatDuration = (months) => {
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts = [];
  if (y) parts.push(`${y} ${y > 1 ? 'yrs' : 'yr'}`);
  if (m) parts.push(`${m} mo`);
  return parts.join(' ') || 'under a month';
};

/** "Dec 2024". */
export const formatMonth = (ym) => {
  const [y, m] = ym.split('-').map(Number);
  return new Date(y, m - 1, 1).toLocaleString('en', { month: 'short', year: 'numeric' });
};
