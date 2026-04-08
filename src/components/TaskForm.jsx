import { useState } from 'react'

const EMPTY = { title: '', subject: '', type: 'Lista', priority: 'media', status: 'Pendente', due_date: '', notes: '' }
const TYPES = ['Prova', 'Trabalho', 'Relatório', 'Lista', 'Apresentação', 'Leitura', 'Estudo', 'Projeto', 'Pesquisa', 'Avaliação', 'Administrativo', 'Outro']

export default function TaskForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(initial || EMPTY)
  const [saving, setSaving] = useState(false)

  const set = (field, val) => setForm(f => ({ ...f, [field]: val }))

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    await onSave(form)
    setSaving(false)
  }

  const row = { display: 'flex', gap: 12 }
  const col = { flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div>
        <label>Título da atividade *</label>
        <input value={form.title} onChange={e => set('title', e.target.value)} required placeholder="Ex: Prova de Cálculo II" />
      </div>

      <div style={row}>
        <div style={col}>
          <label>Matéria</label>
          <input value={form.subject} onChange={e => set('subject', e.target.value)} placeholder="Ex: Cálculo II" />
        </div>
        <div style={col}>
          <label>Tipo</label>
          <select value={form.type} onChange={e => set('type', e.target.value)}>
            {TYPES.map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
      </div>

      <div style={row}>
        <div style={col}>
          <label>Prioridade</label>
          <select value={form.priority} onChange={e => set('priority', e.target.value)}>
            <option value="alta">Alta</option>
            <option value="media">Média</option>
            <option value="baixa">Baixa</option>
          </select>
        </div>
        <div style={col}>
          <label>Status</label>
          <select value={form.status} onChange={e => set('status', e.target.value)}>
            <option>Pendente</option>
            <option>Em andamento</option>
            <option>Concluída</option>
          </select>
        </div>
        <div style={col}>
          <label>Prazo</label>
          <input type="date" value={form.due_date} onChange={e => set('due_date', e.target.value)} />
        </div>
      </div>

      <div>
        <label>Observações</label>
        <textarea value={form.notes} onChange={e => set('notes', e.target.value)} rows={2} placeholder="Detalhes, lembretes..." />
      </div>

      <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 4 }}>
        {onCancel && <button type="button" onClick={onCancel}>Cancelar</button>}
        <button type="submit" className="primary" disabled={saving}>
          {saving ? 'Salvando...' : initial ? 'Salvar alterações' : 'Adicionar tarefa'}
        </button>
      </div>
    </form>
  )
}
