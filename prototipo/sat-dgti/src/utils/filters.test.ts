import { describe, expect, it } from 'vitest'
import type { Activity } from '../types'
import { filterActivities } from './filters'

const sample: Activity[] = [
  { id: 1, date: '2026-11-27', collaborator: 'Ana Ribeiro', team: 'Portal e Serviços', project: 'SIEXT', description: 'Teste', status: 'Concluída' },
  { id: 2, date: '2026-10-15', collaborator: 'Bruno Lima', team: 'Dados', project: 'SPM', description: 'Teste', status: 'Em andamento' },
]

describe('filterActivities', () => {
  it('combina colaborador, equipe e projeto', () => {
    const result = filterActivities(sample, {
      collaborator: 'Ana Ribeiro',
      team: 'Portal e Serviços',
      project: 'SIEXT',
      period: 'custom',
      startDate: '2026-11-01',
      endDate: '2026-11-30',
    }, new Date('2026-11-27'))

    expect(result).toHaveLength(1)
    expect(result[0].id).toBe(1)
  })

  it('filtra o intervalo personalizado', () => {
    const result = filterActivities(sample, {
      collaborator: '',
      team: '',
      project: '',
      period: 'custom',
      startDate: '2026-10-01',
      endDate: '2026-10-31',
    }, new Date('2026-11-27'))

    expect(result).toHaveLength(1)
    expect(result[0].id).toBe(2)
  })
})
