import { AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material'
import { NavLink, Outlet } from 'react-router-dom'
import GridViewOutlinedIcon from '@mui/icons-material/GridViewOutlined'
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined'
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined'

const navItems = [
  { label: 'Visão geral', to: '/visao-geral', icon: <GridViewOutlinedIcon /> },
  { label: 'Consulta de atividades', to: '/atividades', icon: <AssignmentOutlinedIcon /> },
  { label: 'Acompanhamento das dailies', to: '/dailies', icon: <GroupsOutlinedIcon /> },
]

export default function AppLayout() {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f5f7fa' }}>
      <AppBar position="static" elevation={0} sx={{ bgcolor: '#123b66', borderBottom: '1px solid #0d2f54' }}>
        <Toolbar sx={{ minHeight: '72px !important', px: { xs: 2, md: 4 } }}>
          <Box sx={{ mr: 4 }}>
            <Typography sx={{ fontWeight: 700, letterSpacing: '-0.2px', lineHeight: 1.1 }}>SAT</Typography>
            <Typography sx={{ fontSize: 12, opacity: 0.78 }}>Sistema de Acompanhamento de Tarefas</Typography>
          </Box>
          <Box sx={{ height: 38, width: 1, bgcolor: 'rgba(255,255,255,.22)', mr: 3, display: { xs: 'none', sm: 'block' } }} />
          <Typography sx={{ fontSize: 13, display: { xs: 'none', md: 'block' }, flexGrow: 1 }}>
            DGTI / UERJ
          </Typography>
          <Box sx={{ display: 'flex', gap: 0.5 }}>
            {navItems.map((item) => (
              <Button
                component={NavLink}
                to={item.to}
                key={item.to}
                startIcon={item.icon}
                sx={{
                  color: 'rgba(255,255,255,.78)',
                  textTransform: 'none',
                  fontSize: 13,
                  px: 1.5,
                  '& .MuiButton-startIcon': { mr: 0.75 },
                  '&.active': { color: '#fff', bgcolor: 'rgba(255,255,255,.12)' },
                }}
              >
                <Box component="span" sx={{ display: { xs: 'none', lg: 'inline' } }}>{item.label}</Box>
              </Button>
            ))}
          </Box>
        </Toolbar>
      </AppBar>
      <Box component="main">
        <Container maxWidth="xl" sx={{ py: 3.5, px: { xs: 2, md: 4 } }}>
          <Outlet />
        </Container>
      </Box>
      <Box component="footer" sx={{ py: 2, px: 4, color: '#718096', fontSize: 12, textAlign: 'center' }}>
        Ambiente demonstrativo · Dados fictícios
      </Box>
    </Box>
  )
}
