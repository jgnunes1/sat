export type ActivityStatus = 'Concluída' | 'Em andamento' | 'Planejada'

export interface Activity {
  id: number
  date: string
  collaborator: string
  team: string
  project: string
  description: string
  status: ActivityStatus
}

export interface DailyRecord {
  collaborator: string
  team: string
  date: string
  status: 'Presente' | 'Ausente' | 'Ausência justificada' | 'Não aplicável' | 'Sem registro'
}

export type PeriodPreset =
  | 'today'
  | 'this-week'
  | 'last-week'
  | 'this-month'
  | 'last-month'
  | 'custom'

export interface ActivityFilters {
  collaborator: string
  team: string
  project: string
  period: PeriodPreset
  startDate: string
  endDate: string
}
