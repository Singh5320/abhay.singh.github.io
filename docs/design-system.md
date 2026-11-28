# Provisional design system

The foundation establishes replaceable structure. Color, typography, component appearance, and motion remain open for review.

## Token layers

`src/styles/tokens.css` exposes semantic Tailwind theme tokens. Components use these names instead of repeating raw colors or dimensions.

| Token | Purpose |
| --- | --- |
| `canvas`, `surface`, `soft` | Page, panel, and hover surfaces |
| `ink`, `muted` | Primary and secondary text |
| `line`, `focus` | Dividers and keyboard focus |
| `font-sans` | Local system font stack; no external font request |
| `radius-control`, `radius-panel` | Small controls and larger panels |
| `radius-shell`, `shadow-shell` | Outer application frame |
| `container-site`, `container-reading` | Overall and prose widths |
| `spacing` | Quarter-rem spacing unit used by Tailwind utilities |

Body text starts at 16px, with 14px navigation and secondary labels. The header and page content share one container. At narrow widths navigation uses two or three columns; at `sm` and wider it wraps horizontally. Home section links change from one column to two. Controls have a minimum 44px height.

The first layout iteration uses a centered, rounded navigation group above a separate framed content surface, inspired by the primary reference. Active links use a filled pill. The frame has a compact identity bar and responsive content padding. On mobile, the navigation becomes a rounded grid so all six destinations remain visible. The light palette and surface treatment are provisional.

## Reusable components

| Component | Responsibility |
| --- | --- |
| `Container` | Shared width and responsive inline padding |
| `Badge` | Non-interactive status label |
| `Card` | Neutral bordered surface |
| `Button`, `ButtonLink` | Shared primary/secondary appearances with correct button/link semantics |
| `PageHeader` | Single page heading, description, optional placeholder label |
| `EmptyState` | Clearly stated absence of content |
| `SiteNavigation` | Shared navigation with active-page indication |
| `SiteLayout` | Header, main, footer, title updates, focus and scroll management |
| `PlaceholderPage` | Reusable composition for pages awaiting content |

Use native HTML semantics. `Card` is not automatically clickable; use a real link for navigation. `Button` defaults to `type="button"`. A skip link focuses the main region without overwriting the hash router URL. Route changes update the document title and focus the main region. Shared styles expose keyboard focus and respect reduced motion.

## Deferred decisions

The Home introduction now uses `IntroductionPanel` with static `MessageBubble` surfaces and a portfolio directory sidebar. At widths below `lg`, the sidebar stacks below the introduction. These are labeled placeholders, without a chat input, simulated typing, personal claims, or a subscription form. This branch builds on `feat/rounded-navigation-layout`; review or merge that layout first.

Brand identity, final fonts and palette, photography, personal copy, case-study structure, writing sources, theme switching, transitions, and the 3D helmet introduction remain outside this foundation. The existing home introduction placeholder can be replaced with an isolated introduction feature in a later review. No speculative 3D module or dependency is preinstalled.
