# Serega Madness — Official Website Template

A responsive retro pixel-horror landing page for **Serega Madness** by **MARK-11AB Entertainment**.

This project is designed as an original, editable website inspired by the black / deep-blue / cyan retro game-site vibe. It does **not** include any DELTARUNE assets.

---

## 1. How to run

### Fastest way
Open `index.html` in a browser.

### Better local preview
Use a small local server so videos and future scripts work correctly:

```bash
cd serega-madness-site
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

You can also use the **Live Server** extension in VS Code.

---

## 2. File structure

```text
serega-madness-site/
├── index.html              # Page structure and English website text
├── styles.css              # All design, palette, responsive layout, glow effects
├── app.js                  # Animations, mobile menu, countdown, modal, secrets
├── assets/
│   ├── images/             # Replace SVG placeholders with your real art
│   ├── videos/             # Put trailer.mp4 here later
│   └── audio/              # Optional future music/sound effects
└── README.md               # This guide
```

---

## 3. Where to replace media

All placeholders are inside `assets/images/`.

| Placeholder file | Replace with |
|---|---|
| `logo-serega-madness.svg` | Your official Serega Madness logo |
| `hero-castle-placeholder.svg` | Big top hero art: Pixel World, castle, Serega, characters, blue magic shape |
| `serega-sprite-placeholder.svg` | Serega hamster sprite, GIF, or animated image |
| `trailer-poster-placeholder.svg` | Trailer thumbnail / key art |
| `chapter-badge-placeholder.svg` | Chapter 1 artwork |
| `screenshot-1.svg` to `screenshot-6.svg` | Real screenshots from the game |
| `news-1.svg` to `news-3.svg` | News/devlog thumbnail art |

If you use PNG/WebP/JPG files, change the `src="..."` paths in `index.html`.

Example:

```html
<img class="game-logo" src="assets/images/my-real-logo.png" alt="Serega Madness" />
```

---

## 4. Where to replace the trailer

Put your trailer video here:

```text
assets/videos/trailer.mp4
```

Then open `index.html` and replace the modal text with a video tag, for example:

```html
<video controls autoplay width="100%" poster="assets/images/trailer-poster-placeholder.svg">
  <source src="assets/videos/trailer.mp4" type="video/mp4" />
</video>
```

---

## 5. How to change release date / countdown

Open `app.js` and find:

```js
releaseDate: null,
```

While the release date is unknown, keep it as `null`.

When you announce a date, change it like this:

```js
releaseDate: "2026-06-21T18:00:00+03:00",
```

---

## 6. How to change colors

Open `styles.css` and edit the variables at the top:

```css
:root {
  --black: #000000;
  --navy: #00002a;
  --cyan: #42eeff;
  --blue: #006bff;
  --red: #ff3158;
  --yellow: #f8e94c;
}
```

The current palette is black, deep navy, bright cyan, electric blue, red accent, and yellow news text.

---

## 7. Libraries used

The site uses CDN links, so there is no install step.

| Library | Purpose | Where |
|---|---|---|
| Google Fonts | Pixel-style fonts | `index.html` `<head>` |
| Font Awesome | Steam / YouTube / Telegram icons | `index.html` `<head>` |
| GSAP | Smooth intro animation | `index.html` before `app.js` |

If you want the site to work completely offline, download or self-host your own fonts/icons/scripts later. Do not redistribute font files unless their license allows it.

---

## 8. Cool parts already included

- Responsive layout for phones, tablets, desktop, and different orientations
- Mobile menu
- Text-only white glow hover effect
- Pixel star background
- Smooth reveal animations
- Trailer modal placeholder
- Screenshot lightbox
- Countdown placeholder
- Secret buttons and a Konami-code Easter egg
- Reduced-motion support for accessibility

---

## 9. Deployment ideas

You can upload this folder to:

- GitHub Pages
- Netlify
- Vercel
- Itch.io project page as HTML
- Your own hosting

For GitHub Pages, upload the folder contents and set the repository Pages source to the main branch.

---

## 10. Credits text already included

The footer already says:

> All characters and elements of Serega Madness are property of MARK-11AB Entertainment.  
> © MARK-11AB Entertainment

You can expand this later with press contact, privacy policy, or legal links.
