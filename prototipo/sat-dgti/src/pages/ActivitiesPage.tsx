import { useEffect, useMemo, useState } from 'react'
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogContent,
  DialogActions,
  DialogTitle,
  MenuItem,
  Pagination,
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
import RestartAltOutlinedIcon from '@mui/icons-material/RestartAltOutlined'
import type { Activity, ActivityFilters, PeriodPreset } from '../types'
import { activityService } from '../services/activityService'
import EmptyResults from '../components/EmptyResults'
import { formatDate } from '../utils/filters'

const initialFilters: ActivityFilters = {
  collaborator: '',
  team: '',
  project: '',
  period: 'this-month',
  startDate: '',
  endDate: '',
}

const periodLabels: Record<PeriodPreset, string> = {
  today: 'Hoje',
  'this-week': 'Esta semana',
  'last-week': 'Semana anterior',
  'this-month': 'Este mês',
  'last-month': 'Mês anterior',
  custom: 'Período personalizado',
}

export default function ActivitiesPage() {
  const [filters, setFilters] = useState(initialFilters)
  const [activities, setActivities] = useState<Activity[]>([])
  const [options, setOptions] = useState({ collaborators: [] as string[], teams: [] as string[], projects: [] as string[] })
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState<Activity | null>(null)
  const pageSize = 8

  useEffect(() => {
    activityService.options().then(setOptions)
  }, [])

  useEffect(() => {
    setLoading(true)
    activityService.list(filters).then((result) => {
      setActivities(result)
      setPage(1)
      setLoading(false)
    })
  }, [filters])

  const pages = Math.ceil(activities.length / pageSize)
  const paged = useMemo(() => activities.slice((page - 1) * pageSize, page * pageSize), [activities, page])
  const concluded = activities.filter((item) => item.status === 'Concluída').length
  const inProgress = activities.filter((item) => item.status === 'Em andamento').length

  const setFilter = (key: keyof ActivityFilters, value: string) =>
    setFilters((current) => ({ ...current, [key]: value }))

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 700, color: '#172b4d' }}>Consulta de atividades</Typography>
        <Typography sx={{ color: '#65758b', fontSize: 14, mt: 0.5 }}>
          Visualize o histórico das atividades das equipes
        </Typography>
      </Box>

      <Paper variant="outlined" sx={{ p: 2, mb: 2.5, borderRadius: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
          <FilterAltOutlinedIcon sx={{ fontSize: 19, color: '#345b80' }} />
          <Typography sx={{ fontWeight: 700, fontSize: 14 }}>Filtros</Typography>
        </Box>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr) auto' }, gap: 1.5, alignItems: 'center' }}>
          <TextField select size="small" label="Colaborador" value={filters.collaborator} onChange={(event) => setFilter('collaborator', event.target.value)}>
            <MenuItem value="">Todos</MenuItem>
            {options.collaborators.map((name) => <MenuItem key={name} value={name}>{name}</MenuItem>)}
          </TextField>
          <TextField select size="small" label="Equipe" value={filters.team} onChange={(event) => setFilter('team', event.target.value)}>
            <MenuItem value="">Todas</MenuItem>
            {options.teams.map((team) => <MenuItem key={team} value={team}>{team}</MenuItem>)}
          </TextField>
          <TextField select size="small" label="Projeto" value={filters.project} onChange={(event) => setFilter('project', event.target.value)}>
            <MenuItem value="">Todos</MenuItem>
            {options.projects.map((project) => <MenuItem key={project} value={project}>{project}</MenuItem>)}
          </TextField>
          <TextField select size="small" label="Período" value={filters.period} onChange={(event) => setFilter('period', event.target.value)}>
            {Object.entries(periodLabels).map(([value, label]) => <MenuItem key={value} value={value}>{label}</MenuItem>)}
          </TextField>
          <Button variant="text" startIcon={<RestartAltOutlinedIcon />} onClick={() => setFilters(initialFilters)} sx={{ textTransform: 'none', color: '#596b7d', whiteSpace: 'nowrap' }}>
            Limpar
          </Button>
        </Box>
        {filters.period === 'custom' && (
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mt: 1.5 }}>
            <TextField type="date" size="small" slotProps={{ inputLabel: { shrink: true } }} label="Data inicial" value={filters.startDate} onChange={(event) => setFilter('startDate', event.target.value)} />
            <TextField type="date" size="small" slotProps={{ inputLabel: { shrink: true } }} label="Data final" value={filters.endDate} onChange={(event) => setFilter('endDate', event.target.value)} />
          </Box>
        )}
      </Paper>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 2 }}>
        <Metric label="Registros encontrados" value={activities.length} />
        <Metric label="Concluídas" value={concluded} color="#16825d" />
        <Metric label="Em andamento" value={inProgress} color="#a46600" />
      </Box>

      <Paper variant="outlined" sx={{ borderRadius: 2, overflow: 'hidden' }}>
        {loading ? (
          <Box sx={{ p: 6, textAlign: 'center' }}><CircularProgress size={28} /></Box>
        ) : activities.length === 0 ? (
          <EmptyResults
            title="Nenhuma atividade encontrada"
            description="Altere o período ou os outros filtros para ampliar a consulta."
            onClear={filters !== initialFilters ? () => setFilters(initialFilters) : undefined}
          />
        ) : (
          <TableContainer role="region" aria-label="Atividades" tabIndex={0}>
            <Table size="small" sx={{ minWidth: 700, '& td, & th': { borderColor: '#edf0f4' } }}>
              <TableHead sx={{ bgcolor: '#f8fafc' }}>
                <TableRow>
                  <TableCell sx={{ width: 110 }}>Data</TableCell>
                  <TableCell>Colaborador</TableCell>
                  <TableCell>Equipe</TableCell>
                  <TableCell>Projeto / sistema</TableCell>
                  <TableCell>Descrição</TableCell>
                  <TableCell sx={{ width: 130 }}>Situação</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paged.map((activity) => (
                  <TableRow key={activity.id} hover>
                    <TableCell sx={{ whiteSpace: 'nowrap', color: '#596b7d' }}>{formatDate(activity.date)}</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#244e73' }}>{activity.collaborator}</TableCell>
                    <TableCell sx={{ color: '#596b7d' }}>{activity.team}</TableCell>
                    <TableCell sx={{ color: '#34495e' }}>{activity.project}</TableCell>
                    <TableCell>
                      <Box sx={{ maxWidth: 360, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{activity.description}</Box>
                      <Button
                        size="small"
                        aria-label={`Ver detalhes da atividade de ${activity.collaborator} em ${formatDate(activity.date)}`}
                        onClick={() => setSelected(activity)}
                        sx={{ px: 0, textTransform: 'none' }}
                      >
                        Ver detalhes
                      </Button>
                    </TableCell>
                    <TableCell><StatusChip status={activity.status} /></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
        {pages > 1 && (
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', p: 2 }}>
            <Pagination count={pages} page={page} onChange={(_, value) => setPage(value)} size="small" color="primary" />
          </Box>
        )}
      </Paper>

      <Dialog aria-labelledby="activity-detail-title" open={Boolean(selected)} onClose={() => setSelected(null)} fullWidth maxWidth="sm">
        {selected && (
          <>
            <DialogTitle id="activity-detail-title">
              <Typography sx={{ fontWeight: 700 }}>{selected.collaborator}</Typography>
              <Typography sx={{ color: '#718096', fontSize: 13 }}>{selected.team} · {formatDate(selected.date)}</Typography>
            </DialogTitle>
            <DialogContent dividers>
              <Typography sx={{ fontSize: 13, color: '#718096', mb: 0.5 }}>Projeto / sistema</Typography>
              <Typography sx={{ mb: 2, fontWeight: 600 }}>{selected.project}</Typography>
              <Typography sx={{ fontSize: 13, color: '#718096', mb: 0.5 }}>Descrição integral</Typography>
              <Typography sx={{ lineHeight: 1.7 }}>{selected.description}</Typography>
              <Box sx={{ mt: 2.5 }}><StatusChip status={selected.status} /></Box>
            </DialogContent>
            <DialogActions><Button onClick={() => setSelected(null)}>Fechar</Button></DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  )
}

function Metric({ label, value, color = '#244e73' }: { label: string, value: number, color?: string }) {
  return (
    <Paper variant="outlined" sx={{ px: 2, py: 1.25, minWidth: 155, borderRadius: 2, display: 'flex', alignItems: 'baseline', gap: 1 }}>
      <Typography sx={{ fontSize: 20, fontWeight: 800, color }}>{value}</Typography>
      <Typography sx={{ fontSize: 12, color: '#718096' }}>{label}</Typography>
    </Paper>
  )
}

function StatusChip({ status }: { status: Activity['status'] }) {
  const config = status === 'Concluída'
    ? { color: '#16825d', bgcolor: '#eaf7f1' }
    : status === 'Em andamento'
      ? { color: '#996300', bgcolor: '#fff4d6' }
      : { color: '#526477', bgcolor: '#edf1f5' }
  return <Chip label={status} size="small" sx={{ color: config.color, bgcolor: config.bgcolor, fontWeight: 700, borderRadius: 1.5 }} />
}
