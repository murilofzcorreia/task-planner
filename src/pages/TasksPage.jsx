import { useState } from 'react'
import { useTasks } from '../hooks/useTasks'
import TaskForm from '../components/TaskForm'
import { format, parseISO, differenceInDays } from 'date-fns'

const FILTERS = ['Todas', 'Pendente', 'Em andamento', 'Concluída', 'alta', 'media', 'baixa']

export default function TasksPage() {
  const { tasks, loading, addTask, updateTask, deleteTask } = useTasks()
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [filter, setFilter] = useState('Todas')
  const [search, setSearch] = useState('')

  const today = new Date()

  const filtered = tasks
    .filter(t => {
      if (filter === 'Todas') return true
      if (['alta', 'media', 'baixa'].includes(filter)) return t.priority === filter
      return t.status === filter
    })
    .filter(t => !search || t.title.toLowerCase().includes(search.toLowerCase()) || (t.subject || '').toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      const p = { alta: 0, media: 1, baixa: 2 }
      if (p[a.priority] !== p[b.priority]) return p[a.priority] - p[b.priority]
      return (a.due_date || '9') < (b.due_date || '9') ? -1 : 1
    })

  async function handleSave(form) {
    if (editing) {
      await updateTask(editing.id, form)
      setEditing(null)
    } else {
      await addTask(form)
      setShowForm(false)
    }
  }

  async function toggleStatus(task) {
    const next = { Pendente: 'Em andamento', 'Em andamento': 'Concluída', Concluída: 'Pendente' }
    await updateTask(task.id, { status: next[task.status] })
  }

  if (loading) return <p style={{ color: 'var(--muted)' }}>Carregando...</p>

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h1 style={{ fontSize: 22, fontWeight: 600 }}>Atividades</h1>
        <button className="primary" onClick={() => { setShowForm(true); setEditing(null) }}>+ Adicionar</button>
      </div>

      {(showForm && !editing) && (
        <div className="card" style={{ marginBottom: 20 }}>
          <h2 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16 }}>Nova atividade</h2>
          <TaskForm onSave={handleSave} onCancel={() => setShowForm(false)} />
        </div>
      )}

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16, alignItems: 'center' }}>
        <input placeholder="Buscar por título ou matéria..." value={search} onChange={e => setSearch(e.target.value)}
          style={{ width: 220, padding: '6px 10px' }} />
        {FILTERS.map(f => (
          <button key={f} onClick={() => setFilter(f)}
            style={{ fontSize: 12, padding: '5px 12px', borderRadius: 20,
              background: filter === f ? 'var(--primary-light)' : 'transparent',
              color: filter === f ? 'var(--primary)' : 'var(--muted)',
              borderColor: filter === f ? 'var(--primary)' : 'var(--border)',
              fontWeight: filter === f ? 500 : 400 }}>
            {f === 'media' ? 'Média' : f}
          </button>
        ))}
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ background: 'var(--bg)' }}>
              {['Atividade', 'Matéria', 'Prioridade', 'Prazo', 'Status', 'Ações'].map(h => (
                <th key={h} style={{ padding: '10px 14px', textAlign: 'left', fontWeight: 500, fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--muted)', borderBottom: '1px solid var(--border)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(t => {
              const days = t.due_date ? differenceInDays(parseISO(t.due_date), today) : null
              const overdue = days !== null && days < 0 && t.status !== 'Concluída'
              return editing?.id === t.id ? (
                <tr key={t.id}>
                  <td colSpan={6} style={{ padding: '16px 14px', borderBottom: '1px solid var(--border)' }}>
                    <TaskForm initial={editing} onSave={handleSave} onCancel={() => setEditing(null)} />
                  </td>
                </tr>
              ) : (
                <tr key={t.id} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '10px 14px', fontWeight: 500 }}>
                    <div>{t.title}</div>
                    {t.notes && <div style={{ fontSize: 11, color: 'var(--hint)', marginTop: 2 }}>{t.notes}</div>}
                  </td>
                  <td style={{ padding: '10px 14px', color: 'var(--muted)' }}>{t.subject}</td>
                  <td style={{ padding: '10px 14px' }}>
                    <span className={`badge badge-${t.priority}`}>{t.priority === 'media' ? 'Média' : t.priority.charAt(0).toUpperCase() + t.priority.slice(1)}</span>
                  </td>
                  <td style={{ padding: '10px 14px', color: overdue ? 'var(--danger)' : 'var(--muted)', fontWeight: overdue ? 500 : 400 }}>
                    {t.due_date ? (
                      <>
                        <div>{format(parseISO(t.due_date), 'dd/MM/yyyy')}</div>
                        {t.status !== 'Concluída' && days !== null && (
                          <div style={{ fontSize: 11 }}>{days === 0 ? 'Hoje!' : days < 0 ? 'Atrasada' : `${days}d`}</div>
                        )}
                      </>
                    ) : '—'}
                  </td>
                  <td style={{ padding: '10px 14px' }}>
                    <button onClick={() => toggleStatus(t)}
                      style={{ fontSize: 11, padding: '3px 8px', borderRadius: 20,
                        background: t.status === 'Concluída' ? 'var(--success-light)' : t.status === 'Em andamento' ? 'var(--warning-light)' : 'var(--danger-light)',
                        color: t.status === 'Concluída' ? 'var(--success)' : t.status === 'Em andamento' ? 'var(--warning)' : 'var(--danger)',
                        borderColor: 'transparent', cursor: 'pointer' }}>
                      {t.status}
                    </button>
                  </td>
                  <td style={{ padding: '10px 14px' }}>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button onClick={() => setEditing(t)} style={{ fontSize: 12, padding: '3px 8px' }}>Editar</button>
                      <button onClick={() => deleteTask(t.id)} className="danger" style={{ fontSize: 12, padding: '3px 8px' }}>×</button>
                    </div>
                  </td>
                </tr>
              )
            })}
            {filtered.length === 0 && (
              <tr><td colSpan={6} style={{ padding: '2rem', textAlign: 'center', color: 'var(--hint)' }}>Nenhuma atividade encontrada.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
