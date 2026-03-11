# BlogForge — Complete Blogger Template

A fully responsive, modern blogger template built with **HTML5**, **CSS3**, and **Vanilla JavaScript**. No frameworks or build tools required — just open in a browser.

## Features

- 🏠 Home page with hero, featured posts, latest posts grid, sidebar
- 📄 Single post page with full article, author bio, comments, related posts
- 🗂️ Category / archive listing page
- 👤 About page
- 📬 Contact page
- 🔍 Search overlay
- 🌙 Dark / Light mode toggle (persisted in localStorage)
- 📱 Fully responsive (mobile-first)
- 🏷️ Tags, categories, reading time estimate
- 💬 Comment form UI
- 🔗 Social share buttons
- 🍞 Breadcrumb navigation
- ♿ Accessible markup (ARIA labels, semantic HTML)

## File Structure

```
├── index.html          # Home page
├── post.html           # Single post page
├── category.html       # Category / archive page
├── about.html          # About page
├── contact.html        # Contact page
├── css/
│   ├── style.css       # Main stylesheet
│   └── dark-mode.css   # Dark mode overrides
├── js/
│   ├── main.js         # Core interactions (nav, search, dark mode)
│   ├── comments.js     # Comment form handling
│   └── share.js        # Social share helpers
└── assets/
    └── images/         # Placeholder image references
```

## Quick Start

1. Clone or download this repo.
2. Open `index.html` in your browser — no server needed.
3. Customise colours in `css/style.css` (CSS custom properties at the top of the file).
4. Replace placeholder content with your own posts and images.

## Customisation

All design tokens live in `:root` inside `css/style.css`:

```css
--color-primary   : #4f46e5;   /* brand accent */
--color-secondary : #06b6d4;   /* secondary accent */
--font-sans       : 'Inter', sans-serif;
--font-serif      : 'Merriweather', serif;
```

## License

MIT — free for personal and commercial use.
