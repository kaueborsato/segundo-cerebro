# Segundo Cérebro

Aplicativo pessoal de conhecimento, com foco local-first e política de custo obrigatório de R$ 0,00.

## Arquitetura atual
- Frontend PWA: React + TypeScript + Vite.
- Persistência local: IndexedDB via Dexie.
- Banco em nuvem: Supabase Free, região São Paulo.
- Hospedagem: Cloudflare Pages Free.
- IA: análise via ChatGPT por exportação/importação; nenhuma chamada paga de API.

## Estrutura
- `app/`: aplicação web.
- `database/`: migrações SQL do Supabase.
- `docs/`: arquitetura e operação.

## Executar localmente
Requer Node.js 20.19+ ou 22.12+.

```bash
cd app
npm install
npm run dev
```

Build de produção: `npm run build`, saída em `app/dist`.

## Política de dados
O armazenamento local continua funcional sem conexão. Exporte backups JSON regularmente. A sincronização Supabase será ativada apenas depois da implementação e teste de autenticação e fila de sincronização.

## Custos
Não adicionar cartões, planos pagos, APIs pagas ou recursos que possam gerar cobrança. A infraestrutura deve permanecer nos planos gratuitos.
