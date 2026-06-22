# VISIARCH — Brand Site

A single-page introduction to VISIARCH. Dark, quiet, built around the owl mark.

## What's inside
- `index.html` — all page content
- `style.css` — all styling
- `script.js` — scroll-reveal for the philosophy lines (tiny, no dependencies)
- `assets/` — the owl mark + favicons

## Publish it on GitHub Pages (free, your own `username.github.io/visiarch` URL)

1. Create a new repository on GitHub — call it `visiarch` (or anything you like).
2. Upload all the files in this folder to that repository, keeping the `assets/` folder structure intact.
3. In the repo, go to **Settings → Pages**.
4. Under "Build and deployment," set **Source** to "Deploy from a branch," branch `main`, folder `/ (root)`. Save.
5. GitHub gives you a live link within a minute or two — usually `https://yourusername.github.io/visiarch/`.

### If you want it at the root of your GitHub username (e.g. `yourusername.github.io`)
Name the repository exactly `yourusername.github.io` instead, and it publishes at that root URL automatically.

### Using a custom domain (e.g. visiarch.com)
In the same Pages settings, there's a "Custom domain" field — enter your domain there, then add a CNAME record at your domain registrar pointing to `yourusername.github.io`. GitHub's docs walk through this if needed.

## Updating content later
- New work to add → duplicate a `.work` block in `index.html` under `<!-- WORKS -->` and fill it in.
- When *Self Talk* is ready to reveal → change its status tag from "In Production" to "Live," add the link, and swap the `<div class="work withheld">` to an `<a class="work">` like *The Verdict*'s.
- Tagline, philosophy lines, about copy — all plain text in `index.html`, safe to edit directly.

No build step, no dependencies to install. Edit the files, refresh the page.
