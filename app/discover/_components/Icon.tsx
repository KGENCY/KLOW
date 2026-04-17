'use client';

import type { ResultTypeKey } from '../explore-data';

// ─────────────────────────────────────────────────────────
// Custom hand-drawn icon set for the Discover flow.
// Replaces system emoji so typography stays consistent
// across iOS / Android / Web.
// ─────────────────────────────────────────────────────────

export type IconName =
  // Result-type hero icons
  | 'drop'
  | 'shine'
  | 'leaf'
  | 'shield'
  | 'wave'
  | 'flex'
  // Quiz moods
  | 'tight'
  | 'oil'
  | 'calm'
  | 'alert'
  | 'warm'
  // Quiz scenarios
  | 'desert'
  | 'pore'
  | 'bump'
  | 'slope'
  | 'wind'
  | 'drum'
  | 'check'
  // Scalp / body
  | 'cactus'
  | 'wheat'
  | 'thumb'
  | 'grimace'
  | 'ok'
  | 'nail'
  // Stress / weather
  | 'sun'
  | 'spark'
  | 'mirror'
  | 'snow'
  | 'shrug'
  // Growth / age
  | 'sprout'
  // Product visuals
  | 'snail'
  | 'teapot'
  | 'leaflet'
  | 'bubble'
  | 'flower'
  | 'bottle'
  | 'tube'
  | 'jar'
  | 'mask'
  | 'heart';

type Props = {
  name: IconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
};

const DEFAULT_PURPLE = '#7C3AED';

export function Icon({ name, size = 24, color = DEFAULT_PURPLE, strokeWidth = 1.8 }: Props) {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: color,
    strokeWidth,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  switch (name) {
    // ── Hero / skin-type icons ──────────────────────────
    case 'drop':
      return (
        <svg {...props}>
          <path d="M12 3c-3 4.5-6 7.5-6 11a6 6 0 0 0 12 0c0-3.5-3-6.5-6-11z" fill={`${color}22`} />
          <path d="M9 14c0 1.7 1.3 3 3 3" strokeWidth={strokeWidth * 0.9} />
        </svg>
      );
    case 'shine':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="4.2" fill={`${color}22`} />
          <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4" />
        </svg>
      );
    case 'leaf':
      return (
        <svg {...props}>
          <path d="M5 19c0-8 6-14 14-14 0 8-6 14-14 14z" fill={`${color}22`} />
          <path d="M5 19L14 10" strokeWidth={strokeWidth * 0.9} />
        </svg>
      );
    case 'shield':
      return (
        <svg {...props}>
          <path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-3z" fill={`${color}22`} />
          <path d="M9 12l2 2 4-4" strokeWidth={strokeWidth * 0.9} />
        </svg>
      );
    case 'wave':
      return (
        <svg {...props}>
          <path d="M3 10c2 0 2-2 4.5-2S10 10 12 10s2-2 4.5-2S19 10 21 10" />
          <path d="M3 15c2 0 2-2 4.5-2S10 15 12 15s2-2 4.5-2S19 15 21 15" />
        </svg>
      );
    case 'flex':
      return (
        <svg {...props}>
          <path d="M12 3l6 6-6 6-6-6 6-6z" fill={`${color}22`} />
          <path d="M12 9v10" strokeWidth={strokeWidth * 0.9} />
        </svg>
      );

    // ── Quiz moods (face-free) ──────────────────────────
    case 'tight':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M8 11h2M14 11h2M9 15h6" />
        </svg>
      );
    case 'oil':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="9" cy="11" r="1" fill={color} stroke="none" />
          <circle cx="15" cy="11" r="1" fill={color} stroke="none" />
          <path d="M9 15c1 1.2 2 1.6 3 1.6s2-.4 3-1.6" />
        </svg>
      );
    case 'calm':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M8.5 10.5v1M15.5 10.5v1M8.5 14.5c1 1 2.2 1.5 3.5 1.5s2.5-.5 3.5-1.5" />
        </svg>
      );
    case 'alert':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 7.5v4.5" />
          <circle cx="12" cy="15.5" r="0.9" fill={color} stroke="none" />
        </svg>
      );
    case 'warm':
      return (
        <svg {...props}>
          <path d="M10 14V6a2 2 0 1 1 4 0v8a3.5 3.5 0 1 1-4 0z" fill={`${color}22`} />
          <circle cx="12" cy="15.5" r="1.8" fill={color} stroke="none" />
        </svg>
      );

    // ── Quiz scenarios ──────────────────────────────────
    case 'desert':
      return (
        <svg {...props}>
          <path d="M3 19h18" />
          <path d="M6 19c0-3 2-5 4-5M14 19c0-4 3-7 6-7" />
          <path d="M4 13l2-2 2 2" />
        </svg>
      );
    case 'pore':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="4" fill={`${color}33`} />
          <circle cx="12" cy="12" r="1.6" fill={color} stroke="none" />
        </svg>
      );
    case 'bump':
      return (
        <svg {...props}>
          <path d="M3 18h18" />
          <path d="M7 18c0-4 3-7 5-7s5 3 5 7" fill={`${color}22`} />
          <circle cx="12" cy="9" r="1.2" fill={color} stroke="none" />
        </svg>
      );
    case 'slope':
      return (
        <svg {...props}>
          <path d="M4 7l7 7 3-3 6 6" />
          <path d="M14 17h6v-6" />
        </svg>
      );
    case 'wind':
      return (
        <svg {...props}>
          <path d="M4 9h12a2.5 2.5 0 1 0-2.5-2.5" />
          <path d="M3 14h15a2.5 2.5 0 1 1-2.5 2.5" />
        </svg>
      );
    case 'drum':
      return (
        <svg {...props}>
          <rect x="6" y="6" width="12" height="14" rx="1.5" fill={`${color}22`} />
          <path d="M6 10h12M6 15h12" />
          <path d="M9 6V4h6v2" />
        </svg>
      );
    case 'check':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8.5" fill={`${color}22`} />
          <path d="M8.5 12.5l2.5 2.5 4.5-5" />
        </svg>
      );

    // ── Scalp / body ────────────────────────────────────
    case 'cactus':
      return (
        <svg {...props}>
          <path d="M10 20h4V9a2 2 0 0 0-4 0v11z" fill={`${color}22`} />
          <path d="M10 12H7a1.5 1.5 0 0 1 0-3h3M14 14h3a1.5 1.5 0 0 0 0-3h-3" />
          <path d="M9 20h6" />
        </svg>
      );
    case 'wheat':
      return (
        <svg {...props}>
          <path d="M12 20V8" />
          <path d="M12 12c-2-1-3-3-3-5 2 0 3 2 3 5zM12 12c2-1 3-3 3-5-2 0-3 2-3 5zM12 16c-2-1-3-3-3-5 2 0 3 2 3 5zM12 16c2-1 3-3 3-5-2 0-3 2-3 5z" />
        </svg>
      );
    case 'thumb':
      return (
        <svg {...props}>
          <path d="M7 11l4-7 1 1v5h6a1.5 1.5 0 0 1 1.4 2l-1.4 6a2 2 0 0 1-2 1.5H7" fill={`${color}22`} />
          <path d="M7 11v9H4v-9h3z" />
        </svg>
      );
    case 'grimace':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M8 10l1.5 1.5M16 10l-1.5 1.5" />
          <rect x="8" y="14" width="8" height="2" rx="1" />
        </svg>
      );
    case 'ok':
      return (
        <svg {...props}>
          <path d="M5 20c2-6 5-10 7-10s5 4 7 10" fill={`${color}22`} />
          <circle cx="12" cy="6" r="2.5" />
        </svg>
      );
    case 'nail':
      return (
        <svg {...props}>
          <path d="M9 3h6v11a3 3 0 0 1-3 3 3 3 0 0 1-3-3V3z" fill={`${color}22`} />
          <path d="M9 6h6" />
          <path d="M12 17v4" />
        </svg>
      );

    // ── Stress / weather ────────────────────────────────
    case 'sun':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="4" fill={`${color}22`} />
          <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.2 5.2l1.5 1.5M17.3 17.3l1.5 1.5M5.2 18.8L6.7 17.3M17.3 6.7l1.5-1.5" />
        </svg>
      );
    case 'spark':
      return (
        <svg {...props}>
          <path d="M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2 2-7z" fill={`${color}22`} />
        </svg>
      );
    case 'mirror':
      return (
        <svg {...props}>
          <ellipse cx="12" cy="9" rx="6" ry="7" fill={`${color}22`} />
          <path d="M12 16v4M9 20h6" />
        </svg>
      );
    case 'snow':
      return (
        <svg {...props}>
          <path d="M12 3v18M4.5 7.5l15 9M4.5 16.5l15-9" />
          <path d="M10 5l2 2 2-2M10 19l2-2 2 2" />
        </svg>
      );
    case 'shrug':
      return (
        <svg {...props}>
          <circle cx="12" cy="8" r="3" />
          <path d="M5 18c1-3 3-5 7-5s6 2 7 5" />
          <path d="M3 13l2-2M21 13l-2-2" />
        </svg>
      );

    // ── Age / growth ────────────────────────────────────
    case 'sprout':
      return (
        <svg {...props}>
          <path d="M12 20v-6" />
          <path d="M12 14c-2 0-4-1.5-4-4 2 0 4 1.5 4 4zM12 14c2 0 4-1.5 4-4-2 0-4 1.5-4 4z" fill={`${color}22`} />
        </svg>
      );

    // ── Product visuals (abstract) ──────────────────────
    case 'snail':
      return (
        <svg {...props}>
          <circle cx="11" cy="12" r="6" fill={`${color}22`} />
          <circle cx="11" cy="12" r="3.5" />
          <circle cx="11" cy="12" r="1.2" fill={color} stroke="none" />
          <path d="M17 13c2 0 3-1.5 3-3M18 10v-1.5" />
        </svg>
      );
    case 'teapot':
      return (
        <svg {...props}>
          <path d="M5 10h12a2 2 0 0 1 2 2v3a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4v-5z" fill={`${color}22`} />
          <path d="M19 12l2-1v4l-2-1" />
          <path d="M10 10V7a1.5 1.5 0 0 1 3 0v3" />
        </svg>
      );
    case 'leaflet':
      return (
        <svg {...props}>
          <path d="M6 18c0-7 4-11 12-11 0 7-4 11-12 11z" fill={`${color}22`} />
          <path d="M6 18L13 11" />
          <path d="M11 11v4M11 11h4" />
        </svg>
      );
    case 'bubble':
      return (
        <svg {...props}>
          <circle cx="9" cy="10" r="4" fill={`${color}22`} />
          <circle cx="15" cy="14" r="3" />
          <circle cx="18" cy="8" r="1.5" />
        </svg>
      );
    case 'flower':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="2" fill={color} stroke="none" />
          <circle cx="12" cy="7" r="3" fill={`${color}22`} />
          <circle cx="12" cy="17" r="3" fill={`${color}22`} />
          <circle cx="7" cy="12" r="3" fill={`${color}22`} />
          <circle cx="17" cy="12" r="3" fill={`${color}22`} />
        </svg>
      );
    case 'bottle':
      return (
        <svg {...props}>
          <path d="M10 3h4v3l1.5 2v11a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2V8L10 6V3z" fill={`${color}22`} />
          <path d="M9 12h6" />
        </svg>
      );
    case 'tube':
      return (
        <svg {...props}>
          <path d="M8 4h8v4l-1 1H9l-1-1V4z" fill={`${color}22`} />
          <path d="M8 9l1.5 11a1.5 1.5 0 0 0 1.5 1.3h2a1.5 1.5 0 0 0 1.5-1.3L16 9" />
          <path d="M11 14h2" />
        </svg>
      );
    case 'jar':
      return (
        <svg {...props}>
          <path d="M7 7h10v-1a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v1z" />
          <path d="M6 9h12v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9z" fill={`${color}22`} />
        </svg>
      );
    case 'mask':
      return (
        <svg {...props}>
          <path d="M5 8c0-1.5 1-2.5 3-2.5h8c2 0 3 1 3 2.5v4c0 5-3 8-7 8s-7-3-7-8V8z" fill={`${color}22`} />
          <path d="M9 11h1M14 11h1M9 15c1 .8 2 1.2 3 1.2s2-.4 3-1.2" />
        </svg>
      );
    case 'heart':
      return (
        <svg {...props}>
          <path
            d="M12 20l-7-7a4.5 4.5 0 1 1 7-5.5 4.5 4.5 0 1 1 7 5.5l-7 7z"
            fill={`${color}22`}
          />
        </svg>
      );

    default:
      return null;
  }
}

// ─────────────────────────────────────────────────────────
// Maps from the semantic emoji used in explore-data.ts to
// the custom icon name. This keeps the data file readable
// while letting us swap in hand-drawn marks everywhere.
// ─────────────────────────────────────────────────────────

export const EMOJI_TO_ICON: Record<string, IconName> = {
  // Age / growth
  '🌱': 'sprout',
  '✨': 'spark',
  '🌿': 'leaf',
  '💪': 'flex',

  // Quiz moods
  '😣': 'tight',
  '😅': 'oil',
  '😌': 'calm',
  '😰': 'alert',
  '🌡': 'warm',

  // Scenarios
  '🏜': 'desert',
  '🕳': 'pore',
  '🌋': 'bump',
  '📉': 'slope',
  '💨': 'wind',
  '🛢': 'drum',
  '✅': 'check',

  // Scalp / body
  '🌵': 'cactus',
  '🌾': 'wheat',
  '👍': 'thumb',
  '😖': 'grimace',
  '🙆': 'ok',
  '💅': 'nail',
  '🧴': 'bottle',

  // Stress / weather
  '☀️': 'sun',
  '🎉': 'spark',
  '🪞': 'mirror',
  '❄️': 'snow',
  '🤷': 'shrug',

  // Product emoji
  '💧': 'drop',
  '💦': 'wave',
  '🛡': 'shield',
  '🐌': 'snail',
  '🫖': 'teapot',
  '🍃': 'leaflet',
  '🫧': 'bubble',
  '🌸': 'flower',
  '💛': 'heart',
};

export function iconForEmoji(emoji: string): IconName {
  return EMOJI_TO_ICON[emoji] ?? 'spark';
}

// Result-type hero icons
export const RESULT_TYPE_ICON: Record<ResultTypeKey, IconName> = {
  사막의공주: 'drop',      // Hydration — Water Balance Keeper
  글로우천사: 'mirror',    // Makeup — Smooth Base Creator
  유리꽃장미: 'leaf',       // Sensitive — Calm Skin Protector
  새벽이슬천사: 'spark',   // Brightening — Tone Corrector
  오아시스공주: 'shield',  // All-care — Balanced Skin Seeker
  달빛요정: 'flex',         // Anti-aging — Elasticity Builder
};

// Country code → short text badge (replaces flag emoji)
export const COUNTRY_CODE: Record<string, string> = {
  '🇹🇭': 'TH',
  '🇰🇿': 'KZ',
  '🇻🇳': 'VN',
  '🇯🇵': 'JP',
};
