import React from 'react';
import {
  Code2, Zap, FileCode, Code, Palette, Globe, Layers,
  Server, Terminal, Cpu, Database, HardDrive, Webhook,
  Layout, ShoppingBag, Sparkles, GitBranch, Figma
} from 'lucide-react';

const iconMap = {
  Code2, Zap, FileCode, Code, Palette, Globe, Layers,
  Server, Terminal, Cpu, Database, HardDrive, Webhook,
  Layout, ShoppingBag, Sparkles, GitBranch, Figma
};

export default function Marquee({ items = [] }) {
  // Divide items into two rows
  const half = Math.ceil(items.length / 2);
  const row1 = items.slice(0, half);
  const row2 = items.slice(half);

  // Duplicate items for seamless continuous loop
  const duplicatedRow1 = [...row1, ...row1, ...row1];
  const duplicatedRow2 = [...row2, ...row2, ...row2];

  const renderCard = (tech, index) => {
    const IconComponent = iconMap[tech.icon] || Code;

    return (
      <div
        key={`${tech.name}-${index}`}
        className="flex-shrink-0 group relative flex items-center gap-3 px-4 sm:px-6 py-3 sm:py-3.5 rounded-2xl glass-card gradient-border transition-transform duration-200 md:hover:scale-105 md:hover:-translate-y-1 hover:z-30 md:hover:shadow-[0_12px_28px_rgba(124,58,237,0.3)] cursor-default select-none mx-2 sm:mx-3 my-1.5"
      >
        {/* Icon */}
        <div
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shadow-inner"
          style={{ backgroundColor: `${tech.color}18`, color: tech.color }}
        >
          <IconComponent className="w-5 h-5" />
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <span className="font-heading font-semibold text-text-heading text-sm sm:text-base group-hover:text-accent-light transition-colors">
            {tech.name}
          </span>
          <span className="font-mono text-[10px] text-text-muted">
            {tech.category}
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="relative w-full overflow-hidden py-6 sm:py-8 mask-gradient-x flex flex-col gap-4">
      {/* Row 1 - Pure GPU CSS animation */}
      <div className="marquee-row flex w-full overflow-hidden py-2">
        <div className="flex whitespace-nowrap items-center animate-marquee-left will-change-transform">
          {duplicatedRow1.map((item, idx) => renderCard(item, idx))}
        </div>
      </div>

      {/* Row 2 - Pure GPU CSS animation */}
      <div className="marquee-row flex w-full overflow-hidden py-2">
        <div className="flex whitespace-nowrap items-center animate-marquee-right will-change-transform">
          {duplicatedRow2.map((item, idx) => renderCard(item, idx))}
        </div>
      </div>
    </div>
  );
}
