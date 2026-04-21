# Zuitu — Academic Portfolio

Personal academic portfolio for Zuitu, M.S. in Applied Economics at Northeastern University.

Built with Next.js 14 (App Router), TypeScript, and Tailwind CSS.

## Getting started

```bash
npm install
```

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploy

This project is configured for zero-configuration deployment on [Vercel](https://vercel.com). Connect the repository and deploy — no additional settings required.

## Project structure

```
app/
  components/
    Nav.tsx        # Fixed navigation bar
    Hero.tsx       # Full-screen hero section
    About.tsx      # Bio and technical skills
    Research.tsx   # Project cards (3-column grid)
    Interests.tsx  # Research interest cards
    Contact.tsx    # Email, GitHub, LinkedIn
    Footer.tsx     # Site footer
  globals.css      # Tailwind base + fade-up animations
  layout.tsx       # Root layout, font loading, metadata
  page.tsx         # Page assembly
next.config.mjs    # Next.js configuration
```
