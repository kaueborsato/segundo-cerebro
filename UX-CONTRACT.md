# UX Contract — Segundo Cérebro

## Product context
- Audience: uso pessoal, principalmente no iPhone como PWA instalada na tela inicial.
- Primary jobs: capturar rapidamente; organizar notas e livros; registrar diário; pesquisar e revisitar conceitos.
- Target market(s): Brasil.
- Active locales: pt-BR.
- Language/content register: português brasileiro, direto, acolhedor e sem jargão técnico.
- Timezone/calendar policy: datas de diário são datas locais; exibição em pt-BR.
- Accessibility target: WCAG 2.2 AA como objetivo.

## Business-context sources
| Domain / scope | Authoritative source | Source type | Reviewed date |
|---|---|---|---|
| Product intent and platform | README.md, docs/DESIGN_SYSTEM.md, .agents/skills/apple-hig/SKILL.md | Product/design brief | 2026-12-21 |
| Data and privacy | docs/INTEGRACOES.md, database/README.md | Architecture and RLS notes | 2026-12-21 |
| Data lifecycle | site/index.html and Supabase schema | Current implementation evidence | 2026-12-21 |

## Visual contract
- Project DESIGN.md: `/DESIGN.md`.
- Token ownership: existing runtime CSS variables remain canonical; DESIGN.md mirrors accepted values.
- Runtime source: `site/index.html`, CSS variables and visual identity override.
- Supported themes: light and dark via system preference.
- Design-context owner: DESIGN.md + docs/DESIGN_SYSTEM.md.

## Canonical UI Map
| Capability | Canonical owner | Source of truth | Allowed variants | Verification |
|---|---|---|---|---|
| Select/Listbox | Native HTML select | Browser/OS popup accepted for current lightweight forms | native | keyboard and iOS popup |
| Date | Native date input | Browser/OS picker accepted for journal date | native | pt-BR and iOS picker |
| Form | Native form + shared .field/.form-actions classes | site/index.html | create | invalid and busy state |
| Scrollbar | Global site stylesheet | DESIGN.md tokens | global | desktop and mobile |
| Toast | `notify()` + `#toast[aria-live]` | site/index.html | success/error/info | screen reader and timing |
| Navigation | `setTab()`, `#sideNav`, `#bottomNav` | site/index.html | sidebar / bottom bar | five mobile destinations |
| CRUD | localStorage `save()` plus Supabase sync when signed in | docs/INTEGRACOES.md | local-first | local and remote state |

## Component behavior
| Component | Default | Focus | Active | Disabled | Busy | Error |
|---|---|---|---|---|---|---|
| Button | solid/outline/ghost by emphasis | visible olive ring | subtle scale | muted | fixed geometry | inline text |
| Icon button | ghost utility | visible ring | subtle scale | muted | fixed geometry | status text |
| Input | surface fill | olive border + ring | n/a | muted | n/a | inline message |
| Search | immediate local filtering | visible ring | n/a | n/a | no layout shift | no-results state |
| Textarea | generous height | olive border + ring | n/a | muted | n/a | preserve text |

## Dataset navigation
- Notes and books are small personal collections; render all current records.
- Search state is transient and local to the active view.
- Empty/no-results states guide the next action.
- Document scroll remains the owner; tab changes return to top.

## Flow ledger
| Operation | Trigger | Pending | Success destination | Success feedback | Failure recovery | Focus outcome | Source ref |
|---|---|---|---|---|---|---|---|
| Create note | capture form | button disabled where applicable | capture/home context | toast after local save | preserve input on validation | first field or list | site/index.html |
| Create journal | journal form | submit | journal timeline | toast after local save | preserve input | timeline heading | site/index.html |
| Search | ideas search | immediate local filter | same list | result count/empty state | clear query | search input | site/index.html |
| Sync | manual or after save | sync pill pending | current view | server-confirmed sync label | show error and retain local data | no forced focus | site/index.html |
| Backup | export/import | file processing | current view | toast | invalid file message | import control | site/index.html |

## Navigation and responsive behavior
- Wide screens: persistent sidebar; capture is a primary action, not a nav destination.
- Mobile: five bottom destinations — Início, Livros, Ideias, Diário, Mapa; capture remains a floating action and toolbar action.
- Active destination is indicated by text and surface, not color alone.
- Sticky navigation must not obscure content or focused controls; content padding includes bottom safe area.

## Overlays and feedback
- Auth and quick-capture overlays are app-owned modal surfaces; Escape closes; focus management remains a known improvement area.
- Toast is placed in a stable fixed region and exposed as a polite live region.
- Destructive actions require an app-owned confirmation before future implementation.

## Async and resilience
- Local-first capture: local save is immediate and remains available without a network.
- When signed in, sync is asynchronous; only label as synchronized after server read-back succeeds.
- Offline write queue is not yet a durable conflict-aware queue; do not claim queued remote sync.
- Keep local records and JSON backup available if remote sync fails.
- No automatic deletion propagation until tombstone semantics are designed.

## Validation
- Native browser validation remains in the current forms; future validation work should move to inline app-owned errors.
- Preserve user-entered content on errors.
- Avoid duplicate submits on remote operations.

## Verification
- Static JavaScript syntax validation with Node-compatible parser.
- Test 390px and 430px viewport, desktop width, system dark mode and reduced motion.
- Manual real-device testing required for iOS safe areas, bottom navigation and keyboard interaction.
- Current implementation is single-file HTML/JS; no component test framework is configured.
