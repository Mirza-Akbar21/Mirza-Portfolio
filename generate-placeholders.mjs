import fs from 'fs';
import path from 'path';

const outDir = path.resolve('public/projects');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const projects = [
  { file: 'hakimi-law.webp', title: 'Hakimi Law Associates', tag: 'Legal & Tax Consultation', color1: '#1e1b4b', color2: '#581c87', accent: '#a78bfa' },
  { file: 'saifee-chemicals.webp', title: 'Saifee Chemicals', tag: 'B2B Chemical Showcase', color1: '#082f49', color2: '#1e3a8a', accent: '#38bdf8' },
  { file: 'tenx-fashion.webp', title: 'TenXFashion', tag: 'Modern Fashion Store', color1: '#2e1065', color2: '#3b0764', accent: '#c084fc' },
  { file: 'she-is-beauty.webp', title: 'She Is Beauty', tag: 'Beauty & Cosmetics', color1: '#500724', color2: '#4c0519', accent: '#f472b6' },
  { file: 'force-fragrance.webp', title: 'FORCE Fragrance', tag: 'Luxury Fragrance Brand', color1: '#0f172a', color2: '#1e1b4b', accent: '#818cf8' },
  { file: 'nexaflow.webp', title: 'NexaFlow Analytics', tag: 'SaaS Metrics & Insights', color1: '#111827', color2: '#3b0764', accent: '#a855f7' },
  { file: 'vertex-crm.webp', title: 'Vertex Client Portal', tag: 'Enterprise CRM & Workflows', color1: '#18181b', color2: '#4c1d95', accent: '#c4b5fd' },
  { file: 'omni-sync.webp', title: 'OmniSync Engine', tag: 'Multi-Store Inventory', color1: '#022c22', color2: '#14532d', accent: '#34d399' },
];

projects.forEach(p => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${p.color1}" />
        <stop offset="100%" stop-color="${p.color2}" />
      </linearGradient>
      <linearGradient id="glow" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="${p.accent}" stop-opacity="0.8" />
        <stop offset="100%" stop-color="#7c3aed" stop-opacity="0.3" />
      </linearGradient>
      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.04)" stroke-width="1"/>
      </pattern>
    </defs>
    <rect width="800" height="500" fill="url(#bg)" />
    <rect width="800" height="500" fill="url(#grid)" />
    
    <!-- Decorative Browser mockup header -->
    <rect x="40" y="40" width="720" height="420" rx="16" fill="rgba(10, 10, 15, 0.75)" stroke="rgba(167, 139, 250, 0.2)" stroke-width="1.5" />
    <rect x="40" y="40" width="720" height="42" rx="16" fill="rgba(20, 20, 32, 0.9)" />
    <circle cx="65" cy="61" r="5" fill="#ef4444" opacity="0.8" />
    <circle cx="82" cy="61" r="5" fill="#f59e0b" opacity="0.8" />
    <circle cx="99" cy="61" r="5" fill="#10b981" opacity="0.8" />
    <rect x="130" y="52" width="300" height="18" rx="6" fill="rgba(255,255,255,0.06)" />

    <!-- Content -->
    <circle cx="400" cy="220" r="120" fill="${p.accent}" opacity="0.08" filter="blur(40px)" />
    <text x="400" y="240" font-family="'Space Grotesk', system-ui, sans-serif" font-size="34" font-weight="700" fill="#ffffff" text-anchor="middle" letter-spacing="-0.5">${p.title}</text>
    <rect x="250" y="270" width="300" height="28" rx="14" fill="rgba(167, 139, 250, 0.15)" stroke="${p.accent}" stroke-width="1" />
    <text x="400" y="289" font-family="'JetBrains Mono', monospace" font-size="13" font-weight="500" fill="${p.accent}" text-anchor="middle">${p.tag}</text>

    <!-- Bottom decorative accents -->
    <line x1="80" y1="360" x2="350" y2="360" stroke="rgba(255,255,255,0.1)" stroke-width="6" stroke-linecap="round"/>
    <line x1="80" y1="385" x2="260" y2="385" stroke="rgba(255,255,255,0.06)" stroke-width="6" stroke-linecap="round"/>
    <line x1="80" y1="410" x2="420" y2="410" stroke="rgba(255,255,255,0.04)" stroke-width="6" stroke-linecap="round"/>
  </svg>`;

  fs.writeFileSync(path.join(outDir, p.file), svg, 'utf-8');
});

// Also create avatar.webp placeholder
const avatarSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="500" height="500">
  <defs>
    <radialGradient id="avatarGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#7c3aed" stop-opacity="0.6"/>
      <stop offset="100%" stop-color="#050505" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#a78bfa" />
      <stop offset="100%" stop-color="#6d28d9" />
    </linearGradient>
  </defs>
  <rect width="500" height="500" fill="#0c0c14" />
  <circle cx="250" cy="250" r="230" fill="url(#avatarGlow)" />
  <circle cx="250" cy="180" r="85" fill="#1f1f35" stroke="#a78bfa" stroke-width="3" />
  <circle cx="250" cy="180" r="70" fill="url(#bodyGrad)" opacity="0.3" />
  <path d="M 120 440 C 120 330, 180 300, 250 300 C 320 300, 380 330, 380 440 Z" fill="#1f1f35" stroke="#a78bfa" stroke-width="3" />
  <path d="M 140 440 C 140 350, 190 320, 250 320 C 310 320, 360 350, 360 440 Z" fill="url(#bodyGrad)" opacity="0.25" />
  <text x="250" y="195" font-family="'Space Grotesk', system-ui" font-size="44" font-weight="700" fill="#f4f4f5" text-anchor="middle">M.A</text>
  <text x="250" y="475" font-family="'JetBrains Mono', monospace" font-size="15" fill="#a78bfa" text-anchor="middle">Full Stack Engineer</text>
</svg>`;

fs.writeFileSync(path.resolve('public/avatar.webp'), avatarSvg, 'utf-8');

// Dummy resume placeholder
fs.writeFileSync(path.resolve('public/resume.pdf'), '%PDF-1.4 Placeholder Resume for Mirza Akbar Ali Baig', 'utf-8');

console.log('Generated all placeholder graphics successfully.');
