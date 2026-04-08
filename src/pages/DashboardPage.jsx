import { useTasks } from '../hooks/useTasks'
import { Link } from 'react-router-dom'
import { format, parseISO, differenceInDays } from 'date-fns'
import { ptBR } from 'date-fns/locale'

export default function DashboardPage() {
  const { tasks, loading } = useTasks()

  if (loading) return <p style={{ color: 'var(--muted)' }}>Carregando...</p>

  const today = new Date()
  const pending    = tasks.filter(t => t.status === 'Pendente').length
  const inProgress = tasks.filter(t => t.status === 'Em andamento').length
  const done       = tasks.filter(t => t.status === 'Concluída').length
  const urgent     = tasks.filter(t => {
    if (!t.due_date || t.status === 'Concluída') return false
    return differenceInDays(parseISO(t.due_date), today) <= 3
  })

  const stats = [
    { label: 'Total', value: tasks.length, color: 'var(--text)' },
    { label: 'Pendentes', value: pending, color: 'var(--danger)' },
    { label: 'Em andamento', value: inProgress, color: 'var(--warning)' },
    { label: 'Concluídas', value: done, color: 'var(--success)' },
  ]

  return (
    <div>
      <h1 style={{ fontSize: 22, fontWeight: 600, marginBottom: 4 }}>Visão geral</h1>
      <p style={{ color: 'var(--muted)', marginBottom: 28, fontSize: 13 }}>
        {format(today, "EEEE, d 'de' MMMM", { locale: ptBR })}
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 28 }}>
        {stats.map(s => (
          <div key={s.label} className="card" style={{ padding: '1rem' }}>
            <div style={{ fontSize: 11, color: 'var(--hint)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>{s.label}</div>
            <div style={{ fontSize: 28, fontWeight: 600, color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      {urgent.length > 0 && (
        <div className="card" style={{ marginBottom: 28, borderLeft: '3px solid var(--danger)', borderRadius: 'var(--radius-sm)' }}>
          <h2 style={{ fontSize: 14, fontWeight: 600, marginBottom: 12, color: 'var(--danger)' }}>
            ⚠ Atividades urgentes ({urgent.length})
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {urgent.map(t => {
              const days = differenceInDays(parseISO(t.due_date), today)
              return (
                <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 500 }}>{t.title}</span>
                  <span style={{ fontSize: 12, color: 'var(--danger)' }}>
                    {days === 0 ? 'Hoje!' : days < 0 ? 'Atrasada' : `${days}d restantes`}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      )}

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h2 style={{ fontSize: 15, fontWeight: 600 }}>Próximas atividades</h2>
          <Link to="/tasks" style={{ fontSize: 12, color: 'var(--primary)' }}>Ver todas →</Link>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {tasks.filter(t => t.status !== 'Concluída').slice(0, 6).map(t => (
            <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
              <div>
                <div style={{ fontWeight: 500, fontSize: 13 }}>{t.title}</div>
                <div style={{ fontSize: 12, color: 'var(--hint)' }}>{t.subject} · {t.type}</div>
              </div>
              <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexShrink: 0 }}>
                <span className={`badge badge-${t.priority}`}>{t.priority === 'media' ? 'Média' : t.priority.charAt(0).toUpperCase() + t.priority.slice(1)}</span>
                {t.due_date && <span style={{ fontSize: 12, color: 'var(--muted)' }}>{format(parseISO(t.due_date), 'dd/MM')}</span>}
              </div>
            </div>
          ))}
          {tasks.filter(t => t.status !== 'Concluída').length === 0 && (
            <p style={{ color: 'var(--hint)', fontSize: 13 }}>Nenhuma atividade pendente. 🎉</p>
          )}
        </div>
      </div>
    </div>
  )
}
