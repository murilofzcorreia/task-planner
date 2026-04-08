import { NavLink } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

const navItems = [
  { to: '/dashboard', label: 'Visão geral' },
  { to: '/tasks',     label: 'Atividades' },
  { to: '/charts',    label: 'Progresso' },
]

export default function Layout({ children }) {
  const { user, signOut } = useAuth()

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <aside style={{
        width: 220, background: 'var(--surface)', borderRight: '1px solid var(--border)',
        display: 'flex', flexDirection: 'column', padding: '1.5rem 0', flexShrink: 0
      }}>
        <div style={{ padding: '0 1.25rem 1.5rem', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontWeight: 600, fontSize: 16, color: 'var(--primary)' }}>📚 Planner</div>
          <div style={{ fontSize: 12, color: 'var(--hint)', marginTop: 2, wordBreak: 'break-all' }}>{user?.email}</div>
        </div>

        <nav style={{ padding: '1rem 0.75rem', flex: 1 }}>
          {navItems.map(item => (
            <NavLink key={item.to} to={item.to} style={({ isActive }) => ({
              display: 'block', padding: '8px 12px', borderRadius: 'var(--radius-sm)',
              marginBottom: 2, color: isActive ? 'var(--primary)' : 'var(--muted)',
              background: isActive ? 'var(--primary-light)' : 'transparent',
              fontWeight: isActive ? 500 : 400, fontSize: 14,
              transition: 'all 0.1s'
            })}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div style={{ padding: '0 0.75rem' }}>
          <button onClick={signOut} style={{ width: '100%', textAlign: 'left', color: 'var(--muted)', fontSize: 13 }}>
            Sair
          </button>
        </div>
      </aside>

      <main style={{ flex: 1, padding: '2rem', overflowY: 'auto', maxWidth: 1100 }}>
        {children}
      </main>
    </div>
  )
}
