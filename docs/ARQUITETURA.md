# Arquitetura — Segundo Cérebro

## Regras inegociáveis
- Custo obrigatório: R$ 0,00. Não habilitar serviços, add-ons, domínios ou APIs pagos.
- Local-first: IndexedDB é a camada de captura e leitura imediata.
- Nuvem Supabase Free é camada opcional de sincronização, não substitui backups.
- ChatGPT é utilizado por exportação/importação, sem API paga.

## Serviços conectados
- GitHub: versionamento e fonte do código.
- Cloudflare Pages: hospedagem estática da PWA.
- Supabase: PostgreSQL, autenticação e armazenamento privado.

## Modelo de conhecimento
Livros, notas, conceitos e relações entre notas são entidades distintas. Relações sugeridas pelo ChatGPT devem ser importadas como propostas e aceitas pelo usuário.

## Segurança
Todas as tabelas pessoais no Supabase usam Row Level Security. Chaves privilegiadas nunca devem ser publicadas no frontend. Apenas publishable/anon key pode ser usada no cliente junto com Auth e RLS.

## Estado de implementação
- MVP local: captura de livros/notas, busca, conceitos, backup.
- Supabase: projeto e esquema inicial criados.
- Pendentes: autenticação, sync idempotente, conflitos, importação de conexões ChatGPT.
