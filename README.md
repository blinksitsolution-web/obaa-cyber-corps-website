# Obaa Cyber Corps: clickable website prototype

**Prototype URL:** https://blinksitsolution-web.github.io/obaa-cyber-corps-website/

GitHub Pages is not enabled yet, so that URL is not live. To publish it: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, then branch **`main`** and folder **`/ (root)`**, and Save.

This is a static, multi-page prototype for client review. It's plain HTML, CSS and vanilla JavaScript with no build step and no dependencies. The only external request is Google Fonts (Manrope and Inter).

> **Prototype only.** None of the forms are connected, and nothing anyone types is sent or stored on a server. The application form's "Save and finish later" uses the browser's `sessionStorage`, which clears when the tab closes. Donate shows "Coming soon" and takes no payments.

## View it locally

Open `index.html` in a browser, or run a local server for the most faithful result:

```bash
cd prototype-site
python3 -m http.server 8000
# then open http://localhost:8000/
```

## Publish with GitHub Pages

1. Put the contents of this folder at the **root** of the repository (`index.html` at the top level). Keep `.nojekyll`.
2. On GitHub, go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Source: Deploy from a branch**, then **Branch: `main`** and folder **`/ (root)`**, and click **Save**.
4. After a minute the site is live at `https://<org>.github.io/<repo>/`.

All links are relative, so the site works under the `/<repo>/` sub-path. `404.html` is served for unknown URLs.

## What's inside

| Path | Contents |
|---|---|
| `*.html` | 22 pages: Home, About, Programme, Join the Corps, Outreach, Where We Work, Impact, Partner, Host a Session, Volunteer, Cyber Clinic, Free Safety Guides, Report a Scam, Donate, Contact, FAQ, Press Kit, Safeguarding, Privacy, Terms, Accessibility and 404 |
| `css/styles.css` | Design system: tokens, components, responsive layouts at 1440, 1024/834 and 390 widths, reduced-motion and print styles |
| `js/boot.js` | Adds the `.js` class early, so content shows when scripts are off |
| `js/main.js` | All interactions and animations (see `MOTION.md`) |
| `js/search-index.js` | Page list for the header search (Ctrl/⌘ K) |
| `assets/` | Optimised photos, illustrations, logos and favicon |
| `MOTION.md` | Each motion spec id mapped to its implementation, or the reason it was skipped |

## Placeholders still to fill

Anything we couldn't confirm from the live site shows as "Coming soon", "Date TBC", "Count in progress", "Photo needed" or "Content needed" instead of an invented value. Examples: the number of women trained, the curriculum, payment details, partner logos, and dates and photos for some outreaches.
