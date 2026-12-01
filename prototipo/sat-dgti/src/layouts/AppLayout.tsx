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
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', display: 'flex', flexDirection: 'column' }}>
      <AppBar position="static" elevation={0} sx={{ bgcolor: 'primary.dark', backgroundImage: 'linear-gradient(90deg, #05113c 25%, #00569b 100%)' }}>
        <Toolbar sx={{ minHeight: '72px !important', px: { xs: 2, md: 4 }, flexWrap: 'wrap', py: { xs: 1, md: 0 } }}>
          <Box
            component="img"
            src="/logo_uerj_cor.png"
            alt="Universidade do Estado do Rio de Janeiro"
            sx={{ width: 40, height: 44, objectFit: 'contain', bgcolor: '#fff', borderRadius: 1, p: 0.25, mr: 1.5 }}
          />
          <Box sx={{ mr: 3 }}>
            <Typography sx={{ fontWeight: 700, letterSpacing: '-0.2px', lineHeight: 1.1 }}>SAT</Typography>
            <Typography sx={{ fontSize: 12, opacity: 0.9 }}>Sistema de Acompanhamento de Tarefas</Typography>
          </Box>
          <Box sx={{ height: 38, width: 1, bgcolor: 'rgba(255,255,255,.22)', mr: 3, display: { xs: 'none', sm: 'block' } }} />
          <Typography sx={{ fontSize: 13, display: { xs: 'none', md: 'block' }, flexGrow: 1 }}>
            DGTI / UERJ
          </Typography>
          <Box component="nav" aria-label="Navegação principal" sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, width: { xs: '100%', md: 'auto' }, mt: { xs: 1, md: 0 } }}>
            {navItems.map((item) => (
              <Button
                component={NavLink}
                to={item.to}
                key={item.to}
                startIcon={item.icon}
                sx={{
                  color: 'inherit',
                  textTransform: 'none',
                  fontSize: 13,
                  px: 1.5,
                  '& .MuiButton-startIcon': { mr: 0.75 },
                  '&.active': { color: '#fff', bgcolor: 'rgba(255,255,255,.12)' },
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>
        </Toolbar>
      </AppBar>
      <Box component="main" sx={{ flex: 1 }}>
        <Container maxWidth="xl" sx={{ py: 3.5, px: { xs: 2, md: 4 } }}>
          <Outlet />
        </Container>
      </Box>
      <Box component="footer" sx={{ py: 2, px: 4, bgcolor: 'primary.dark', color: 'primary.contrastText', fontSize: 12, textAlign: 'center' }}>
        Ambiente demonstrativo · Dados fictícios
      </Box>
    </Box>
  )
}
