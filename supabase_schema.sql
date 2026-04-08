-- Execute este SQL no painel do Supabase > SQL Editor

create table tasks (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid references auth.users(id) on delete cascade not null,
  title       text not null,
  subject     text,
  type        text,
  priority    text check (priority in ('alta', 'media', 'baixa')) default 'media',
  status      text check (status in ('Pendente', 'Em andamento', 'Concluída')) default 'Pendente',
  due_date    date,
  notes       text,
  created_at  timestamptz default now()
);

-- Habilita Row Level Security (cada usuário vê só suas tasks)
alter table tasks enable row level security;

create policy "Users can manage their own tasks"
  on tasks for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
