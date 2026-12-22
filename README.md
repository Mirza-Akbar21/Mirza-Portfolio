# Mirza Akbar Ali Baig — Personal Portfolio Website

A production-ready, graphics-rich, highly animated personal portfolio website for **Mirza Akbar Ali Baig**, Full Stack Web Developer. Crafted with a dark "black + light purple" aesthetic, fluid 3D wireframe visuals, smooth Lenis scrolling, Framer Motion transitions, GSAP effects, and zero-backend EmailJS form integration.

---

## 🚀 Live Tech Stack

- **Framework**: React 18 + Vite (JavaScript / ES Modules)
- **Styling**: Tailwind CSS with custom glassmorphism utilities & glowing effects
- **Component Animations**: Framer Motion 11 (accordion, filter tabs, layout animations, stagger)
- **Scroll Physics & Advanced Effects**: Lenis + GSAP ScrollTrigger
- **Interactive 3D / Background Visuals**: Three.js (interactive floating wireframe 3D geometric shapes & particle cloud responding to mouse coordinates)
- **Iconography**: Lucide React
- **Forms & Notifications**: EmailJS (`@emailjs/browser`) + Canvas Confetti
- **Typography**: Google Fonts (*Space Grotesk*, *Sora*, *Inter*, *JetBrains Mono*)

---

## 🎨 Design Direction & Theme

- **Background**: Near-black (`#050505` to `#0A0A0F`) with subtle radial noise grain
- **Primary Accent**: Light Purple (`#A78BFA`)
- **Secondary Accent**: Lavender (`#C4B5FD`)
- **Deep Glow**: Violet (`#7C3AED`)
- **Headings**: Off-white (`#F4F4F5`)
- **Body Text**: Muted slate/gray (`#A1A1AA`)
- **Interactive Cursor**: Desktop dual-ring magnetic cursor disabled on touch devices
- **Top Bar**: Real-time purple gradient scroll progress indicator
- **Preloader**: Monogram logo reveal with percentage counter and smooth fade out

---

## 📁 Project Architecture

```
mirza-portfolio/
├── public/
│   ├── favicon.svg             # Custom glowing monogram favicon
│   ├── avatar.webp             # Profile portrait placeholder
│   ├── resume.pdf              # CV / Resume file placeholder
│   └── projects/               # High-fidelity project screenshots & previews
│       ├── hakimi-law.webp
│       ├── saifee-chemicals.webp
│       ├── tenx-fashion.webp
│       ├── she-is-beauty.webp
│       ├── force-fragrance.webp
│       ├── nexaflow.webp
│       ├── vertex-crm.webp
│       └── omni-sync.webp
├── src/
│   ├── assets/                 # Static styles & brand graphics
│   ├── components/             # Reusable UI widgets
│   │   ├── CustomCursor.jsx    # Dual-ring cursor with hover scale
│   │   ├── FloatingWhatsApp.jsx# Bottom-right direct chat trigger
│   │   ├── Footer.jsx          # Site footer with back-to-top button
│   │   ├── HeroBackground.jsx  # Three.js 3D wireframe & particle canvas
│   │   ├── MagneticButton.jsx  # Magnetic physics CTA button
│   │   ├── Marquee.jsx         # Infinite auto-scrolling tech banner
│   │   ├── Navbar.jsx          # Glass sticky navigation + mobile overlay
│   │   ├── Preloader.jsx       # Initial load sequence
│   │   ├── ScrollProgressBar.jsx # Top purple gradient progress
│   │   ├── StatCounter.jsx     # Animated numeric count-up
│   │   ├── TiltCard.jsx        # 3D parallax tilt + radial cursor glow
│   │   └── Typewriter.jsx      # Rotating typewriter loop
│   ├── data/                   # Centralized editable content files
│   │   ├── education.js        # Degrees & academic history
│   │   ├── experience.js       # Career positions & milestones
│   │   ├── industries.js       # Industry domains served
│   │   ├── personal.js         # Name, contact info, bio, stats, socials
│   │   ├── projects.js         # Live websites, categories, tags, links
│   │   ├── services.js         # 9 service cards & deliverables
│   │   └── techStack.js        # Technologies for the infinite marquee
│   ├── hooks/
│   │   ├── useReducedMotion.js # Accessibility hook
│   │   └── useSmoothScroll.js  # Lenis + GSAP integration
│   ├── sections/
│   │   ├── HeroSection.jsx     # Hero with 3D canvas, CTA, stats
│   │   ├── AboutSection.jsx    # Photo frame + 5-item animated accordion
│   │   ├── TechStackSection.jsx# Infinite marquee banner
│   │   ├── ServicesSection.jsx # 9 services with 3D parallax tilt
│   │   ├── ProjectsSection.jsx # Categorized tabs with animated shuffle
│   │   └── ContactSection.jsx  # Form with validation + EmailJS
│   ├── App.jsx                 # Main layout wrapper
│   ├── index.css               # Tailwind CSS & custom utilities
│   └── main.jsx                # Application root
├── .env.example
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## 🛠️ Getting Started

### 1. Prerequisites
- Node.js (v18.0.0 or higher recommended)
- npm or yarn or pnpm

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:3000` (or the port indicated in terminal).

### 4. Build for Production
```bash
npm run build
```
Creates an optimized, minified production build in the `dist/` directory with vendor code-splitting.

### 5. Preview Production Build
```bash
npm run preview
```

---

## ✏️ How to Edit Content & Data

All textual and data content is intentionally decoupled from component markup and located in `src/data/`:

| File | What to edit |
| --- | --- |
| `src/data/personal.js` | Your name, roles, headline, short bio, email, phone number, WhatsApp number, and social links |
| `src/data/projects.js` | Add, remove, or edit client projects, screenshots, categories, tech tags, and live URLs |
| `src/data/services.js` | Edit service titles, descriptions, and feature bullet points |
| `src/data/experience.js`| Add or modify work history, company names, dates, and bullet points |
| `src/data/education.js` | Add or update degrees, certifications, or colleges |
| `src/data/techStack.js` | Add new programming languages, frameworks, or libraries to the marquee |

---

## 🖼️ How to Replace Images & Resume

1. **Profile Picture**:
   - Replace `public/avatar.webp` with your own portrait image (square or 4:5 aspect ratio works best).
2. **Project Screenshots**:
   - Place your screenshots in `public/projects/` (recommended 16:10 or 16:9 ratio, ~800x500px).
   - Update the image path in `src/data/projects.js`.
3. **Resume / CV**:
   - Replace `public/resume.pdf` with your actual PDF resume. The "Download CV" button automatically links here.

---

## 📧 How to Configure EmailJS (Contact Form)

The contact form works out of the box in **demo mode** (simulates submission and triggers celebratory confetti). To connect your real email inbox:

1. Create a free account at [EmailJS](https://www.emailjs.com/).
2. Create an **Email Service** (e.g. Gmail, Outlook).
3. Create an **Email Template** with these template variables:
   - `{{from_name}}`
   - `{{from_email}}`
   - `{{phone_number}}`
   - `{{website_type}}`
   - `{{message}}`
4. Copy your **Service ID**, **Template ID**, and **Public Key**.
5. Create a `.env` file in the root directory (based on `.env.example`):
   ```env
   VITE_EMAILJS_SERVICE_ID=your_service_id_here
   VITE_EMAILJS_TEMPLATE_ID=your_template_id_here
   VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
   ```
6. Restart your dev server (`npm run dev`). Submissions will now be delivered straight to your email!

---

## 🌐 Deployment

### Vercel
1. Push your repository to GitHub.
2. Go to [vercel.com](https://vercel.com/) and import the repository.
3. Framework preset: **Vite**.
4. Root Directory: `./` (or directory path if monorepo).
5. Add your `.env` variables under Project Settings -> Environment Variables.
6. Click **Deploy**.

### Netlify
1. Connect repository in [netlify.com](https://netlify.com/).
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Add environment variables under Site Configuration.
5. Deploy site.

---

## 📄 License
MIT License. Created for Mirza Akbar Ali Baig.
#   M i r z a - P o r t f o l i o  
 