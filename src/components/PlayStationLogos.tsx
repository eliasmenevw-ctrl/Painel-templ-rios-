import React from 'react';

const PLAYSTATION_SYMBOL_PATH =
  'M8.984 2.596v17.547l3.915 1.261V6.688c0-.69.304-1.151.794-.991.636.18.76.814.76 1.505v5.875c2.441 1.193 4.362-.002 4.362-3.152 0-3.237-1.126-4.675-4.438-5.827-1.307-.448-3.728-1.186-5.39-1.502zm4.656 16.241 6.296-2.275c.715-.258.826-.625.246-.818-.586-.192-1.637-.139-2.357.123l-4.205 1.5V14.98l.24-.085s1.201-.42 2.913-.615c1.696-.18 3.785.03 5.437.661 1.848.601 2.04 1.472 1.576 2.072-.465.6-1.622 1.036-1.622 1.036l-8.544 3.107V18.86zM1.807 18.6c-1.9-.545-2.214-1.668-1.352-2.32.801-.586 2.16-1.052 2.16-1.052l5.615-2.013v2.313L4.205 17c-.705.271-.825.632-.239.826.586.195 1.637.15 2.343-.12L8.247 17v2.074c-.12.03-.256.044-.39.073-1.939.331-3.996.196-6.038-.479z';

const PS_WORDMARK_P =
  'M 35.6 23 V 6.6 H 46.5 C 50.8 6.6, 51.4 9.2, 51.4 11.2 C 51.4 13.2, 50.8 15.6, 46.5 15.6 H 39.2';

const PS_WORDMARK_S =
  'M 74.8 6.6 H 62.6 C 58.6 6.6, 57.6 8.4, 57.6 10.3 C 57.6 12.2, 58.6 14.0, 62.6 14.0 H 69.4 C 73.4 14.0, 74.4 15.8, 74.4 17.7 C 74.4 19.6, 73.4 21.4, 69.4 21.4 H 57.2';

export const Ps4Logo: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 105 28"
    role="img"
    aria-label="PlayStation 4"
    className={className}
  >
    <svg x="0" y="1" width="26" height="26" viewBox="0 0 24 24">
      <path fill="currentColor" d={PLAYSTATION_SYMBOL_PATH} />
    </svg>
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="butt"
      strokeLinejoin="miter"
      d={PS_WORDMARK_P}
    />
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="butt"
      strokeLinejoin="round"
      d={PS_WORDMARK_S}
    />
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M 93.2 5 H 96.8 V 16.2 H 101 V 19.4 H 96.8 V 23 H 93.2 V 19.4 H 80 V 16.2 Z M 93.2 8.7 L 84.4 16.2 H 93.2 Z"
    />
  </svg>
);

export const Ps5Logo: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 105 28"
    role="img"
    aria-label="PlayStation 5"
    className={className}
  >
    <svg x="0" y="1" width="26" height="26" viewBox="0 0 24 24">
      <path fill="currentColor" d={PLAYSTATION_SYMBOL_PATH} />
    </svg>
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="butt"
      strokeLinejoin="miter"
      d={PS_WORDMARK_P}
    />
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="butt"
      strokeLinejoin="round"
      d={PS_WORDMARK_S}
    />
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="butt"
      strokeLinejoin="miter"
      d="M 98.0 6.6 H 81.6 V 12.6 H 92.8 C 96.8 12.6, 97.8 14.6, 97.8 17.0 C 97.8 19.4, 96.8 21.4, 92.8 21.4 H 80.2"
    />
  </svg>
);
