import { Routes, Route, Navigate } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import { useAuth } from './hooks/useAuth'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import TasksPage from './pages/TasksPage'
import ChartsPage from './pages/ChartsPage'
import Layout from './components/Layout'

export default function App() {
  const { user, loading } = useAuth()

  if (loading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', color: 'var(--muted)' }}>
      Carregando...
    </div>
  )

  if (!user) return <LoginPage />

  return (
    <>
      <Layout>
        <Routes>
          <Route path="/"        element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/tasks"   element={<TasksPage />} />
          <Route path="/charts"  element={<ChartsPage />} />
        </Routes>
      </Layout>
      <Analytics />
    </>
  )
}
