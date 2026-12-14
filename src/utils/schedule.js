export function toDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function makeSchedule({ days = 30, workDays, times }, from = new Date()) {
  const schedule = {};
  for (let i = 0; i < days; i++) {
    const date = new Date(from.getFullYear(), from.getMonth(), from.getDate() + i);
    if (workDays.includes(date.getDay())) {
      schedule[toDateKey(date)] = [...times];
    }
  }
  return schedule;
}
