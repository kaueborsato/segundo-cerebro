# Segundo Cérebro

Aplicativo pessoal de conhecimento, com política de custo obrigatório de R$ 0,00.

## Estado publicado
- MVP web: https://segundo-cerebro-ed1.pages.dev
- Frontend atual em `site/index.html`, com cadastro de livros, pesquisa bibliográfica Open Library, preenchimento automático de metadados, captura de notas, conceitos, busca e backup JSON.
- Persistência atual: armazenamento local do navegador.
- Interface renovada com navegação adaptativa, tipografia do sistema, suporte a tema claro/escuro, foco por teclado e respeito a movimento reduzido.
- Deployment da renovação concluído com status `success` em 21/12/2026.

## Arquitetura e integrações
- GitHub: repositório privado e histórico do código.
- Cloudflare Pages Free: hospedagem web.
- Supabase Free (São Paulo): PostgreSQL preparado para sincronização futura.
- ChatGPT: análise manual por exportação/importação JSON, sem API paga.

## Estrutura
- `site/`: versão estática atualmente publicada.
- `app/`: protótipo React + TypeScript + Vite para evolução.
- `database/`: documentação do banco.
- `docs/`: arquitetura e integrações.

## Executar protótipo React
Requer Node.js 20.19+ ou 22.12+.

```bash
cd app
npm install
npm run dev
```

## Persistência e privacidade
O MVP publicado salva dados no navegador e permite exportar/importar backup JSON. Ainda não sincroniza entre dispositivos. O projeto Supabase está provisionado com oito tabelas e RLS habilitado; autenticação e sincronização do frontend são a próxima etapa.

## Publicação
O projeto Cloudflare atual foi criado como Direct Upload. A tentativa de conectar o GitHub por Git Integration retornou erro interno da instalação Git do Cloudflare. Portanto, commits no GitHub não são publicados automaticamente neste momento.

## Política de custo
Não adicionar cartão, upgrade, domínio pago, API paga ou serviço com cobrança. Manter todas as integrações em planos gratuitos e monitorar as cotas.
