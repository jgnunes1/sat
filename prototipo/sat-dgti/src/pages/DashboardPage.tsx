import { useEffect, useState } from 'react'
import { Box, Chip, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material'
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined'
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined'
import AccountTreeOutlinedIcon from '@mui/icons-material/AccountTreeOutlined'
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined'
import type { Activity } from '../types'
import { activityService } from '../services/activityService'
import { formatDate } from '../utils/filters'

export default function DashboardPage() {
  const [activities, setActivities] = useState<Activity[]>([])

  useEffect(() => {
    activityService.allActivities().then(setActivities)
  }, [])

  const recent = [...activities].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6)
  const collaborators = new Set(activities.map((item) => item.collaborator)).size
  const projectCount = new Set(activities.map((item) => item.project)).size

  const cards = [
    { label: 'Colaboradores no período', value: collaborators, icon: <PersonOutlineOutlinedIcon /> },
    { label: 'Atividades registradas', value: activities.length, icon: <AssignmentOutlinedIcon /> },
    { label: 'Projetos com atividade', value: projectCount, icon: <AccountTreeOutlinedIcon /> },
    { label: 'Dailies realizadas', value: 5, icon: <GroupsOutlinedIcon /> },
  ]

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 700, color: '#172b4d' }}>Visão geral</Typography>
        <Typography sx={{ color: '#65758b', fontSize: 14, mt: 0.5 }}>Resumo institucional das atividades das equipes</Typography>
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' }, gap: 2, mb: 3 }}>
        {cards.map((card) => (
          <Paper key={card.label} variant="outlined" sx={{ p: 2.25, borderRadius: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box sx={{ width: 42, height: 42, borderRadius: 2, bgcolor: '#edf4fa', color: '#345b80', display: 'grid', placeItems: 'center' }}>
              {card.icon}
            </Box>
            <Box>
              <Typography sx={{ fontSize: 24, fontWeight: 800, color: '#172b4d', lineHeight: 1 }}>{card.value}</Typography>
              <Typography sx={{ fontSize: 12, color: '#718096', mt: 0.75 }}>{card.label}</Typography>
            </Box>
          </Paper>
        ))}
      </Box>

      <Paper variant="outlined" sx={{ borderRadius: 2, overflow: 'hidden' }}>
        <Box sx={{ px: 2.5, py: 2, borderBottom: '1px solid #edf0f4' }}>
          <Typography sx={{ fontWeight: 700, color: '#172b4d' }}>Atividades mais recentes</Typography>
        </Box>
        <TableContainer role="region" aria-label="Atividades mais recentes" tabIndex={0}>
          <Table size="small" sx={{ minWidth: 700, '& td, & th': { borderColor: '#edf0f4' } }}>
            <TableHead sx={{ bgcolor: '#f8fafc' }}>
              <TableRow>
                <TableCell>Data</TableCell>
                <TableCell>Colaborador</TableCell>
                <TableCell>Projeto</TableCell>
                <TableCell>Descrição</TableCell>
                <TableCell>Situação</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {recent.map((activity) => (
                <TableRow key={activity.id} hover>
                  <TableCell sx={{ whiteSpace: 'nowrap', color: '#596b7d' }}>{formatDate(activity.date)}</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#244e73' }}>{activity.collaborator}</TableCell>
                  <TableCell>{activity.project}</TableCell>
                  <TableCell sx={{ maxWidth: 420 }}>
                    <Box sx={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{activity.description}</Box>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={activity.status}
                      size="small"
                      sx={{
                        borderRadius: 1.5,
                        fontWeight: 700,
                        color: activity.status === 'Concluída' ? '#16825d' : activity.status === 'Em andamento' ? '#996300' : '#526477',
                        bgcolor: activity.status === 'Concluída' ? '#eaf7f1' : activity.status === 'Em andamento' ? '#fff4d6' : '#edf1f5',
                      }}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  )
}
