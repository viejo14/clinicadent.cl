export function getAvailableTimeSlots(date, schedules) {
  if (!date) return schedules.default

  const dateObj = new Date(`${date}T00:00:00`)
  const weekDay = dateObj.getDay().toString()

  return schedules.byWeekDay[weekDay] ?? schedules.default
}
