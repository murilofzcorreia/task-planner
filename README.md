# 📚 Planner de Atividades

Aplicação web para gerenciar suas atividades acadêmicas, com autenticação, banco de dados na nuvem e gráficos de progresso.

**Stack:** React + Vite · Supabase (Auth + PostgreSQL) · Recharts · React Router

---

## ✅ Funcionalidades

- Login e cadastro com e-mail e senha
- Adicionar, editar e excluir atividades
- Campos: título, matéria, tipo, prioridade, prazo, status, observações
- Filtros por status e prioridade
- Busca por texto
- Troca de status com um clique
- Alertas de atividades urgentes ou atrasadas
- Gráficos de progresso (pizza e barras)
- Cada usuário vê apenas seus próprios dados (Row Level Security)

---

## 🚀 Como configurar e rodar

### 1. Clone o repositório
```bash
git clone https://github.com/SEU_USUARIO/task-planner.git
cd task-planner
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Configure o Supabase

1. Acesse [supabase.com](https://supabase.com) e crie uma conta gratuita
2. Crie um novo projeto
3. No painel do projeto, vá em **SQL Editor**
4. Cole e execute o conteúdo do arquivo `supabase_schema.sql`
5. Vá em **Project Settings → API**
6. Copie a **Project URL** e a **anon/public key**

### 4. Configure as variáveis de ambiente
```bash
cp .env.example .env
```

Abra o arquivo `.env` e preencha com suas chaves:
```
VITE_SUPABASE_URL=https://SEU_PROJETO.supabase.co
VITE_SUPABASE_ANON_KEY=SUA_ANON_KEY_AQUI
```

### 5. Rode localmente
```bash
npm run dev
```

Acesse [http://localhost:5173](http://localhost:5173)

---

## 📦 Build e deploy

```bash
npm run build
```

A pasta `dist/` gerada pode ser hospedada gratuitamente no **Vercel** ou **Netlify**.

Para o deploy, lembre-se de configurar as variáveis de ambiente (`VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`) no painel da plataforma escolhida.

---

## 🔄 Atualizando diariamente

Para atualizar suas tarefas e enviar ao GitHub:

```bash
git add .
git commit -m "atualização: tarefas do dia $(date +%d/%m/%Y)"
git push
```

---

## 📁 Estrutura do projeto

```
src/
├── components/
│   ├── Layout.jsx       # Sidebar e navegação
│   └── TaskForm.jsx     # Formulário de criar/editar tarefas
├── hooks/
│   ├── useAuth.js       # Login, cadastro, logout
│   └── useTasks.js      # CRUD de tarefas com Supabase
├── lib/
│   └── supabase.js      # Inicialização do cliente Supabase
├── pages/
│   ├── LoginPage.jsx    # Tela de login/cadastro
│   ├── DashboardPage.jsx # Visão geral e alertas
│   ├── TasksPage.jsx    # Tabela completa com filtros
│   └── ChartsPage.jsx   # Gráficos de progresso
├── App.jsx              # Rotas principais
├── main.jsx             # Entry point
└── index.css            # Estilos globais
```

---

## 🗄️ Schema do banco de dados

| Coluna       | Tipo      | Descrição                          |
|--------------|-----------|------------------------------------|
| id           | uuid (PK) | Identificador único                |
| user_id      | uuid (FK) | Referência ao usuário autenticado  |
| title        | text      | Título da atividade                |
| subject      | text      | Nome da matéria                    |
| type         | text      | Tipo (Prova, Trabalho, etc.)       |
| priority     | text      | alta / media / baixa               |
| status       | text      | Pendente / Em andamento / Concluída|
| due_date     | date      | Prazo de entrega                   |
| notes        | text      | Observações livres                 |
| created_at   | timestamp | Data de criação automática         |
