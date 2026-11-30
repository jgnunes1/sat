import type { Activity, ActivityFilters, DailyRecord } from '../types'

export function startOfWeek(date: Date) {
  const copy = new Date(date)
  const day = copy.getDay()
  const diff = day === 0 ? -6 : 1 - day
  copy.setDate(copy.getDate() + diff)
  copy.setHours(0, 0, 0, 0)
  return copy
}

export function filterActivities(items: Activity[], filters: ActivityFilters, referenceDate = new Date()) {
  const toDate = (value: string) => new Date(`${value}T00:00:00`)
  let start: Date | undefined
  let end: Date | undefined
  const today = new Date(referenceDate)
  today.setHours(0, 0, 0, 0)

  if (filters.period === 'today') {
    start = today
    end = today
  } else if (filters.period === 'this-week') {
    start = startOfWeek(today)
    end = new Date(start)
    end.setDate(start.getDate() + 6)
  } else if (filters.period === 'last-week') {
    start = startOfWeek(today)
    start.setDate(start.getDate() - 7)
    end = new Date(start)
    end.setDate(start.getDate() + 6)
  } else if (filters.period === 'this-month') {
    start = new Date(today.getFullYear(), today.getMonth(), 1)
    end = new Date(today.getFullYear(), today.getMonth() + 1, 0)
  } else if (filters.period === 'last-month') {
    start = new Date(today.getFullYear(), today.getMonth() - 1, 1)
    end = new Date(today.getFullYear(), today.getMonth(), 0)
  } else if (filters.period === 'custom') {
    if (filters.startDate) start = toDate(filters.startDate)
    if (filters.endDate) end = toDate(filters.endDate)
  }

  return items.filter((item) => {
    const date = toDate(item.date)
    if (filters.collaborator && item.collaborator !== filters.collaborator) return false
    if (filters.team && item.team !== filters.team) return false
    if (filters.project && item.project !== filters.project) return false
    if (start && date < start) return false
    if (end && date > end) return false
    return true
  })
}

export function filterDailies(
  items: DailyRecord[],
  collaborator: string,
  team: string,
) {
  return items.filter((item) =>
    (!collaborator || item.collaborator === collaborator) &&
    (!team || item.team === team),
  )
}

export function formatDate(value: string) {
  const date = new Date(`${value}T00:00:00`)
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date)
}
