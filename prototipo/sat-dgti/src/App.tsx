import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './layouts/AppLayout'
import ActivitiesPage from './pages/ActivitiesPage'
import DailiesPage from './pages/DailiesPage'
import DashboardPage from './pages/DashboardPage'

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Navigate to="/atividades" replace />} />
        <Route path="/atividades" element={<ActivitiesPage />} />
        <Route path="/dailies" element={<DailiesPage />} />
        <Route path="/visao-geral" element={<DashboardPage />} />
        <Route path="*" element={<Navigate to="/atividades" replace />} />
      </Route>
    </Routes>
  )
}
