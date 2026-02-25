-- =====================================================
-- SITEC - Schema de Auditoria (ATUALIZADO)
-- =====================================================

-- GARANTIR QUE A TABELA USERS EXISTE (Dependência para audit_logs)
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('Gestor', 'Analista', 'Suporte')),
  sector TEXT,
  avatar TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Habilitar RLS para users se criado agora
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Tabela de Logs de Auditoria
CREATE TABLE IF NOT EXISTS audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  action TEXT NOT NULL,          -- Ex: "LOGIN", "CREATE_PROCESS", "UPDATE_STATUS", "GENERATE_PORTARIA"
  details JSONB DEFAULT '{}',    -- Detalhes extras: { "process_id": "...", "from": "...", "to": "..." }
  ip_address TEXT,               -- Opcional: IP do usuário
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Índices
CREATE INDEX IF NOT EXISTS idx_audit_logs_user_id ON audit_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created_at ON audit_logs(created_at);
CREATE INDEX IF NOT EXISTS idx_audit_logs_action ON audit_logs(action);

-- RLS (Segurança)
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Política: Todos podem CRIAR logs (o sistema insere)
CREATE POLICY "Todos podem criar logs"
  ON audit_logs FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Política: Apenas Gestores e Suporte podem VER logs (ou apenas Gestor)
CREATE POLICY "Gestores e Suporte podem ver logs"
  ON audit_logs FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM users 
      WHERE users.id = auth.uid() 
      AND users.role IN ('Gestor', 'Suporte')
    )
  );
