import React from 'react';

/**
 * Camada atmosférica discreta em tons de preto profundo (#101011),
 * carmesim envelhecido (#842B25) e névoa lenta sem comprometer o desempenho.
 */
export const AtmosphericBackdrop: React.FC = () => {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="absolute -top-44 left-1/2 h-[480px] w-[860px] -translate-x-1/2 rounded-full opacity-20 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(132,43,37,0.34) 0%, rgba(132,43,37,0.08) 45%, transparent 75%)',
        }}
      />

      <div
        className="animate-smoke-drift absolute inset-x-0 top-1/3 h-[420px] opacity-15 blur-[95px]"
        style={{
          background:
            'radial-gradient(ellipse at 32% 50%, rgba(120,96,80,0.22), transparent 60%), radial-gradient(ellipse at 70% 42%, rgba(132,43,37,0.18), transparent 55%)',
        }}
      />
    </div>
  );
};
