import type { CalendarStickerId } from '../types/studio';

interface StickerArtProps {
  id: CalendarStickerId;
  size?: number;
  className?: string;
}

/**
 * Hand-crafted die-cut vinyl planner stickers designed for 1º ESO students.
 * Each SVG features a crisp white die-cut contour and vibrant gouache fills
 * so calendar dates feel joyful, personal, and immediately scannable.
 */
export function CalendarStickerArt({ id, size = 28, className = '' }: StickerArtProps) {
  const commonProps = {
    width: size,
    height: size,
    viewBox: '0 0 40 40',
    fill: 'none',
    'aria-hidden': true as const,
    className: `shrink-0 drop-shadow-[0_2px_2px_rgba(15,23,42,0.18)] ${className}`,
  };

  switch (id) {
    case 'examen':
      // Coral starburst target with crisp exclamation mark
      return (
        <svg {...commonProps}>
          <circle cx="20" cy="20" r="18" fill="#ffffff" />
          <path
            d="M20 4.5L23.9 9.2L30 8.5L31.4 14.4L36.5 17.8L34.2 23.4L36.5 29L31.4 31.8L29.5 37.5L23.5 36.2L19.5 39.5L15.5 36.2L9.5 37.5L7.6 31.8L2.5 29L4.8 23.4L2.5 17.8L7.6 14.4L9 8.5L15.1 9.2L20 4.5Z"
            fill="#f43f5e"
            stroke="#9f1239"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <rect x="18" y="11" width="4" height="11.5" rx="2" fill="#fff1f2" />
          <circle cx="20" cy="27.2" r="2.4" fill="#fde047" />
        </svg>
      );

    case 'entrega':
      // Amber & sky launching rocket sticker
      return (
        <svg {...commonProps}>
          <circle cx="20" cy="20" r="18" fill="#ffffff" />
          <circle cx="20" cy="20" r="15.5" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.8" />
          <path
            d="M25.5 11.5C21 12.2 16.5 15.5 14 20.5L19.5 26C24.5 23.5 27.8 19 28.5 14.5C28.8 12.6 27.4 11.2 25.5 11.5Z"
            fill="#fb923c"
            stroke="#9a3412"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="22.5" cy="17.5" r="2.6" fill="#e0f2fe" stroke="#0369a1" strokeWidth="1.4" />
          <path d="M14 20.5L10.5 21.5L13 24.5" fill="#ef4444" stroke="#991b1b" strokeWidth="1.3" />
          <path d="M19.5 26L18.5 29.5L15.5 27" fill="#ef4444" stroke="#991b1b" strokeWidth="1.3" />
          <path d="M11 29L14.5 23.5L16.5 25.5L11 29Z" fill="#facc15" />
        </svg>
      );

    case 'repaso':
      // Electric violet lightning bolt badge
      return (
        <svg {...commonProps}>
          <circle cx="20" cy="20" r="18" fill="#ffffff" />
          <circle cx="20" cy="20" r="15.5" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.8" />
          <path
            d="M22.5 8.5L11.5 21.5H19.2L17.5 31.5L28.5 18.5H20.8L22.5 8.5Z"
            fill="#facc15"
            stroke="#7c2d12"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'estrella':
      // Smiling golden vinyl star sticker
      return (
        <svg {...commonProps}>
          <path
            d="M20 2.5L25.2 12.6L36.5 14.3L28.3 22.3L30.2 33.6L20 28.3L9.8 33.6L11.7 22.3L3.5 14.3L14.8 12.6L20 2.5Z"
            fill="#ffffff"
            stroke="#ffffff"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          <path
            d="M20 5L24.5 13.7L34.2 15.1L27.1 22L28.8 31.7L20 27.1L11.2 31.7L12.9 22L5.8 15.1L15.5 13.7L20 5Z"
            fill="#facc15"
            stroke="#b45309"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="16.5" cy="18.5" r="1.4" fill="#451a03" />
          <circle cx="23.5" cy="18.5" r="1.4" fill="#451a03" />
          <path d="M17 22.2C18 23.6 22 23.6 23 22.2" stroke="#451a03" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'excursion':
      // Sunny mountain & pine compass patch sticker
      return (
        <svg {...commonProps}>
          <circle cx="20" cy="20" r="18" fill="#ffffff" />
          <circle cx="20" cy="20" r="15.5" fill="#d1fae5" stroke="#059669" strokeWidth="1.8" />
          <circle cx="26.5" cy="13" r="3" fill="#fbbf24" />
          <path
            d="M8.5 27.5L16.5 14.5L22.5 23.5L26.5 18.5L32 27.5H8.5Z"
            fill="#10b981"
            stroke="#065f46"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M16.5 14.5L14 18.6L16.5 17.8L19 18.6L16.5 14.5Z" fill="#ffffff" />
        </svg>
      );

    case 'deporte':
      // Golden trophy cup on sky sticker
      return (
        <svg {...commonProps}>
          <circle cx="20" cy="20" r="18" fill="#ffffff" />
          <circle cx="20" cy="20" r="15.5" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.8" />
          <path
            d="M13.5 11.5H26.5V17.5C26.5 21.1 23.6 24 20 24C16.4 24 13.5 21.1 13.5 17.5V11.5Z"
            fill="#fbbf24"
            stroke="#92400e"
            strokeWidth="1.6"
          />
          <path d="M13.5 13.5H10.5C10.5 16.5 11.6 18.5 13.5 18.5" stroke="#92400e" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M26.5 13.5H29.5C29.5 16.5 28.4 18.5 26.5 18.5" stroke="#92400e" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M20 24V28M15.5 28.5H24.5" stroke="#92400e" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'cumple':
      // Pink & cream celebratory cupcake with candle
      return (
        <svg {...commonProps}>
          <circle cx="20" cy="20" r="18" fill="#ffffff" />
          <circle cx="20" cy="20" r="15.5" fill="#fce7f3" stroke="#db2777" strokeWidth="1.8" />
          <path d="M13 22H27L25 30H15L13 22Z" fill="#f472b6" stroke="#9d174d" strokeWidth="1.5" strokeLinejoin="round" />
          <path
            d="M12 22C12 18.5 15.5 17 20 17C24.5 17 28 18.5 28 22H12Z"
            fill="#fffbeb"
            stroke="#9d174d"
            strokeWidth="1.5"
          />
          <rect x="18.8" y="12.5" width="2.4" height="5" rx="1" fill="#38bdf8" />
          <path d="M20 8.5C21.4 10 21.4 11.8 20 12.5C18.6 11.8 18.6 10 20 8.5Z" fill="#f59e0b" />
        </svg>
      );

    case 'musica':
      // Fuchsia/violet double eighth note sticker
      return (
        <svg {...commonProps}>
          <circle cx="20" cy="20" r="18" fill="#ffffff" />
          <circle cx="20" cy="20" r="15.5" fill="#fae8ff" stroke="#c026d3" strokeWidth="1.8" />
          <path d="M16.5 25V13.5L27 11V22.5" stroke="#86198f" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="14" cy="25.5" r="3" fill="#d946ef" stroke="#86198f" strokeWidth="1.5" />
          <circle cx="24.5" cy="23" r="3" fill="#d946ef" stroke="#86198f" strokeWidth="1.5" />
        </svg>
      );

    case 'descanso':
      // Teal cozy headphones sticker
      return (
        <svg {...commonProps}>
          <circle cx="20" cy="20" r="18" fill="#ffffff" />
          <circle cx="20" cy="20" r="15.5" fill="#ccfbf1" stroke="#0d9488" strokeWidth="1.8" />
          <path d="M11.5 22V19.5C11.5 14.8 15.3 11 20 11C24.7 11 28.5 14.8 28.5 19.5V22" stroke="#115e59" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="9.5" y="20" width="4.5" height="8" rx="2.2" fill="#14b8a6" stroke="#115e59" strokeWidth="1.5" />
          <rect x="26" y="20" width="4.5" height="8" rx="2.2" fill="#14b8a6" stroke="#115e59" strokeWidth="1.5" />
        </svg>
      );

    case 'alerta':
      // Bright orange push-pin / megaphone reminder sticker
      return (
        <svg {...commonProps}>
          <circle cx="20" cy="20" r="18" fill="#ffffff" />
          <circle cx="20" cy="20" r="15.5" fill="#ffedd5" stroke="#ea580c" strokeWidth="1.8" />
          <path
            d="M11 19.5L25 13V26L11 19.5Z"
            fill="#fb923c"
            stroke="#9a3412"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <rect x="13.5" y="21.5" width="3" height="6" rx="1.2" fill="#9a3412" />
          <path d="M28 16.5L30.5 15M28 19.5H31M28 22.5L30.5 24" stroke="#ea580c" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
  }
}
