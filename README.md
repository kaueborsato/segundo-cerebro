# Segundo Cérebro

Aplicativo pessoal de conhecimento, com política de custo obrigatório de R$ 0,00.

## Estado publicado
- MVP web: https://kaueborsato.github.io/segundo-cerebro/
- Frontend atual em `site/index.html`, com pesquisa de livros em Open Library + Google Books, preenchimento automático de metadados, captura de notas, conceitos, busca e backup JSON.
- Layout mobile refinado com mais respiro, indicadores reorganizados, navegação inferior mais confortável e login em formato de folha inferior.
- Supabase Auth e sincronização de livros, anotações, diário, conceitos e conexões (branch de evolução em revisão). O armazenamento local continua ativo como base offline.
- Captura rápida por botão global e atalho `Ctrl/Cmd + Shift + K`; diário pessoal com data, título e humor.
- Interface com navegação adaptativa, tipografia do sistema, tema claro/escuro, foco por teclado, respeito a movimento reduzido e transições mais fluidas.
- Deployment da integração Supabase concluído com status `success` em 21/12/2026.

## Arquitetura e integrações
- GitHub: repositório público para o código-fonte; dados pessoais não ficam no repositório.
- GitHub Pages: hospedagem web estática gratuita. Cloudflare Pages permanece como endereço legado durante a transição.
- Supabase Free (São Paulo): autenticação, PostgreSQL e sincronização.
- Open Library: pesquisa de livros e capas.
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
O MVP mantém uma cópia local no navegador e permite exportar/importar backup JSON. A evolução em revisão amplia a sincronização para diário, conceitos e conexões. Fontes e anexos ainda não estão integrados. O projeto usa uma chave publishable no frontend e políticas RLS que limitam cada usuário aos próprios registros. Nunca colocar a chave service_role no navegador. A configuração de URL de confirmação de e-mail deve incluir o domínio GitHub Pages no painel do Supabase.

## Publicação
O projeto Cloudflare atual foi criado como Direct Upload. A tentativa de conectar o GitHub por Git Integration retornou erro interno da instalação Git do Cloudflare. Portanto, commits no GitHub não são publicados automaticamente neste momento.

## Política de custo
Não adicionar cartão, upgrade, domínio pago, API paga ou serviço com cobrança. Manter todas as integrações em planos gratuitos e monitorar as cotas.
