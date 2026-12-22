import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { personalData } from '../data/personal';

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(false);

  const cleanNumber = personalData.whatsapp || "923158567918";
  const message = encodeURIComponent("Hi Mirza, I came across your portfolio and would like to discuss a project.");
  const whatsappUrl = `https://wa.me/${cleanNumber}?text=${message}`;

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 flex items-center gap-3">
      {/* Tooltip */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: 10, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 10, scale: 0.95 }}
            className="hidden sm:block px-3 py-1.5 rounded-lg glass-card text-xs font-mono text-text-heading border border-emerald-400/30 shadow-glow-sm pointer-events-none"
          >
            Chat directly on WhatsApp
          </motion.div>
        )}
      </AnimatePresence>

      {/* Authentic WhatsApp Button */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="relative group w-13 h-13 p-3.5 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-[0_6px_25px_rgba(37,211,102,0.45)] hover:shadow-[0_8px_32px_rgba(37,211,102,0.65)] flex items-center justify-center transition-all cursor-pointer"
      >
        {/* Pulsing Outer Ring */}
        <span className="absolute -inset-1 rounded-full bg-[#25D366]/30 animate-ping pointer-events-none" />
        {/* Official WhatsApp Glyph */}
        <svg
          viewBox="0 0 32 32"
          className="w-7 h-7 fill-current relative z-10"
          aria-hidden="true"
        >
          <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16.004c0 2.353.615 4.65 1.785 6.675L2.667 29.333l6.814-1.787a13.27 13.27 0 0 0 6.523 1.721h.005c7.362 0 13.337-5.973 13.337-13.337 0-3.562-1.387-6.912-3.905-9.431a13.247 13.247 0 0 0-9.437-3.832Zm0 24.375h-.004a11.06 11.06 0 0 1-5.636-1.541l-.404-.24-4.187 1.098 1.117-4.082-.263-.419a11.045 11.045 0 0 1-1.694-5.854c0-6.105 4.967-11.072 11.074-11.072 2.957 0 5.736 1.153 7.826 3.245a11.002 11.002 0 0 1 3.244 7.829c0 6.105-4.969 11.036-11.073 11.036Zm6.073-8.288c-.333-.167-1.97-.972-2.276-1.083-.305-.111-.527-.167-.75.166-.222.333-.86 1.083-1.055 1.305-.194.222-.389.25-.722.083-.333-.167-1.406-.518-2.679-1.653-.99-.883-1.659-1.974-1.853-2.307-.194-.333-.021-.513.146-.679.15-.149.333-.388.5-.583.166-.194.222-.333.333-.555.111-.222.055-.416-.028-.583-.083-.167-.75-1.805-1.027-2.471-.271-.65-.546-.562-.75-.572-.194-.01-.416-.012-.638-.012-.222 0-.583.083-.888.416-.305.333-1.166 1.139-1.166 2.777s1.194 3.221 1.36 3.443c.167.222 2.349 3.587 5.691 5.03.795.343 1.415.548 1.899.701.798.254 1.524.218 2.098.132.64-.096 1.97-.805 2.248-1.583.277-.777.277-1.443.194-1.582-.083-.139-.305-.222-.638-.389Z" />
        </svg>
      </motion.a>
    </div>
  );
}
