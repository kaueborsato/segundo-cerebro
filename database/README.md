# Banco de dados

Projeto Supabase: `segundo-cerebro` (região São Paulo, plano Free).
O esquema inicial está provisionado no projeto remoto. As tabelas incluem areas, books, notes, concepts, note_concepts, connections, sources e journals. Todas têm RLS habilitado.

Não versionar chaves secretas. O cliente web só poderá usar a publishable key com autenticação e políticas RLS.
