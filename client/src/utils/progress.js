import { reminderLabel, localDate, sortMedicines } from './reminders.js';

export function totals(rows, now = new Date(), expected = rows.length) {
  const taken = rows.filter(x => x.status === 'Taken').length;
  const total = Math.max(expected, rows.length);
  const missed = rows.filter(x => reminderLabel(x, now) === 'Missed').length;
  const upcoming = rows.filter(x => reminderLabel(x, now) === 'Upcoming').length;
  const due = rows.filter(x => reminderLabel(x, now) === 'Due Now').length;
  const removed = Math.max(0, total - rows.length);
  return { total, taken, remaining: total - taken, missed, upcoming, due, removed,
    percent: total ? Math.floor(taken * 100 / total) : 0,
    status: total === 0 ? 'No entries' : taken === total ? 'Completed' : 'Incomplete' };
}

export function profilesWithProgress(rows, members, now = new Date(), includeArchived = true) {
  const profiles = [{ _id: null, name: 'Myself', relationship: 'Personal' }, ...members];
  const known = new Set(profiles.map(p => p._id || 'self'));
  for (const row of rows) {
    const id = row.familyMemberId || null;
    if (!known.has(id || 'self')) {
      profiles.push({_id:id, name:'Unknown profile', relationship:'Unavailable'});
      known.add(id || 'self');
    }
  }
  return profiles.flatMap(p => {
    const entries = sortMedicines(rows.filter(m => (m.familyMemberId || null) === (p._id || null)));
    if (p.archived && (!includeArchived || !entries.length)) return [];
    return [{ ...p, entries, ...totals(entries, now) }];
  });
}

export function withinPeriod(rows, start, end) {
  if (!start || !end || start > end) return [];
  return rows.filter(row => row.date >= start && row.date <= end);
}

// Old entries have no series identity. Only aggregate them by explicitly selected
// period and owner/profile/name/dosage, never assume they formed a single course.
export function medicineProgress(rows, now = new Date()) {
  const groups = new Map();
  for (const row of sortMedicines(rows)) {
    const key = JSON.stringify([row.familyMemberId || null, row.medicineName, row.dosage]);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(row);
  }
  return [...groups.values()].map(entries => ({
    key: JSON.stringify([entries[0].familyMemberId || null, entries[0].medicineName, entries[0].dosage]),
    name: entries[0].medicineName, dosage: entries[0].dosage,
    familyMemberId: entries[0].familyMemberId || null,
    first: entries[0].date, last: entries.at(-1).date,
    ...totals(entries, now)
  }));
}

const dayDifference=(a,b)=>(Date.parse(b+"T00:00:00Z")-Date.parse(a+"T00:00:00Z"))/86400000;
export function seriesProgress(rows, now = new Date()) {
  const series = new Map();
  for (const row of sortMedicines(rows)) {
    if (!row.seriesId) continue;
    if (!series.has(row.seriesId)) series.set(row.seriesId, []);
    series.get(row.seriesId).push(row);
  }
  return [...series].map(([id, entries]) => {
    const first = entries[0];
    const start = first.seriesStart || first.date;
    const end = first.seriesEnd || entries.at(-1).date;
    const stats = totals(entries, now, first.seriesTotal || entries.length);
    const today = localDate(now);
    const calendarDays=Math.max(1,dayDifference(start,end)+1);
    const elapsedDays=Math.max(0,Math.min(calendarDays,dayDifference(start,today)+1));
    const daysLeft=Math.max(0,calendarDays-elapsedDays);
    const status = stats.status === 'Completed' ? 'Completed'
      : today < start && stats.taken === 0 ? 'Not started'
      : today > end && entries.every(e => e.date < today) ? 'Ended · incomplete'
      : 'In progress';
    return { id, name: first.medicineName, dosage: first.dosage,
      familyMemberId: first.familyMemberId || null,
      start, end, firstScheduled: first.date, lastScheduled: entries.at(-1).date,
      calendarDays,elapsedDays,daysLeft,frequency: first.seriesFrequency || 'Recurring', ...stats, status };
  });
}
