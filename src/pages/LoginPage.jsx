import { useState } from 'react'
import { useAuth } from '../hooks/useAuth'

export default function LoginPage() {
  const { signIn, signUp } = useAuth()
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setMsg(null)
    const error = isLogin
      ? await signIn(email, password)
      : await signUp(email, password)
    if (error) setMsg({ type: 'error', text: error.message })
    else if (!isLogin) setMsg({ type: 'success', text: 'Conta criada! Verifique seu e-mail.' })
    setLoading(false)
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: 'var(--bg)' }}>
      <div className="card" style={{ width: 360 }}>
        <h1 style={{ fontSize: 20, fontWeight: 600, marginBottom: 4 }}>📚 Planner de Atividades</h1>
        <p style={{ color: 'var(--muted)', fontSize: 13, marginBottom: 24 }}>
          {isLogin ? 'Entre na sua conta' : 'Crie sua conta gratuita'}
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <label>E-mail</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="seu@email.com" />
          </div>
          <div>
            <label>Senha</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="Mínimo 6 caracteres" />
          </div>

          {msg && (
            <div style={{ padding: '8px 12px', borderRadius: 'var(--radius-sm)', fontSize: 13,
              background: msg.type === 'error' ? 'var(--danger-light)' : 'var(--success-light)',
              color: msg.type === 'error' ? 'var(--danger)' : 'var(--success)' }}>
              {msg.text}
            </div>
          )}

          <button type="submit" className="primary" disabled={loading} style={{ marginTop: 4 }}>
            {loading ? 'Aguarde...' : isLogin ? 'Entrar' : 'Criar conta'}
          </button>
        </form>

        <p style={{ marginTop: 16, fontSize: 12, color: 'var(--muted)', textAlign: 'center' }}>
          {isLogin ? 'Não tem conta? ' : 'Já tem conta? '}
          <button onClick={() => { setIsLogin(!isLogin); setMsg(null) }}
            style={{ background: 'none', border: 'none', color: 'var(--primary)', padding: 0, fontSize: 12, cursor: 'pointer' }}>
            {isLogin ? 'Criar conta' : 'Entrar'}
          </button>
        </p>
      </div>
    </div>
  )
}
