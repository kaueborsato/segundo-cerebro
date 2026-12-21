---
version: 1
name: "Segundo Cérebro"
description: "Um espaço pessoal de conhecimento com linguagem editorial acolhedora e ergonomia inspirada em interfaces iOS."
colors:
  primary: "#68735E"
  background: "#F6F4EE"
  surface: "#FFFEFA"
  surface-secondary: "#EEECE4"
  text: "#252720"
  muted: "#77796E"
  line: "#DDE0D5"
  success: "#46765B"
  danger: "#B94D43"
typography:
  sans:
    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", sans-serif'
  display:
    fontFamily: 'Georgia, "Times New Roman", serif'
  mono:
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace'
rounded:
  DEFAULT: "0.875rem"
  sm: "0.625rem"
  md: "0.875rem"
  lg: "1.125rem"
spacing:
  section-gap: "2.5rem"
  page-max: "70rem"
components:
  button: {}
  card: {}
  navigation: {}
  field: {}
  toast: {}
  dialog: {}
---

# Segundo Cérebro Design System

## Overview

### Creative North Star
Uma biblioteca pessoal de pensamentos: a calma tátil de um livro bem editado combinada à clareza e previsibilidade de uma boa interface iOS. A personalidade aparece na tipografia editorial dos títulos, no papel levemente aquecido e no verde-oliva discreto; o conteúdo permanece protagonista.

### Product context and register
- **Audience and primary job:** uso pessoal; capturar, organizar e revisitar pensamentos, ideias, leituras e conexões.
- **Target market(s) and evidence:** Brasil; interface e conteúdo em português brasileiro.
- **Locale(s) and language policy:** pt-BR; datas exibidas com `toLocaleDateString('pt-BR')`.
- **Usage scene:** prioritariamente iPhone, instalado na tela inicial como PWA; desktop é uma superfície complementar para organização.
- **Register:** híbrido — produto funcional e silencioso, com personalidade editorial em títulos e superfícies de leitura.
- **Memorable signature:** títulos serifados grandes sobre fundo marfim, com um botão de captura verde-oliva flutuante no alcance do polegar.
- **Restraint:** sem gradientes chamativos, glassmorphism excessivo, cartões dentro de cartões ou animação decorativa.
- **Anti-references:** dashboards corporativos densos, interfaces neon, imitação literal de telas ou ícones proprietários da Apple.
- **Token ownership/runtime mapping:** CSS variables no início e no bloco de identidade visual de `site/index.html` são a fonte runtime atual; este documento registra os valores aprovados. Mudanças devem atualizar ambos no mesmo commit.

## Colors
- Fundo `#F6F4EE`: papel quente e neutro.
- Superfície `#FFFEFA`: cartões e áreas elevadas.
- Superfície secundária `#EEECE4`: estados selecionados e fundos sutis.
- Texto `#252720`, muted `#77796E`, separadores `#DDE0D5`.
- Ação principal `#68735E`; sucesso `#46765B`; perigo `#B94D43`.
- Tema escuro remapeia as mesmas funções sem mudar o significado semântico: fundo `#171915`, superfície `#20231D`, texto `#F0EEE5`, acento `#B4C09F`.
- Cor nunca é o único indicador de estado; texto, ícone e forma também comunicam.

## Typography
- Corpo e controles usam a pilha de sistema do iOS/macOS com fallbacks nativos.
- Títulos de páginas e seções usam Georgia como voz editorial, peso regular e tracking compacto.
- Corpo com 15–16px e line-height generoso; controles nunca abaixo de 14px.
- Labels e metadados são pequenos, mas permanecem legíveis e contrastantes.
- Não carregar fontes externas para preservar desempenho e evitar layout shift.

## Layout
- Mobile-first, safe areas respeitadas com `env(safe-area-inset-*)`.
- Conteúdo centralizado com largura máxima de 70rem no desktop.
- Desktop: sidebar persistente e ação de captura destacada.
- Mobile: cinco destinos na barra inferior — Início, Livros, Ideias, Diário e Mapa. Captura é uma ação, não uma aba, e fica no botão flutuante e na toolbar.
- Alvos de toque com pelo menos 44px; barra inferior não deve cobrir conteúdo ou foco.
- Listas permanecem fluidas e rolagem pertence ao documento, exceto overlays e listas explicitamente delimitadas.

## Elevation & Depth
- Hierarquia principalmente por espaço, tipografia, superfícies e linhas finas.
- Sombras discretas e reservadas a overlays, botões flutuantes e superfícies que precisam de separação.
- Blur apenas em toolbar e barra inferior translúcidas; conteúdo de leitura permanece sólido.

## Shapes
- Campos e botões: 14px; cards: 16–18px; folhas modais com cantos superiores maiores no mobile.
- Ícones textuais atuais permanecem consistentes até uma migração deliberada para uma biblioteca de ícones.
- Separadores finos substituem bordas pesadas.

## Components

### Foundational visual states
Default calmo; hover apenas como reforço em dispositivos com hover; focus-visible nítido; active com leve compressão; disabled com contraste reduzido sem parecer clicável; busy preserva dimensões; success/warning/error sempre incluem texto.

### Buttons and actions
Uma ação primária por região, preenchida em oliva; ações secundárias contornadas; ações utilitárias em ghost; destrutivas separadas e em vermelho. Botões mantêm altura e largura durante carregamento.

### Navigation and data display
Sidebar desktop com rótulos; bottom bar mobile com cinco destinos e seleção em fundo oliva suave. Captura é uma ação global separada. Listas de notas usam divisores, não cartões individuais excessivos.

### Forms and overlays
Campos com labels persistentes, fundo de superfície e foco oliva. Modais no mobile surgem como bottom sheets, respeitando safe area e teclado. Feedback usa toast compartilhado e live region.

### Iconography
Ícones textuais atuais são provisórios; cada botão somente-ícone mantém aria-label. Não usar símbolos proprietários sem licença.

### Motion
Feedback de toque 160–240ms; entrada de conteúdo 300–420ms apenas na troca de tela; easing ease-out. Respeitar `prefers-reduced-motion`; nenhuma animação deve bloquear escrita ou rolagem.

### Content and data visualization
Português brasileiro, linguagem direta e acolhedora. Verbos claros: Capturar, Salvar, Pesquisar, Sincronizar, Exportar. Estados de sincronização devem descrever o estado real, nunca prometer que algo foi salvo remotamente sem confirmação.

## Do's and Don'ts
- **Do:** deixe a escrita e a leitura dominarem a tela.
- **Do:** mantenha cinco destinos no mobile e captura como ação global.
- **Don't:** usar sombras fortes, gradientes coloridos ou blur em toda a interface.
- **Don't:** comunicar sincronização, privacidade ou sucesso além do que o sistema realmente confirmou.
