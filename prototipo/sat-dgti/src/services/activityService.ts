import { activities, collaborators, projects, teams, dailyRecords } from '../mocks/data'
import type { Activity, ActivityFilters, DailyRecord } from '../types'
import { filterActivities, filterDailies } from '../utils/filters'

export const activityService = {
  async list(filters: ActivityFilters): Promise<Activity[]> {
    return new Promise((resolve) => {
      window.setTimeout(() => resolve(filterActivities(activities, filters)), 180)
    })
  },
  async options() {
    return { collaborators, teams, projects }
  },
  async dailies(collaborator = '', team = ''): Promise<DailyRecord[]> {
    return new Promise((resolve) => {
      window.setTimeout(() => resolve(filterDailies(dailyRecords, collaborator, team)), 180)
    })
  },
  async allActivities() {
    return activities
  },
}
