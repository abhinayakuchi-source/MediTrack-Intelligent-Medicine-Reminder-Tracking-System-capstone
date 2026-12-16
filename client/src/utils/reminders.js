// Local calendar date and local 24-hour time. No UTC conversion of a user-entered reminder.
export const DUE_WINDOW_MINUTES = 15;
const pad = n => String(n).padStart(2, '0');
export function localDate(date = new Date()) {
  return `${date.getFullYear()}-${pad(date.getMonth()+1)}-${pad(date.getDate())}`;
}
export function localTime(date = new Date()) {
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
}
export function reminderLabel(medicine, now = new Date()) {
  if (medicine.status === 'Taken') return 'Taken';
  const scheduled = new Date(`${medicine.date}T${medicine.time}:00`);
  const elapsed = (now.getTime() - scheduled.getTime()) / 60000;
  if (elapsed < 0) return 'Upcoming';
  if (elapsed < DUE_WINDOW_MINUTES) return 'Due Now';
  return 'Missed';
}
export function sortMedicines(items) {
  return [...items].sort((a,b) => (a.date+'T'+a.time).localeCompare(b.date+'T'+b.time));
}
export function displayTime(time) {
  const [h,m] = time.split(':').map(Number);
  return `${h%12 || 12}:${pad(m)} ${h<12?'AM':'PM'}`;
}
export function displayDate(date) {
  return new Date(date+'T12:00:00').toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'});
}
