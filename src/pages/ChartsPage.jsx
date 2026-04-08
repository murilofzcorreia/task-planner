import { useTasks } from '../hooks/useTasks'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts'

const COLORS = {
  Pendente: '#E24B4A',
  'Em andamento': '#EF9F27',
  Concluída: '#639922',
}

const PRIORITY_COLORS = {
  alta: '#A32D2D',
  media: '#854F0B',
  baixa: '#3B6D11',
}

export default function ChartsPage() {
  const { tasks, loading } = useTasks()

  if (loading) return <p style={{ color: 'var(--muted)' }}>Carregando...</p>

  const statusData = [
    { name: 'Pendente',     value: tasks.filter(t => t.status === 'Pendente').length },
    { name: 'Em andamento', value: tasks.filter(t => t.status === 'Em andamento').length },
    { name: 'Concluída',    value: tasks.filter(t => t.status === 'Concluída').length },
  ]

  const priorityData = [
    { name: 'Alta',  value: tasks.filter(t => t.priority === 'alta').length },
    { name: 'Média', value: tasks.filter(t => t.priority === 'media').length },
    { name: 'Baixa', value: tasks.filter(t => t.priority === 'baixa').length },
  ]

  const subjectMap = {}
  tasks.forEach(t => {
    const s = t.subject || 'Sem matéria'
    subjectMap[s] = (subjectMap[s] || 0) + 1
  })
  const subjectData = Object.entries(subjectMap)
    .map(([name, total]) => ({
      name,
      total,
      concluidas: tasks.filter(t => (t.subject || 'Sem matéria') === name && t.status === 'Concluída').length,
    }))
    .sort((a, b) => b.total - a.total)
    .slice(0, 8)

  const total = tasks.length
  const done  = tasks.filter(t => t.status === 'Concluída').length
  const pct   = total > 0 ? Math.round((done / total) * 100) : 0

  return (
    <div>
      <h1 style={{ fontSize: 22, fontWeight: 600, marginBottom: 6 }}>Progresso</h1>
      <p style={{ color: 'var(--muted)', fontSize: 13, marginBottom: 28 }}>Acompanhe sua evolução ao longo do semestre</p>

      <div className="card" style={{ marginBottom: 20, padding: '1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <span style={{ fontWeight: 500, fontSize: 14 }}>Progresso geral</span>
          <span style={{ fontWeight: 600, fontSize: 18, color: 'var(--success)' }}>{pct}%</span>
        </div>
        <div style={{ background: 'var(--border)', borderRadius: 99, height: 10, overflow: 'hidden' }}>
          <div style={{ width: `${pct}%`, background: 'var(--success)', height: '100%', borderRadius: 99, transition: 'width 0.5s' }} />
        </div>
        <p style={{ fontSize: 12, color: 'var(--hint)', marginTop: 6 }}>{done} de {total} atividades concluídas</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
        <div className="card">
          <h2 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>Status das atividades</h2>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={statusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70} label={({ name, value }) => value > 0 ? `${name}: ${value}` : ''} labelLine={false} fontSize={11}>
                {statusData.map(entry => (
                  <Cell key={entry.name} fill={COLORS[entry.name]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h2 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>Por prioridade</h2>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={priorityData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70} label={({ name, value }) => value > 0 ? `${name}: ${value}` : ''} labelLine={false} fontSize={11}>
                {priorityData.map(entry => (
                  <Cell key={entry.name} fill={PRIORITY_COLORS[entry.name === 'Alta' ? 'alta' : entry.name === 'Média' ? 'media' : 'baixa']} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <h2 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>Atividades por matéria</h2>
        {subjectData.length === 0
          ? <p style={{ color: 'var(--hint)', fontSize: 13 }}>Nenhuma atividade cadastrada ainda.</p>
          : (
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={subjectData} layout="vertical" margin={{ left: 10, right: 20 }}>
                <XAxis type="number" fontSize={11} tick={{ fill: 'var(--muted)' }} />
                <YAxis type="category" dataKey="name" width={110} fontSize={11} tick={{ fill: 'var(--muted)' }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="total"     name="Total"      fill="#AFA9EC" radius={[0, 4, 4, 0]} />
                <Bar dataKey="concluidas" name="Concluídas" fill="#639922" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )
        }
      </div>
    </div>
  )
}
