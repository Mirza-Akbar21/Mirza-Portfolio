import fs from 'fs';
import path from 'path';

const outDir = 'C:/Users/HP/.gemini/antigravity/scratch/mirza-portfolio/public/projects';

const additions = [
  { file: 'ramjack.webp', title: 'Ram Jack Foundation Repair', tag: 'Enterprise US Platform (70+ Locations)', color1: '#1c1917', color2: '#78350f', accent: '#f59e0b' },
  { file: 'bentham.webp', title: 'Bentham Admissions', tag: 'US Ivy League Consulting (17+ Cities)', color1: '#0f172a', color2: '#1e3a8a', accent: '#60a5fa' },
  { file: 'mindys-munchies.webp', title: "Mindy's Munchies (ABC News)", tag: 'Gourmet Artisan E-Commerce', color1: '#3b0764', color2: '#4a044e', accent: '#f472b6' }
];

additions.forEach(p => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${p.color1}" />
        <stop offset="100%" stop-color="${p.color2}" />
      </linearGradient>
      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.04)" stroke-width="1"/>
      </pattern>
    </defs>
    <rect width="800" height="500" fill="url(#bg)" />
    <rect width="800" height="500" fill="url(#grid)" />
    <rect x="40" y="40" width="720" height="420" rx="16" fill="rgba(10, 10, 15, 0.75)" stroke="rgba(167, 139, 250, 0.2)" stroke-width="1.5" />
    <rect x="40" y="40" width="720" height="42" rx="16" fill="rgba(20, 20, 32, 0.9)" />
    <circle cx="65" cy="61" r="5" fill="#ef4444" opacity="0.8" />
    <circle cx="82" cy="61" r="5" fill="#f59e0b" opacity="0.8" />
    <circle cx="99" cy="61" r="5" fill="#10b981" opacity="0.8" />
    <circle cx="400" cy="220" r="120" fill="${p.accent}" opacity="0.08" filter="blur(40px)" />
    <text x="400" y="240" font-family="'Space Grotesk', system-ui, sans-serif" font-size="30" font-weight="700" fill="#ffffff" text-anchor="middle">${p.title}</text>
    <rect x="180" y="270" width="440" height="28" rx="14" fill="rgba(167, 139, 250, 0.15)" stroke="${p.accent}" stroke-width="1" />
    <text x="400" y="289" font-family="'JetBrains Mono', monospace" font-size="12" font-weight="500" fill="${p.accent}" text-anchor="middle">${p.tag}</text>
  </svg>`;
  fs.writeFileSync(path.join(outDir, p.file), svg, 'utf-8');
});

console.log('Resume project previews generated successfully.');
