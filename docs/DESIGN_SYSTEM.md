# Design system — Segundo Cérebro

## Direction
An editorial, calm, native-feeling knowledge workspace. Apple-inspired web UI, not a pixel copy of iOS. Preserve the current warm neutral brand character while adopting platform-aware layout and interactions.

## Navigation
- Wide screens: compact persistent sidebar for Início, Capturar, Livros, Ideias, Mapa and Ajustes.
- Small screens: persistent bottom tab bar for primary destinations; capture remains an action reachable from the toolbar/floating compose control, not a tab.
- Keep current destination and search context visible.

## Visual language
- System font stack, semantic tokens, subtle surfaces and separators.
- Use brand accent sparingly; content and typography carry hierarchy.
- Rounded rectangles with consistent radii; avoid excessive nested cards and heavy shadows.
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
