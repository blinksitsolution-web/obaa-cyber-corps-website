# Motion map: Obaa Cyber Corps prototype

Source: `figma-import/14-motion-specs/motion-specs.json` (45 animation ids).
Everything is plain CSS plus vanilla JS in `css/styles.css` and `js/main.js`. There's no React, Framer Motion, GSAP, Lottie or CDN script.

**Tokens** (CSS custom properties): `--d-fast` 150ms, `--d-base` 240ms, `--d-slow` 400ms, `--d-reveal` 700ms.
`--e-std` cubic-bezier(0.2,0,0,1), `--e-emph` cubic-bezier(0.16,1,0.3,1), `--e-exit` cubic-bezier(0.4,0,1,1).

**Reduced motion** (`prefers-reduced-motion: reduce`): only opacity changes, each 150 ms or less. Stagger, parallax, background drift, marquee, map pin drops, transforms and clip-paths are all off. Counters show their final numbers right away. Smooth scrolling turns off.

**No-JS fallback**: `js/boot.js` adds `.js` to `<html>`. Every hidden-until-revealed rule is scoped to `.js`, so content still shows when scripts fail.

## Implemented (36 of 45)

| id | Where | How |
|---|---|---|
| hero-text | Every page hero | `[data-hero]` lines fade and rise 16px. The stagger is 80 ms and stops after 4 items. Runs once on first paint. At 390px wide the headline lines reflow inline and fade only, without the rise. |
| hero-image | Hero media plus `[data-img-reveal]` images | The hero image starts 120 ms after the text. Other images reveal with a clip-path inset and opacity once 15% is in view. |
| bg-motion | Home and hero blobs | WAAPI drifts slowly on `.hero-bg` blobs. It pauses when the hero is off-screen (IntersectionObserver) or the tab is hidden (`visibilitychange`). |
| section-enter | All `[data-reveal]` sections | Uses IntersectionObserver at a 15% threshold. Fades and rises 24px over 700ms with the emphasized ease. Runs once. |
| counters | Impact strips (Home, Impact, Donate…) | `[data-count]` counts up with rAF over 700ms when in view. `aria-label` holds the final value from the start. Reduced motion shows the final value. |
| section-transition | Adjacent sections with different tones (desktop) | When a section reaches 60% of the viewport, its background cross-fades over 400ms from the previous section's tone to its own. |
| cta-hover | `.btn` | Lifts 1px, shadow grows, the arrow nudges 3px on hover and focus-visible, and the button presses to scale(.98). Fast 150ms. |
| parallax | `.parallax` images (desktop ≥1024px only) | rAF scroll handler moves images ±20px. Off on touch, small screens and reduced motion. |
| nav-dropdown | Header menus | Opens after 120 ms of hover and closes 150 ms after the pointer leaves. Also opens on click and keyboard. Esc closes; arrow keys move focus. Scales from .98 and fades over 240ms. |
| nav-drawer | Mobile drawer (≤1024px) | Slides in with the scrim fading. Items stagger in. Has a focus trap. Closes with ✕, Esc, a scrim tap or a link. Disclosure groups animate their height. |
| nav-indicator | Header nav | An orange `li.nav-indicator` slides under the hovered or focused item and returns to the current section's item. |
| nav-hover | Nav, footer and icon buttons | Colour and underline transitions over 150ms. |
| header-scroll | Sticky header | Shrinks after 24px of scroll. Hides on a fast downward scroll and returns on upward scroll. Stays shown while focus is inside it. |
| card-elev | Linked cards | Lifts 2px and the shadow deepens on hover and focus-within. |
| card-zoom | Card and gallery photos | Image scales to 1.03–1.04 inside an overflow-hidden frame. |
| card-icon | Card icons, accordion chevrons, disclosure plus/minus | Icon tile tints and nudges on hover; chevrons rotate 180°. |
| card-stagger | Card grids | Children reveal with a 60 ms stagger (40 ms on mobile), capped at 4 steps. |
| card-transition | Outreach filter and tabs, Guides chip filter and search | FLIP: cards that leave fade and scale out, and the rest glide to their new positions. An empty state shows when nothing matches. |
| progress | Join the Corps application | The progress bar width and step dots animate on Continue and Back. |
| step-transition | Join the Corps application | The old step fades out and slides, the new step slides in from the direction of travel, and focus moves to the new step heading. |
| eligibility | Join the Corps checklist | Each tick animates. When every required item is ticked, the "Start application" button unlocks with a pulse. |
| timeline | Programme season timeline | The rail draws when it enters view. The current step is worked out from today's date and highlighted. |
| success | All forms (contact, partner, host, volunteer, newsletter, application…) | The form fades out and the success panel fades in. The check circle and tick draw with stroke-dashoffset, and focus moves to the panel. |
| map-entry | Home and Where We Work map | The Africa map fades and scales from .97 when it enters view. |
| map-markers | Ghana pin | The pin drops in after the map entry, then an orange ring pulses slowly. The pulse stops under reduced motion. |
| map-highlight | Where We Work region rows ↔ pin | Hovering or focusing a row highlights the pin, and the pin highlights the row. They're linked both ways. |
| map-switch | Where We Work | Choosing a region row (or using the arrow keys) cross-fades the info card. |
| ad-modal *(reused)* | Gallery lightbox, safety guide reader | Opens with a scrim fade and scales from .96. Closes with ✕, Esc or a scrim tap. Has a focus trap and returns focus afterwards. |
| ad-toast *(reused)* | "Coming soon" items, copy buttons, saves | Slides up and fades from the bottom, closes on its own after 4s, has a dismiss button, and is announced through `aria-live`. |
| palette | Header search (🔍, Ctrl/⌘ K) | A command palette over `js/search-index.js`. Opens with a scale and fade, filters as you type, and supports arrow keys, Enter and Esc. |
| marquee | About → "Photos from our outreaches" | A CSS keyframe loop over two copies of the photo set. The second copy is `aria-hidden`. It pauses when off-screen. |
| marquee-pause | Same section | Pauses on hover and keyboard focus. The "Pause photos"/"Play photos" button sets `aria-pressed`. Reduced motion shows a static row you can scroll. |
| anchor-scroll | In-page links, Skip to content, error summaries | `scroll-behavior:smooth` with `scroll-padding-top` so targets clear the sticky header. Error summary links move focus to the field. |
| accordion | FAQ, programme FAQ, contact quick FAQ | Height animates from 0 to auto (measured) over 240ms, the chevron rotates, and `aria-expanded` is updated. |
| tabs | FAQ tabs, Outreach tabs | The orange indicator slides to the selected tab, panels cross-fade, and arrow, Home and End keys follow the ARIA tabs pattern. |
| field | All form fields | The focus ring and border colour transition. Errors show after blur or submit with an inline message and the red tint. There's **no shake**, as spec 45 says. The brief asked for a shake, but the spec explicitly rules it out, so the spec wins. |

Also added (not a spec id): a page fade on internal link navigation, a back-to-top button, a footer reveal, and a short page-enter fade.

## Skipped (9 of 45)

These were specified as admin dashboard animations. `/admin/` is a separate demo and does not run them: there is no chart, skeleton loader, file upload, or real sign-in. The admin uses short CSS transitions, turns them off under `prefers-reduced-motion`, and stores no credentials.

| id | Reason |
|---|---|
| ad-sidebar | No admin sidebar in the public site. |
| ad-dropdown | No admin notification or profile menus. Public dropdowns are covered by nav-dropdown. |
| ad-chart | No charts. The public Impact page shows sourced numbers only. |
| ad-skeleton | No data loading. Everything is static. |
| ad-row | No admin tables. |
| ad-route | No admin module routing. |
| upload | No file uploads in the public forms. The Report a Scam page deliberately collects nothing. |
| notif-dot | No notifications. |
| auth-feedback | No sign-in on the public site. |
