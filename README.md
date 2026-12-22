# Mirza Akbar Ali Baig — Personal Portfolio

A modern, high-performance personal portfolio website for **Mirza Akbar Ali Baig**, Full Stack Web Developer. Built with React 18, Vite, Tailwind CSS, Framer Motion, Three.js, and Lenis smooth scrolling, featuring an obsidian dark theme, 60fps animations, and zero-backend Web3Forms contact integration.

---

## Tech Stack

- **Framework:** React 18 + Vite
- **Styling:** Tailwind CSS (obsidian surfaces, gradient borders, responsive glassmorphism)
- **Animations & Smooth Scroll:** Framer Motion 11 + Lenis
- **3D & Motion Graphics:** Three.js (desktop interactive wireframe & particle canvas) + GPU-accelerated SVG motion graphics
- **Icons:** Lucide React
- **Contact Form:** Web3Forms (`https://api.web3forms.com/submit`) + EmailJS fallback + Canvas Confetti
- **Typography:** Syne, Space Grotesk, Plus Jakarta Sans, and JetBrains Mono

---

## Key Features

- **Interactive Hero Section:** 3D Three.js wireframe & particle background (desktop), cursor-following spotlight glow, rotating typewriter roles, magnetic CTA buttons, and animated stat counters.
- **About & Experience Timeline:** Portrait frame, downloadable PDF resume, and an interactive accordion featuring a scroll-driven vertical progress line for work experience, education, certifications, skills (including AI Agents & AI Coding Tools), and industries.
- **Infinite Tech Stack Marquee:** Dual-row GPU CSS marquee moving in opposite directions with pause-on-hover.
- **Responsive Services Showcase:** Swipeable touch slider with pagination controls on mobile, and a 2/3-column interactive 3D tilt card grid on tablet and desktop.
- **Filterable Portfolio Showcase:** 11 client & custom projects with multi-category filtering (`All Projects`, `Consultation`, `E-Commerce`, `Custom`), optimized `.webp` thumbnails, hover build notes, and expand/collapse toggle.
- **Contact & Quick Reach:** Validated inquiry form powered by Web3Forms, direct email/phone links, and a floating WhatsApp action button.

---

## Project Structure

```text
mirza-portfolio/
├── public/
│   ├── projects/                 # Optimized .webp & .png project thumbnails
│   ├── avatar.webp               # Profile portrait
│   ├── favicon.svg               # Custom monogram favicon
│   └── Mirza-Full-Stack-Web-Development-Resume.pdf
├── src/
│   ├── components/               # Reusable UI & animation components
│   ├── data/                     # Editable content files (personal, projects, services, skills, experience, education, industries, techStack)
│   ├── hooks/                    # Custom hooks (useSmoothScroll, useReducedMotion)
│   ├── sections/                 # Page sections (Hero, About, TechStack, Services, Projects, Contact)
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## Getting Started

### 1. Clone the Repository
```bash
git clone https://github.com/Mirza-Akbar21/Mirza-Portfolio.git
cd Mirza-Portfolio
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Copy `.env.example` to `.env` and add your Web3Forms access key:
```env
VITE_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key
```

### 4. Run Development Server
```bash
npm run dev
```

### 5. Build for Production
```bash
npm run build
npm run preview
```

---

## Editing Content

All portfolio content is stored in `src/data/`:
- `src/data/personal.js` — Name, roles, bio, email, phone, WhatsApp, stats, and social links
- `src/data/projects.js` — Project titles, categories, thumbnails, tech tags, and links
- `src/data/services.js` — Service cards, deliverables, and tags
- `src/data/experience.js` — Work experience timeline
- `src/data/education.js` — Degree, certifications, and languages
- `src/data/skills.js` — Categorized skill badges
- `src/data/techStack.js` — Tech stack marquee items

---

## Deployment

### Vercel (Recommended)
1. Push this repository to GitHub.
2. Import the repository at [vercel.com](https://vercel.com/).
3. Set Framework Preset to **Vite** (`npm run build` / output directory `dist`).
4. Add `VITE_WEB3FORMS_ACCESS_KEY` under **Environment Variables**.
5. Click **Deploy**.

### Netlify
1. Run `npm run build` and deploy the `dist/` folder at [app.netlify.com](https://app.netlify.com/), or connect your GitHub repository directly.

---

## Contact

- **Email:** akbarbaig610@gmail.com
- **GitHub:** [Mirza-Akbar21](https://github.com/Mirza-Akbar21)
- **LinkedIn:** [Mirza Akbar Ali Baig](https://linkedin.com/in/mirza-akbar-ali-baig)
