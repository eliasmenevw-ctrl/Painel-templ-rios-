import React from 'react';

/**
 * Rodapé discreto e centralizado do PORTAL TEMPLÁRIOS.
 */
export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 border-t border-[#E9E1D3]/10 bg-[#101011]">
      <div className="mx-auto max-w-5xl px-4 py-6 text-center sm:px-6 sm:py-8">
        <p className="text-xs font-medium tracking-[0.22em] text-[#E9E1D3]/65 uppercase">
          © 2023 Templários — HONRE-SE.
        </p>
        <p className="mt-1.5 text-[11px] text-[#E9E1D3]/45">
          Comunidade independente de DayZ.
        </p>
      </div>
    </footer>
  );
};
