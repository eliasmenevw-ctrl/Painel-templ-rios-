import React, { useId } from 'react';

interface TemplariosCrestProps {
  className?: string;
  size?: number;
}

/**
 * Escudo medieval templário com cruz cristã de extremidades retas.
 * Cores compatíveis com o portal: vermelho (#842B25), bege (#E9E1D3),
 * preto (#101011) e detalhes metálicos envelhecidos.
 */
export const TemplariosHeroShield: React.FC<{
  className?: string;
  width?: number;
  height?: number;
}> = ({ className = '', width, height }) => {
  const uid = useId().replace(/:/g, '');
  const rimId = `shieldRimMetal-${uid}`;
  const fieldId = `shieldFieldBeige-${uid}`;
  const crossId = `templarCrossRed-${uid}`;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 64 74"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={rimId} x1="10" y1="6" x2="54" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#B8A990" />
          <stop offset="48%" stopColor="#7C6F5D" />
          <stop offset="100%" stopColor="#463E34" />
        </linearGradient>
        <radialGradient id={fieldId} cx="50%" cy="38%" r="65%">
          <stop offset="0%" stopColor="#E9E1D3" />
          <stop offset="70%" stopColor="#D3C5AF" />
          <stop offset="100%" stopColor="#B3A289" />
        </radialGradient>
        <linearGradient id={crossId} x1="32" y1="16" x2="32" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#94322B" />
          <stop offset="55%" stopColor="#842B25" />
          <stop offset="100%" stopColor="#661E19" />
        </linearGradient>
      </defs>

      {/* Borda externa metálica envelhecida */}
      <path
        d="M10 6H54Q56 6 56 8V27C56 46 44 59 32 68C20 59 8 46 8 27V8Q8 6 10 6Z"
        fill={`url(#${rimId})`}
        stroke="#101011"
        strokeWidth="1.5"
      />

      {/* Moldura escura de contraste */}
      <path
        d="M12.5 9.5H51.5Q52.5 9.5 52.5 10.5V27C52.5 44 41.8 55.5 32 63.6C22.2 55.5 11.5 44 11.5 27V10.5Q11.5 9.5 12.5 9.5Z"
        fill="#101011"
      />

      {/* Campo bege envelhecido do escudo */}
      <path
        d="M14 11H50Q51 11 51 12V27C51 42.6 41 53.6 32 61.4C23 53.6 13 42.6 13 27V12Q13 11 14 11Z"
        fill={`url(#${fieldId})`}
      />

      {/* Filete interno discreto */}
      <path
        d="M16 13.5H48V27C48 40.8 39.4 50.8 32 57.8C24.6 50.8 16 40.8 16 27V13.5Z"
        stroke="#7C6F5D"
        strokeOpacity="0.45"
        strokeWidth="0.9"
      />

      {/* Cruz Templária Cristã (braços retos em proporção latina) */}
      <path
        d="M28.5 16.5H35.5V26.5H45V33.5H35.5V52.5H28.5V33.5H19V26.5H28.5V16.5Z"
        fill={`url(#${crossId})`}
        stroke="#4D1713"
        strokeWidth="0.8"
        strokeLinejoin="miter"
      />
    </svg>
  );
};

export const TemplariosCrest: React.FC<TemplariosCrestProps> = ({
  className = '',
  size = 44,
}) => {
  const width = Math.round((size * 64) / 74);
  return (
    <TemplariosHeroShield
      width={width}
      height={size}
      className={className}
    />
  );
};
