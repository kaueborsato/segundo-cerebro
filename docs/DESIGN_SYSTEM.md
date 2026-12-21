# Design system — Segundo Cérebro

## Direction
Apple + editorial: a calm personal knowledge library with warm paper surfaces, olive semantic actions, system typography for controls and restrained serif display typography for reading. Apple-inspired web UI, not a pixel copy of iOS. The runtime CSS variables in `site/index.html` remain canonical; root `DESIGN.md` documents the approved values.

## Navigation
- Wide screens: compact persistent sidebar for Início, Livros, Ideias, Diário and Mapa; Capturar is a separate primary action.
- Small screens: five-destination bottom tab bar (Início, Livros, Ideias, Diário, Mapa); capture remains a separate toolbar/floating compose action, never a tab.
- Keep current destination and search context visible.

## Visual language
- System font stack for controls/body, Georgia display face for editorial headings, semantic olive/ivory tokens, subtle surfaces and separators.
- Use brand accent sparingly; content and typography carry hierarchy.
- Warm paper/ivory surfaces, olive action color, consistent 14–18px radii; avoid excessive nested cards and heavy shadows.
- Light and dark appearances; support system preference.
- Motion is restrained and disabled when reduced motion is requested.

## Interaction and accessibility
- Touch targets at least 44px, keyboard-visible focus, semantic labels, sufficient contrast.
- Forms preserve drafts on validation errors; success/error feedback is concise and non-blocking.
- Destructive actions require clear labels and recovery where practical.
- Search is immediate, forgiving, and keyboard accessible.
- Empty states explain the next useful action without clutter.

## Data and privacy
- Preserve local-first capture and JSON backup compatibility.
- Never imply cross-device sync until Supabase Auth and data synchronization are implemented and tested.
- Never expose Supabase service-role keys in the client.
