# Integrações — Segundo Cérebro

## GitHub
- Repositório público (somente código): https://github.com/kaueborsato/segundo-cerebro
- Função: guardar o código-fonte, histórico de alterações e documentação.
- Estado: arquivos do MVP enviados para a branch `main`.

## GitHub Pages
- URL publicada: https://kaueborsato.github.io/segundo-cerebro/
- Função: servir a versão web pública do aplicativo estático.
- Publicação: GitHub Actions, a partir da pasta `site/`.
- Cloudflare Pages: endereço legado `https://segundo-cerebro-ed1.pages.dev`; manter até concluir a validação de login e sincronização no novo domínio.

## Supabase
- Projeto: `segundo-cerebro`
- Ref: `cifzgkgxqmrfhpwoylhz`
- Região: São Paulo (`sa-east-1`)
- Organização: plano Free.
- Função: autenticação e banco PostgreSQL para sincronização.
- Estado: projeto ativo, oito tabelas com RLS habilitado; frontend inclui cadastro/entrada por e-mail e senha, sincronização manual e automática após novos registros.
- Sincronização da branch em revisão: `books`, `notes`, `journals`, `concepts`, `note_concepts` e `connections`.
- Segurança: frontend usa somente publishable key; nenhuma chave service_role é embutida. Políticas RLS limitam operações a linhas cujo `user_id = auth.uid()`. Auditoria de segurança consultada após a integração sem alertas de severidade warning ou superior.
- Dados sincronizados na versão atualmente publicada: livros e anotações. A branch de evolução adiciona diário, conceitos normalizados e conexões.
- Ainda pendente: `sources`, arquivos/anexos e rotina segura de exclusão/tombstones. A cópia local em `localStorage` continua ativa.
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

## Catálogos de livros: Open Library + Google Books
- Open Library: API pública `https://openlibrary.org/search.json` e Covers API; não exige chave nesta implementação.
- Google Books: API `https://www.googleapis.com/books/v1/volumes`; adicionada como segunda fonte de pesquisa, com metadados, ISBN, capa e link para o registro.
- Busca: consulta as duas fontes em paralelo, combina os resultados e tenta remover duplicatas por ISBN ou título/autor.
- Configuração Google Books: exige uma chave de API do Google Cloud com a Books API habilitada. A chave pode ser informada na seção opcional de configuração da tela Livros e fica salva somente no armazenamento local do navegador. Restringir a chave por HTTP referrer ao domínio do aplicativo.
- Custo: o Google Cloud disponibiliza cotas conforme o projeto e a API; não assumir uso ilimitado nem criar cobrança. Conferir quotas e faturamento no console antes de habilitar.
- Limitações: resultados e capas variam conforme cobertura dos catálogos, idioma e edição; manter cadastro manual como alternativa.

## ChatGPT
- Função: analisar exportações do usuário, sugerir conceitos e conexões, e devolver dados estruturados para importação.
- Estado: fluxo manual por JSON. Não há integração automática com a API da OpenAI e não há custo de API.

## Estado real do MVP publicado
A interface segue funcionando localmente sem login. Ao entrar com uma conta Supabase, a aplicação combina os registros locais com os registros remotos e sincroniza livros e anotações. O escopo publicado permanece inicial. A branch `feat/diary-quick-capture-full-sync` adiciona diário, conexões e tabelas normalizadas de conceitos; fontes e anexos continuam pendentes até implementação de upload privado com RLS. A sincronização foi publicada, mas precisa de teste funcional com uma conta real no navegador antes de ser considerada validada ponta a ponta.

## Recursos inspirados em projetos open source
- Blinko/Memos: captura rápida, Markdown como evolução e diário cronológico.
- Syncthing: princípios de sincronização idempotente e resolução explícita de conflitos.
- Paperless-ngx: referência para futura biblioteca documental e OCR; não será hospedado como serviço separado.
- Não copiar aplicações inteiras: adaptar somente comportamentos necessários e respeitar as licenças originais.

## Política de custo
Não adicionar cartão, upgrade, domínio pago, API paga ou recurso com cobrança. Manter todas as integrações em planos gratuitos e monitorar cotas.
