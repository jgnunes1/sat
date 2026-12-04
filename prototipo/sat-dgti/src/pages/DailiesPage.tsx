import { useEffect, useMemo, useState } from 'react'
import {
  Box,
  Chip,
  CircularProgress,
  MenuItem,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material'
import FilterAltOutlinedIcon from '@mui/icons-material/FilterAltOutlined'
import type { DailyRecord } from '../types'
import { activityService } from '../services/activityService'
import EmptyResults from '../components/EmptyResults'
import { formatDate } from '../utils/filters'

const statusColors: Record<DailyRecord['status'], { color: string, bgcolor: string }> = {
  Presente: { color: '#16825d', bgcolor: '#eaf7f1' },
  Ausente: { color: '#b42318', bgcolor: '#feeceb' },
  'Ausência justificada': { color: '#996300', bgcolor: '#fff4d6' },
  'Não aplicável': { color: '#526477', bgcolor: '#edf1f5' },
  'Sem registro': { color: '#526477', bgcolor: '#edf1f5' },
}

export default function DailiesPage() {
  const [collaborator, setCollaborator] = useState('')
  const [team, setTeam] = useState('')
  const [records, setRecords] = useState<DailyRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [options, setOptions] = useState({ collaborators: [] as string[], teams: [] as string[], projects: [] as string[] })

  useEffect(() => {
    activityService.options().then(setOptions)
  }, [])

  useEffect(() => {
    setLoading(true)
    activityService.dailies(collaborator, team).then((result) => {
      setRecords(result)
      setLoading(false)
    })
  }, [collaborator, team])

  const grouped = useMemo(() => {
    const map = new Map<string, DailyRecord[]>()
    records.forEach((record) => map.set(record.collaborator, [...(map.get(record.collaborator) || []), record]))
    return Array.from(map.entries()).map(([name, items]) => ({
      name,
      team: items[0].team,
      items,
      presences: items.filter((item) => item.status === 'Presente').length,
      absences: items.filter((item) => item.status === 'Ausente').length,
      justified: items.filter((item) => item.status === 'Ausência justificada').length,
      applicable: items.filter((item) => item.status === 'Presente' || item.status === 'Ausente' || item.status === 'Ausência justificada').length,
    }))
  }, [records])

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 700, color: '#172b4d' }}>Acompanhamento das dailies</Typography>
        <Typography sx={{ color: '#65758b', fontSize: 14, mt: 0.5 }}>
          Participação dos colaboradores nas reuniões diárias
        </Typography>
      </Box>

      <Paper variant="outlined" sx={{ p: 2, mb: 2.5, borderRadius: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
          <FilterAltOutlinedIcon sx={{ fontSize: 19, color: '#345b80' }} />
          <Typography sx={{ fontWeight: 700, fontSize: 14 }}>Filtros</Typography>
        </Box>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 220px)' }, gap: 1.5 }}>
          <TextField select size="small" label="Colaborador" value={collaborator} onChange={(event) => setCollaborator(event.target.value)}>
            <MenuItem value="">Todos</MenuItem>
            {options.collaborators.map((name) => <MenuItem key={name} value={name}>{name}</MenuItem>)}
          </TextField>
          <TextField select size="small" label="Equipe" value={team} onChange={(event) => setTeam(event.target.value)}>
            <MenuItem value="">Todas</MenuItem>
            {options.teams.map((name) => <MenuItem key={name} value={name}>{name}</MenuItem>)}
          </TextField>
        </Box>
      </Paper>

      <Paper variant="outlined" sx={{ borderRadius: 2, overflow: 'hidden' }}>
        {loading ? (
          <Box sx={{ p: 6, textAlign: 'center' }}><CircularProgress size={28} /></Box>
        ) : grouped.length === 0 ? (
          <EmptyResults
            title="Nenhum registro de daily encontrado"
            description="Selecione outro colaborador ou equipe para ampliar a consulta."
            onClear={collaborator || team ? () => {
              setCollaborator('')
              setTeam('')
            } : undefined}
          />
        ) : (
          <TableContainer role="region" aria-label="Participação nas dailies" tabIndex={0}>
            <Table size="small" sx={{ minWidth: 700, '& td, & th': { borderColor: '#edf0f4' } }}>
              <TableHead sx={{ bgcolor: '#f8fafc' }}>
                <TableRow>
                  <TableCell>Colaborador</TableCell>
                  <TableCell>Equipe</TableCell>
                  <TableCell align="center">Presenças</TableCell>
                  <TableCell align="center">Ausências</TableCell>
                  <TableCell align="center">Justificadas</TableCell>
                  <TableCell align="right">Participação</TableCell>
                  <TableCell>Reuniões do período</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {grouped.map((row) => {
                  const percentage = row.applicable ? Math.round((row.presences / row.applicable) * 100) : 0
                  return (
                    <TableRow key={row.name} hover>
                      <TableCell sx={{ fontWeight: 700, color: '#244e73' }}>{row.name}</TableCell>
                      <TableCell sx={{ color: '#596b7d' }}>{row.team}</TableCell>
                      <TableCell align="center">{row.presences}</TableCell>
                      <TableCell align="center">{row.absences}</TableCell>
                      <TableCell align="center">{row.justified}</TableCell>
                      <TableCell align="right">
                        <Typography sx={{ fontWeight: 800, color: '#16825d' }}>{percentage}%</Typography>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                          {row.items.map((item) => (
                            <Chip
                              key={item.date}
                              label={`${formatDate(item.date).slice(0, 5)} · ${item.status}`}
                              size="small"
                              sx={{ ...statusColors[item.status], borderRadius: 1.5, fontSize: 11 }}
                            />
                          ))}
                        </Box>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>

      <Typography sx={{ mt: 1.5, color: '#718096', fontSize: 12 }}>
        Percentual considera somente presenças e ausências aplicáveis. Ausências justificadas são contabilizadas separadamente.
      </Typography>
    </Box>
  )
}
