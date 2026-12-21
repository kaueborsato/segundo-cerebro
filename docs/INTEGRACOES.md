# Integrações — Segundo Cérebro

## GitHub
- Repositório privado: https://github.com/kaueborsato/segundo-cerebro
- Função: guardar o código-fonte, histórico de alterações e documentação.
- Estado: arquivos do MVP enviados para a branch `main`.

## Cloudflare Pages
- Projeto: `segundo-cerebro`
- URL: https://segundo-cerebro-ed1.pages.dev
- Função: servir a versão web pública do aplicativo.
- Plano: Free.
- Estado: primeiro deployment direto concluído com status `success`.
- Observação: a tentativa de conectar o GitHub por Git Integration retornou erro interno 8000011 da instalação Git do Cloudflare. Por isso, o deployment atual foi feito por Direct Upload. Novas alterações no GitHub ainda não são publicadas automaticamente.

## Supabase
- Projeto: `segundo-cerebro`
- Ref: `cifzgkgxqmrfhpwoylhz`
- Região: São Paulo (`sa-east-1`)
- Organização: plano Free.
- Função: banco PostgreSQL para persistência híbrida, autenticação e sincronização futura.
- Estado: projeto ativo, esquema inicial provisionado, 8 tabelas com RLS habilitado e auditoria sem alertas.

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
A versão atualmente publicada salva livros e anotações no armazenamento local do navegador (`localStorage`) e permite exportar/importar JSON. Isso significa que os dados ainda não sincronizam entre dispositivos. O banco Supabase está pronto, mas a autenticação e a sincronização do frontend são a próxima etapa de desenvolvimento.

## Política de custo
Não adicionar cartão, upgrade, domínio pago, API paga ou recurso com cobrança. Manter todas as integrações em planos gratuitos e monitorar cotas.
