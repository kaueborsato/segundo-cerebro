# Integrações — Segundo Cérebro

## GitHub
- Repositório privado: https://github.com/kaueborsato/segundo-cerebro
- Função: guardar o código-fonte, histórico de alterações e documentação.
- Estado: arquivos do MVP enviados para a branch `main`.

## Cloudflare Pages
- Projeto: `segundo-cerebro`
- URL principal: https://segundo-cerebro-ed1.pages.dev
- Função: servir a versão web pública do aplicativo.
- Plano: Free.
- Estado: deployment direto da integração Supabase concluído com status `success` em 21/12/2026.
- Observação: o projeto usa Direct Upload. A tentativa de conectar o GitHub por Git Integration retornou erro interno 8000011 da instalação Git do Cloudflare. Novas alterações no GitHub ainda não são publicadas automaticamente.

## Supabase
- Projeto: `segundo-cerebro`
- Ref: `cifzgkgxqmrfhpwoylhz`
- Região: São Paulo (`sa-east-1`)
- Organização: plano Free.
- Função: autenticação e banco PostgreSQL para sincronização.
- Estado: projeto ativo, oito tabelas com RLS habilitado; frontend agora inclui cadastro/entrada por e-mail e senha, sincronização manual e automática após novos registros.
- Segurança: frontend usa somente publishable key; nenhuma chave service_role é embutida. Políticas RLS limitam operações a linhas cujo `user_id = auth.uid()`. Auditoria de segurança consultada após a integração sem alertas de severidade warning ou superior.
- Dados sincronizados nesta etapa: livros e anotações. A cópia local em `localStorage` continua ativa; não há rotina de exclusão remota nesta versão.
- Mapeamento adicional em `books`: `publisher`, `published_year`, `open_library_key`, `cover_id`, `area_name`.
- Mapeamento adicional em `notes`: `concept_names` (array de texto).
- Pendência de configuração: conferir no painel Supabase, em Authentication → URL Configuration, se o domínio Cloudflare publicado está na lista de Redirect URLs para confirmação de e-mail.

### Tabelas
- `areas`: áreas/categorias pessoais.
- `books`: livros e estado de leitura.
- `notes`: citações, reflexões, ideias, resumos e registros.
- `concepts`: conceitos normalizados.
- `note_concepts`: relação entre notas e conceitos.
- `connections`: ligações entre notas, manuais ou sugeridas pelo ChatGPT.
- `sources`: referências, imagens, URLs e anexos de origem.
- `journals`: entradas de diário.

## Open Library
- Função: pesquisar livros por título, autor ou ISBN e recuperar metadados bibliográficos e capas.
- Integração: API pública `https://openlibrary.org/search.json` e Covers API.
- Estado: pesquisa implementada no cadastro de livros; seleção preenche título, autor, editora, ano, ISBN, identificador Open Library e capa quando disponíveis.
- Custo: sem chave de API e sem assinatura. Requer conexão com a internet e está sujeita às políticas de uso e disponibilidade do serviço.
- Atribuição: a interface identifica a Open Library como fonte e inclui link para o registro do livro.

## ChatGPT
- Função: analisar exportações do usuário, sugerir conceitos e conexões, e devolver dados estruturados para importação.
- Estado: fluxo manual por JSON. Não há integração automática com a API da OpenAI e não há custo de API.

## Estado real do MVP publicado
A interface segue funcionando localmente sem login. Ao entrar com uma conta Supabase, a aplicação combina os registros locais com os registros remotos e sincroniza livros e anotações. O escopo de sincronização ainda é inicial: conceitos são armazenados como nomes junto às notas; conexões, fontes, diário e arquivos não estão sincronizados nesta etapa. A sincronização foi publicada, mas precisa de teste funcional com uma conta real no navegador antes de ser considerada validada ponta a ponta.

## Política de custo
Não adicionar cartão, upgrade, domínio pago, API paga ou recurso com cobrança. Manter todas as integrações em planos gratuitos e monitorar cotas.
