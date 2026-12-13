<div align="center">

# Under Construction Page

A lightweight, Material 3–inspired static **Under Construction** template built with vanilla HTML, CSS, and JavaScript — featuring automatic OS theme syncing, animated SVG illustrations, centralized configuration, and an optional Supabase feedback modal.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Zero Dependencies](https://img.shields.io/badge/Dependencies-0-34A853?style=for-the-badge)
[![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white)](#3-set-up-supabase-optional)
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=for-the-badge&logo=github&logoColor=white)](#4-deploy-to-github-pages)

<br />

<img src="./preview.jpg" alt="Under Construction Page Preview" width="760" />

</div>

---

## What Is This?

A zero-dependency static website template designed to serve as a clean placeholder while your main site is being built or maintained. No frameworks, no bundlers, and no build steps required — edit `config.js` and deploy anywhere static files are supported.

## Use Cases

- **Temporary landing page**: Keep your domain active with a polished placeholder while developing or migrating your main site.
- **Collect visitor feedback**: Optionally gather suggestions directly into a **Supabase** database with Row Level Security (insert-only) and no custom backend.
- **Clean link previews**: Ships with Open Graph and Twitter Card metadata so shared links render a proper preview card on messaging apps and social platforms.

## Features

- **Automatic Light & Dark Mode** — Syncs in real time with the user's device preference (`prefers-color-scheme`), including mobile browser chrome (`theme-color`) and all SVG artwork tokens.
- **Animated SVG Artwork** — Floating desktop & mobile wireframes with shimmer placeholders, marching dashed arrows, and randomized independent **503 Service Unavailable** status transitions.
- **Centralized Configuration (`config.js`)** — Manage all copy, animation timings, and feature toggles from three grouped sections (`page`, `animation`, `feedback`).
- **Lazy-Loaded Feedback Module (`feedback.js`)** — When `CONFIG.feedback.enabled` is `false`, the button and modal are removed from the DOM and `feedback.js` is never downloaded by the browser.
- **Interactive Submit Morph** — Pill button collapses into a paper-plane circle, launches left-to-right inside the modal, turns into a checkmark, and morphs upward into the final confirmation state.
- **Secure Supabase Integration** — Uses a publishable key (`sb_publishable_`) with strict insert-only RLS policies defined in `schema.sql`.
- **Responsive & Accessible** — Scales cleanly across mobile (including compact & landscape screens), tablet, and desktop, prevents orphaned trailing words on the subtext, respects `prefers-reduced-motion`, and disables accidental text selection on artwork and buttons.

## Project Structure

```text
.
├── index.html      # Page markup, animated SVG scene, Open Graph metadata & modal shell
├── styles.css      # Material 3 styling, Light/Dark themes, responsive rules & animations
├── config.js       # Centralized copy, animation settings, and feature toggles
├── app.js          # Theme sync, random 503 animation loop, and dynamic module loader
├── feedback.js     # Feedback modal logic, submit animation, and Supabase REST client
├── schema.sql      # Supabase table schema & insert-only RLS policies
├── preview.jpg     # Open Graph / Twitter Card preview image (16:9)
├── favicon.png     # Browser tab icon (replace this file to swap icons)
└── README.md       # Documentation
```

## Getting Started

### 1. Run Locally
Clone the repository and open `index.html` directly, or start a local static server:

```bash
git clone https://github.com/takashivin/UnderConstructionPage.git
cd UnderConstructionPage
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

### 2. Customize via `config.js`
Update page text, animation timing, or toggle the feedback feature in `config.js`:

```js
const CONFIG = {
  page: {
    title: 'My Website',
    headline: 'Site under construction.',
    subtext: 'We are currently building something new and would love your feedback.',
    footer: 'example.com · Build 2026.12'
  },
  animation: {
    enabled: true,
    statusCode: '503',
    statusLabel: 'Service Unavailable',
    minIntervalMs: 2300,
    maxIntervalMs: 5500,
    minShowMs: 1900,
    maxShowMs: 3100
  },
  feedback: {
    enabled: true,
    buttonText: 'Send Feedback',
    modalTitle: 'Send Feedback',
    nameLabel: 'Name',
    optionalLabel: '(optional)',
    namePlaceholder: 'Anonymous',
    messageLabel: 'Feedback',
    messagePlaceholder: 'Write your suggestion here...',
    submitButton: 'Send Feedback',
    successTitle: 'Feedback sent',
    successDescription: 'Thank you for your input.',
    emptyError: 'Please enter your feedback first.',
    submitError: 'Failed to send feedback. Please try again later.'
  }
};
```

> [!NOTE]
> - Set `CONFIG.feedback.enabled` to `false` to disable the feedback button and prevent `feedback.js` from loading.
> - Update the `<meta>` tags in `index.html` (`og:url`, `og:title`, `og:description`, `og:image`, and `twitter:*`) with your own domain and copy, since link-preview crawlers do not execute JavaScript.
> - Replace `favicon.png` and `preview.jpg` with your own assets anytime without changing HTML references.

### 3. Set Up Supabase (Optional)
If you want to collect visitor feedback:

1. Create a project in [Supabase](https://supabase.com).
2. Open **SQL Editor**, paste the contents of [`schema.sql`](./schema.sql), and click **Run** to create the table with insert-only RLS policies.
3. Update the endpoint URL and **publishable key** inside `feedback.js` to point to your own Supabase project.

> [!IMPORTANT]
> Always use a **publishable key (`sb_publishable_...`)** in client-side code. Never expose a **secret key (`sb_secret_...`)** in frontend JavaScript.

### 4. Deploy to GitHub Pages
1. Push your files to a GitHub repository (public repository for GitHub Free accounts).
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions** (or **Deploy from a branch** → `main` / `/ (root)`).
4. *(Optional)* Add your custom domain under **Custom domain**, point your DNS records (`DNS only` on Cloudflare while issuing SSL), and enable **Enforce HTTPS** once the certificate is active.
