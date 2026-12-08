# Munikumar Chittiboyina — Developer Portfolio

A single-page developer portfolio built with React 19, Vite, and Tailwind CSS 4.

Built during the placement training program at [TAP Academy](https://thetapacademy.com/) (full-stack development, AI and augmented reality training).

## Tech Stack

- **Frontend:** React 19, Vite, Tailwind CSS 4
- **Animations:** Framer Motion, AOS (Animate On Scroll)
- **Contact Form:** EmailJS (`@emailjs/browser`)

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
4. Run linter:
   ```bash
   npm run lint
   ```

## Customization

- All portfolio content lives in `src/data/portfolioData.js`.
- Place your resume PDF at `public/Kumar32.pdf`.
- For the contact form, add `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` in `.env.local`.
