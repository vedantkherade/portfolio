<div align="center">

# Vedant's Portfolio

**Full Stack Developer Portfolio** built with React 19, Vite 6, Tailwind CSS v4, and Framer Motion.

[![Live Site](https://img.shields.io/badge/Live-vedantkherade.vercel.app-5B3DF5?style=for-the-badge&logo=vercel&logoColor=white)](https://vedantkherade.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-vedantkherade-0B0F1F?style=for-the-badge&logo=github&logoColor=white)](https://github.com/vedantkherade)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-vedantkherade-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/vedantkherade/)

![Portfolio Preview](./public/og-image.png)

</div>

---

## ✨ Features

- **Dark-First Theme with Ink-Ripple Toggle** — Opens in dark mode (`#090C18`) by default with a smooth circular `startViewTransition` light/dark switch persisted in `localStorage`.
- **Warp-Speed Splash Screen** — Custom canvas intro (`PageLoader`) with skip support (`click` / any key) and terminal replay (`replay`).
- **Interactive Hero & Scroll Parallax** — Mouse-reactive particle constellation canvas, staggered heading reveal, scroll-reactive marquee mirroring all 26 skills, and giant parallax ghost section words.
- **3D Tilt Portrait Card** — Subtle mouse-following 3D perspective card in the About section.
- **Interactive Project Showcase** — Auto-sliding circular carousel with category filters (`All`, `Full Stack`, `Mobile`, `Frontend`), playable mini-UI live previews, full-resolution screenshot lightbox, and a structured Case Study modal (*Problem → Architecture → What Broke / How Fixed*).
- **Code-Window Skills Section** — Line-by-line typed `vedant.config.js` card plus categorized skill cards with shimmer pills across Frontend, Backend, Database, and Tools & Platforms.
- **Experience, Workflow, GitHub & Education** — Animated vertical experience timeline, connected 4-step development workflow, live GitHub profile/contribution view, and education section.
- **Printable 1-Page Resume Modal** — Built-in A4 print-optimized resume view (prints cleanly as a single light sheet even from dark mode).
- **Hidden Developer Terminal (`Ctrl+K`)** — Interactive shell with commands like `help`, `projects`, `skills`, `experience`, `resume`, `theme`, `replay`, `matrix`, `confetti`, and `sudo hire vedant`.
- **Micro-Interactions & Motion** — Magnetic liquid-fill buttons, click shockwave ripples, floating zero-gravity animations, desktop custom cursor, opt-in Web Audio SFX (muted by default), toast notifications, live IST clock, and full `prefers-reduced-motion` support.
- **Contact Form** — Client-side validation with configurable direct submission via Web3Forms, Formspree, EmailJS, or FormSubmit (no `mailto:` redirect).
- **SEO Ready** — Open Graph, Twitter Card, canonical URL, JSON-LD `@graph` (`Person` + `WebSite`), `robots.txt`, `sitemap.xml`, `site.webmanifest`, and `<noscript>` fallback.

---

## 🛠 Tech Stack

| Layer | Technologies |
| --- | --- |
| **Framework & Build** | React 19, Vite 6 |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`), Syne & Manrope fonts |
| **Animation** | Framer Motion 12, custom CSS keyframes & View Transitions API |
| **Icons** | Lucide React, React Icons |
| **Contact Providers** | Web3Forms 
| **Deployment** | Vercel |

---

## ⚙️ Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/vedantkherade/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Copy `.env.example` to `.env` and fill in your preferred contact form provider:
   ```bash
   cp .env.example .env
   ```

4. **Start the dev server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   npm run preview
   ```

---

## 🌐 Deployment (Vercel)

1. Import the repository into Vercel (Vite framework preset is detected automatically).
2. Add your environment variables (e.g. `VITE_WEB3FORMS_ACCESS_KEY`, `VITE_CONTACT_EMAIL`) in **Project Settings → Environment Variables**.
3. Deploy — `robots.txt`, `sitemap.xml`, `site.webmanifest`, `favicon.svg`, and `og-image.png` are served directly from `public/`.

---

## 📬 Connect

<p>
  <a href="https://vedantkherade.vercel.app" title="Portfolio — vedantkherade.vercel.app"><img src="./.github/assets/icons/portfolio.svg" alt="Portfolio" height="40" /></a>&nbsp;
  <a href="https://github.com/vedantkherade" title="GitHub — @vedantkherade"><img src="./.github/assets/icons/github.svg" alt="GitHub" height="40" /></a>&nbsp;
  <a href="https://www.linkedin.com/in/vedantkherade/" title="LinkedIn — in/vedantkherade"><img src="./.github/assets/icons/linkedin.svg" alt="LinkedIn" height="40" /></a>&nbsp;
  <a href="https://www.instagram.com/vedantkherade_/" title="Instagram — @vedantkherade_"><img src="./.github/assets/icons/instagram.svg" alt="Instagram" height="40" /></a>&nbsp;
  <a href="mailto:vedantkherade76@gmail.com" title="Email — vedantkherade76@gmail.com"><img src="./.github/assets/icons/email.svg" alt="Email" height="40" /></a>
</p>

---

<div align="center">
  <sub>Like the animations or found something cool? Drop a <a href="https://github.com/vedantkherade/portfolio"><b>⭐ Star</b></a> or open an <a href="https://github.com/vedantkherade/portfolio/issues"><b>Issue</b></a>!</sub>
</div>
