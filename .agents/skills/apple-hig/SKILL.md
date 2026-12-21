---
name: apple-hig
description: "Design, implement, and review the Segundo Cérebro interface using Apple's Human Interface Guidelines adapted for the web. Use for navigation, typography, color, responsive layouts, interaction states, accessibility, and visual polish."
---

# Apple HIG — Segundo Cérebro

Use this skill whenever changing the Segundo Cérebro interface.

## Product intent
A calm, personal knowledge workspace for capturing thoughts, reading notes, linking concepts, and revisiting ideas. The content is the product; interface chrome must stay quiet. Preserve the product's identity and existing data model unless a change is explicitly requested.

## Design rules
- Apply Apple's HIG principles: clarity, deference, depth, consistency, accessibility, and user control.
- Adapt platform patterns honestly for the web. Do not claim CSS is native iOS or imitate protected system dialogs, icons, or proprietary materials.
- Use the system font stack first: `-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", sans-serif`.
- Use semantic color tokens for background, elevated surfaces, primary/secondary text, separators, accent, success, warning, and destructive states. Support light and dark appearance.
- Establish a clear content hierarchy. Prefer whitespace, typography, and subtle separators over decorative cards.
- Use a persistent sidebar on wide layouts and a bottom tab bar on compact/mobile layouts. Tabs are destinations, never actions.
- Use buttons for actions, toolbars for contextual actions, and sheets/dialogs only when the task benefits from focused presentation.
- Ensure interactive targets are at least 44×44 CSS px on touch layouts; provide visible keyboard focus and logical tab order.
- Respect `prefers-reduced-motion`, sufficient contrast, zoom, and text resizing. Never rely on color, hover, motion, or icons alone to convey meaning.
- Provide explicit empty, loading, success, offline, error, and destructive-action states where relevant. Preserve drafts and make recovery easy.
- Use restrained motion (roughly 160–240ms) only when it explains state changes.
- Use SF Symbols only where licensing and platform rules permit; otherwise use accessible inline SVG or a consistent open icon set. Never use SF Symbols as a logo or app mark.

## Workflow
1. Inspect the existing UI, routes, data model, and persistence before editing.
2. Identify the primary task and the most important navigation destinations.
3. Make a coherent system change rather than isolated visual tweaks.
4. Keep all existing data and backup/import compatibility intact.
5. Test narrow and wide layouts, keyboard navigation, empty and populated states, light/dark appearance, and reduced motion.
6. Report what was implemented and what still needs real-device/user testing.

## Official references
- Apple Design Principles: https://developer.apple.com/design/human-interface-guidelines/design-principles/
- Tab Bars: https://developer.apple.com/design/human-interface-guidelines/tab-bars
- Sidebars: https://developer.apple.com/design/human-interface-guidelines/sidebars
- Toolbars: https://developer.apple.com/design/human-interface-guidelines/toolbars
- SF Symbols: https://developer.apple.com/design/human-interface-guidelines/sf-symbols

This is an independent project skill inspired by public Apple HIG guidance, not an Apple-authored or Apple-endorsed skill.
