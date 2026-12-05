# Brand deviations from the generated design system

The files in this folder are the UI UX Pro Max v2 design-system generator output. Implementation keeps the existing Obaa Cyber Corps brand unless a contrast failure required a change.

## What was generated

- Public system, query `non-profit charity storytelling` (category Non-profit/Charity): `design-system/MASTER.md` and `design-system/obaa-cyber-corps/MASTER.md`. Page overrides: `pages/home.md`, `pages/dashboard.md`, `pages/inbox.md`, `pages/content-editor.md`.
- Admin system, query `education content admin dashboard`: `design-system/obaa-admin/MASTER.md`, with the same page overrides under `obaa-admin/pages/`.
- An earlier public query (`nonprofit education community safety landing`) returned a dark slate palette and was not persisted. The admin retry replaced a glassmorphism result (conditional contrast risk) with Minimalism & Swiss Style.

## Kept on purpose

| Generator suggestion | What the prototype uses | Why |
|---|---|---|
| Public colours `#0891B2`, `#ECFEFF`, `#EA580C`, foreground `#164E63` | Brand `#14532D`, `#0B3D26`, `#F28C28`, `#FFF1DF`, `#FFFFFF`, `#FAFAF7`, `#17231C`, `#647067`, `#EAF3EC` | Client palette. Orange button text is `#17231C` on `#F28C28` (about 6.6:1). Orange is not used as small text on white (that pair is about 2.4:1). |
| Admin colours: dark slate `#0F172A` / `#1E293B`, accent `#22C55E`, Fira Code + Fira Sans | Same brand palette, Manrope headings, Inter body, light sand canvas, deep-green sidebar | Swiss layout (sidebar, top bar, cards, tables, forms) is followed. The dark tokens were not required to fix a contrast failure. |
| Public type: Inter + Playfair Display | Manrope headings, Inter body | No accessibility fault in the brand pairing. |
| GSAP ScrollTrigger snippet | Existing vanilla CSS and IntersectionObserver | The brief forbids heavy animation libraries. `prefers-reduced-motion` still shortens motion to opacity. |
| Testimonials carousel, Contact Sales, client logos | Existing Join / guides / report / host paths. No new quotes or partners | Do not invent testimonials, partnerships, or sales claims. |
| “No impact data” anti-pattern | Published figures stay. Unconfirmed counts stay “Count in progress” | Inventing statistics would break the source-of-truth rule. |
| “Use realistic sample data” and chart zoom on the dashboard override | Inboxes are labelled placeholders. No chart library | Placeholder rows are not presented as real reports, messages, or volunteers. |
| Home max width 1200px | Existing 1280px wrap | Not an accessibility requirement. |

## Contrast fix inside the brand

`--muted` was `#8A948C` (about 3.1:1 on white) and is used for “Logo needed” / “Photo needed” labels. It is now `#647067`, the existing ink colour, which clears 4.5:1. The listed brand colours are unchanged.
