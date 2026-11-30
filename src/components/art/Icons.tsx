import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
}

const S = '#4a2c2a';

export const TractorIcon: React.FC<IconProps> = ({ size = 34 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48">
    <rect x="27" y="10" width="4" height="10" rx="1.5" fill="#777" stroke={S} strokeWidth="2" />
    <ellipse cx="29" cy="8" rx="3.5" ry="2" fill="#e5e5e5" />
    <rect x="13" y="11" width="13" height="14" rx="2.5" fill="#ffd166" stroke={S} strokeWidth="2.2" />
    <rect x="15.5" y="13.5" width="8" height="7" rx="1.2" fill="#bfe9ff" stroke={S} strokeWidth="1.5" />
    <path d="M12 22 h22 a3 3 0 0 1 3 3 v6 H12 z" fill="#e63946" stroke={S} strokeWidth="2.2" />
    <circle cx="15" cy="34" r="9.5" fill="#3a2f2f" stroke={S} strokeWidth="2.2" />
    <circle cx="15" cy="34" r="4.5" fill="#ffd166" stroke={S} strokeWidth="1.8" />
    <circle cx="34" cy="36" r="5.5" fill="#3a2f2f" stroke={S} strokeWidth="2.2" />
    <circle cx="34" cy="36" r="2.2" fill="#ffd166" />
  </svg>
);

export const CowIcon: React.FC<IconProps> = ({ size = 34 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48">
    <ellipse cx="24" cy="27" rx="14" ry="12" fill="#fff8ec" stroke={S} strokeWidth="2.4" />
    <ellipse cx="16" cy="24" rx="4" ry="3" fill="#5c3d2e" />
    <ellipse cx="32" cy="29" rx="3.5" ry="2.5" fill="#5c3d2e" />
    <path d="M13 16 Q10 10 15 11" fill="none" stroke="#e9c46a" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M35 16 Q38 10 33 11" fill="none" stroke="#e9c46a" strokeWidth="3.5" strokeLinecap="round" />
    <ellipse cx="12" cy="18" rx="4.5" ry="2.6" fill="#fff8ec" stroke={S} strokeWidth="2" transform="rotate(-20 12 18)" />
    <ellipse cx="36" cy="18" rx="4.5" ry="2.6" fill="#fff8ec" stroke={S} strokeWidth="2" transform="rotate(20 36 18)" />
    <circle cx="24" cy="21" r="10" fill="#fff8ec" stroke={S} strokeWidth="2.2" />
    <ellipse cx="24" cy="26" rx="7.5" ry="4.8" fill="#ffb5c2" stroke={S} strokeWidth="2" />
    <circle cx="21.5" cy="26" r="1.2" fill={S} />
    <circle cx="26.5" cy="26" r="1.2" fill={S} />
    <circle cx="20" cy="18.5" r="1.7" fill={S} />
    <circle cx="28" cy="18.5" r="1.7" fill={S} />
  </svg>
);

export const BurgerIcon: React.FC<IconProps> = ({ size = 34 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48">
    <path d="M8 21 C8 11 40 11 40 21 Z" fill="#f4a261" stroke={S} strokeWidth="2.4" />
    <ellipse cx="18" cy="15.5" rx="1.6" ry="0.9" fill="#fff8ec" />
    <ellipse cx="25" cy="14" rx="1.6" ry="0.9" fill="#fff8ec" />
    <ellipse cx="31" cy="16" rx="1.6" ry="0.9" fill="#fff8ec" />
    <path d="M7 22 Q12 25 17 22 Q22 25 27 22 Q32 25 37 22 L41 23 Q38 26 33 24 Q28 27 24 24 Q19 27 14 24 Q9 26 7 22 Z" fill="#6ab04c" stroke={S} strokeWidth="1.6" />
    <polygon points="10,25 38,25 34,30 24,27 14,30" fill="#ffd166" stroke={S} strokeWidth="1.6" />
    <rect x="8" y="27" width="32" height="6" rx="3" fill="#6b3e26" stroke={S} strokeWidth="2.2" />
    <path d="M9 33 H39 V36 A4 4 0 0 1 35 40 H13 A4 4 0 0 1 9 36 Z" fill="#f4a261" stroke={S} strokeWidth="2.4" />
  </svg>
);

export const CrownIcon: React.FC<IconProps> = ({ size = 34 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48">
    <polygon points="7,34 10,16 18,24 24,11 30,24 38,16 41,34" fill="#ffd166" stroke={S} strokeWidth="2.4" strokeLinejoin="round" />
    <rect x="7" y="33" width="34" height="6" rx="2.5" fill="#f4a261" stroke={S} strokeWidth="2.4" />
    <circle cx="10" cy="15" r="2.6" fill="#e63946" stroke={S} strokeWidth="1.6" />
    <circle cx="24" cy="10" r="3" fill="#20c8ff" stroke={S} strokeWidth="1.6" />
    <circle cx="38" cy="15" r="2.6" fill="#e63946" stroke={S} strokeWidth="1.6" />
    <circle cx="24" cy="27" r="2.5" fill="#e63946" />
  </svg>
);

export const SnowflakeIcon: React.FC<IconProps> = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <g stroke="#d9f4ff" strokeWidth="2.2" strokeLinecap="round">
      <line x1="12" y1="2" x2="12" y2="22" />
      <line x1="3.3" y1="7" x2="20.7" y2="17" />
      <line x1="20.7" y1="7" x2="3.3" y2="17" />
      <polyline points="9,5 12,8 15,5" fill="none" />
      <polyline points="9,19 12,16 15,19" fill="none" />
    </g>
  </svg>
);

export const DaisyIcon: React.FC<IconProps> = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    {[0, 60, 120, 180, 240, 300].map(a => (
      <ellipse key={a} cx="12" cy="5.5" rx="2.8" ry="4.5" fill="#fff8ec" stroke={S} strokeWidth="1.2" transform={`rotate(${a} 12 12)`} />
    ))}
    <circle cx="12" cy="12" r="4.2" fill="#ffd166" stroke={S} strokeWidth="1.4" />
  </svg>
);

export const SunIcon: React.FC<IconProps> = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    {[0, 45, 90, 135, 180, 225, 270, 315].map(a => (
      <line key={a} x1="12" y1="2" x2="12" y2="5" stroke="#ffd166" strokeWidth="2.2" strokeLinecap="round" transform={`rotate(${a} 12 12)`} />
    ))}
    <circle cx="12" cy="12" r="5.5" fill="#ffd166" stroke={S} strokeWidth="1.5" />
  </svg>
);

export const MapleLeafIcon: React.FC<IconProps> = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path d="M12 2 L14.5 7.5 L19.5 6.5 L17 11.5 L21 14 L15.5 16 L16 19.5 L12 17.5 L8 19.5 L8.5 16 L3 14 L7 11.5 L4.5 6.5 L9.5 7.5 Z" fill="#ff7f50" stroke={S} strokeWidth="1.4" strokeLinejoin="round" />
    <line x1="12" y1="17.5" x2="12" y2="22" stroke={S} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const SoyIcon: React.FC<IconProps> = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 36 36">
    <path d="M18 30 V13" stroke="#3a7d2c" strokeWidth="3" strokeLinecap="round" />
    <ellipse cx="12" cy="17" rx="6" ry="3.5" fill="#6ab04c" stroke={S} strokeWidth="1.8" transform="rotate(-25 12 17)" />
    <ellipse cx="24" cy="14" rx="6" ry="3.5" fill="#8be05a" stroke={S} strokeWidth="1.8" transform="rotate(25 24 14)" />
    <ellipse cx="18" cy="9" rx="3.5" ry="5" fill="#9be564" stroke={S} strokeWidth="1.8" />
  </svg>
);

export const PastureIcon: React.FC<IconProps> = ({ size = 30 }) => <CowIcon size={size} />;

export const DnaIcon: React.FC<IconProps> = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 36 36">
    <path d="M11 6 C25 12 11 24 25 30" fill="none" stroke="#e63946" strokeWidth="3" strokeLinecap="round" />
    <path d="M25 6 C11 12 25 24 11 30" fill="none" stroke="#3a8dde" strokeWidth="3" strokeLinecap="round" />
    <line x1="13" y1="11" x2="23" y2="11" stroke={S} strokeWidth="2" />
    <line x1="13" y1="18" x2="23" y2="18" stroke={S} strokeWidth="2" />
    <line x1="13" y1="25" x2="23" y2="25" stroke={S} strokeWidth="2" />
  </svg>
);

export const PlusIcon: React.FC<IconProps> = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32">
    <path d="M16 6 V26 M6 16 H26" stroke={S} strokeWidth="5.5" strokeLinecap="round" />
    <path d="M16 6 V26 M6 16 H26" stroke="#fff8ec" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

export const MinusIcon: React.FC<IconProps> = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32">
    <path d="M6 16 H26" stroke={S} strokeWidth="5.5" strokeLinecap="round" />
    <path d="M6 16 H26" stroke="#fff8ec" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

export const CoinIcon: React.FC<IconProps> = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 36 36">
    <circle cx="18" cy="18" r="13" fill="#ffd166" stroke={S} strokeWidth="2.4" />
    <circle cx="18" cy="18" r="9.5" fill="none" stroke="#d99100" strokeWidth="1.8" />
    <text x="18" y="23" textAnchor="middle" fontSize="15" fontWeight="900" fill={S}>₺</text>
  </svg>
);

export const PlantHealIcon: React.FC<IconProps> = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 36 36">
    <polygon points="10,20 26,20 23,31 13,31" fill="#d4724a" stroke={S} strokeWidth="2" />
    <rect x="8" y="17" width="20" height="4" rx="1.5" fill="#e68a5c" stroke={S} strokeWidth="2" />
    <path d="M18 17 V9" stroke="#3a7d2c" strokeWidth="2.6" />
    <ellipse cx="13" cy="11" rx="4.5" ry="2.8" fill="#6ab04c" stroke={S} strokeWidth="1.5" transform="rotate(-20 13 11)" />
    <ellipse cx="23" cy="11" rx="4.5" ry="2.8" fill="#8be05a" stroke={S} strokeWidth="1.5" transform="rotate(20 23 11)" />
  </svg>
);

export const EnvelopeIcon: React.FC<IconProps> = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 36 36">
    <rect x="5" y="9" width="26" height="18" rx="3" fill="#fff8ec" stroke={S} strokeWidth="2.2" />
    <polyline points="6,10 18,20 30,10" fill="none" stroke={S} strokeWidth="2.2" strokeLinejoin="round" />
    <circle cx="18" cy="19" r="3" fill="#e63946" />
  </svg>
);

export const FactoryIcon: React.FC<IconProps> = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 36 36">
    <rect x="7" y="7" width="5" height="12" fill="#8d99ae" stroke={S} strokeWidth="1.8" />
    <rect x="15" y="9" width="5" height="10" fill="#8d99ae" stroke={S} strokeWidth="1.8" />
    <path d="M5 30 V17 L13 21 V17 L21 21 V16 H31 V30 Z" fill="#d97757" stroke={S} strokeWidth="2.2" strokeLinejoin="round" />
    <rect x="23" y="21" width="4" height="4" fill="#ffd166" stroke={S} strokeWidth="1.4" />
  </svg>
);

export const DropperIcon: React.FC<IconProps> = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 36 36">
    <path d="M14 25 L23 16 L20 13 L11 22 L10 27 Z" fill="#ff8ad8" stroke={S} strokeWidth="2" strokeLinejoin="round" />
    <path d="M21 12 L26 7 A3 3 0 0 1 30 11 L25 16 Z" fill="#e63946" stroke={S} strokeWidth="2" />
    <circle cx="8" cy="30" r="2.2" fill="#ff8ad8" stroke={S} strokeWidth="1.4" />
  </svg>
);

export const MixBowlIcon: React.FC<IconProps> = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 36 36">
    <path d="M6 17 H30 A11 11 0 0 1 6 17 Z" fill="#9be564" stroke={S} strokeWidth="2.2" />
    <ellipse cx="18" cy="17" rx="12" ry="4" fill="#d4a373" stroke={S} strokeWidth="2" />
    <circle cx="15" cy="11" r="2.2" fill="#ff8ad8" stroke={S} strokeWidth="1.3" />
    <circle cx="22" cy="9" r="1.8" fill="#ffd166" stroke={S} strokeWidth="1.3" />
  </svg>
);

export const VetIcon: React.FC<IconProps> = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 36 36">
    <rect x="6" y="6" width="24" height="24" rx="6" fill="#fff8ec" stroke={S} strokeWidth="2.2" />
    <path d="M18 11 V25 M11 18 H25" stroke="#e63946" strokeWidth="5" strokeLinecap="round" />
  </svg>
);

export const HireIcon: React.FC<IconProps> = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 36 36">
    <circle cx="15" cy="13" r="5" fill="#ffe0bd" stroke={S} strokeWidth="2" />
    <path d="M7 29 C7 22 23 22 23 29 Z" fill="#3a8dde" stroke={S} strokeWidth="2" />
    <path d="M27 11 V21 M22 16 H32" stroke="#3a7d2c" strokeWidth="3.5" strokeLinecap="round" />
  </svg>
);

export const BadgeIcon: React.FC<IconProps> = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 36 36">
    <polygon points="12,20 10,32 16,28 18,32 20,28 26,32 24,20" fill="#e63946" stroke={S} strokeWidth="1.8" strokeLinejoin="round" />
    <circle cx="18" cy="14" r="8.5" fill="#ffd166" stroke={S} strokeWidth="2.2" />
    <polygon points="18,8.5 19.6,12 23.5,12.5 20.7,15 21.4,19 18,17 14.6,19 15.3,15 12.5,12.5 16.4,12" fill="#fff8ec" stroke={S} strokeWidth="1" />
  </svg>
);

export const WarnFingerIcon: React.FC<IconProps> = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 36 36">
    <rect x="14" y="5" width="7" height="17" rx="3.5" fill="#ffe0bd" stroke={S} strokeWidth="2" />
    <rect x="10" y="17" width="16" height="13" rx="5" fill="#ffe0bd" stroke={S} strokeWidth="2" />
    <path d="M25 8 L28 6 M26 13 L30 13" stroke="#e63946" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export const FireXIcon: React.FC<IconProps> = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32">
    <path d="M8 8 L24 24 M24 8 L8 24" stroke="#e63946" strokeWidth="6" strokeLinecap="round" />
    <path d="M8 8 L24 24 M24 8 L8 24" stroke={S} strokeWidth="1.4" strokeLinecap="round" opacity=".3" />
  </svg>
);

export const GroupIcon: React.FC<IconProps> = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 36 36">
    <circle cx="12" cy="14" r="4" fill="#3a8dde" stroke={S} strokeWidth="1.8" />
    <circle cx="24" cy="14" r="4" fill="#6ab04c" stroke={S} strokeWidth="1.8" />
    <circle cx="18" cy="12" r="4.5" fill="#e63946" stroke={S} strokeWidth="1.8" />
    <path d="M5 28 C5 22 17 22 17 28 Z" fill="#3a8dde" stroke={S} strokeWidth="1.8" />
    <path d="M19 28 C19 22 31 22 31 28 Z" fill="#6ab04c" stroke={S} strokeWidth="1.8" />
    <path d="M11 29 C11 21 25 21 25 29 Z" fill="#e63946" stroke={S} strokeWidth="1.8" />
  </svg>
);

export const ChartIcon: React.FC<IconProps> = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 36 36">
    <rect x="5" y="6" width="26" height="24" rx="4" fill="#fff8ec" stroke={S} strokeWidth="2" />
    <polyline points="8,24 14,17 19,20 27,10" fill="none" stroke="#4cd137" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    <polygon points="27,10 22,11 26,15" fill="#4cd137" />
  </svg>
);

export const BudgetIcon: React.FC<IconProps> = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 36 36">
    <rect x="7" y="5" width="22" height="26" rx="3" fill="#ffd166" stroke={S} strokeWidth="2.2" />
    <rect x="7" y="5" width="5" height="26" rx="1.5" fill="#e63946" stroke={S} strokeWidth="2" />
    <text x="20" y="17" textAnchor="middle" fontSize="11" fontWeight="900" fill={S}>+ / -</text>
    <line x1="15" y1="23" x2="25" y2="23" stroke={S} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const FoodGuideIcon: React.FC<IconProps> = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 36 36">
    <polygon points="18,6 30,29 6,29" fill="#ffd166" stroke={S} strokeWidth="2.2" strokeLinejoin="round" />
    <line x1="12" y1="18" x2="24" y2="18" stroke={S} strokeWidth="1.8" />
    <line x1="9" y1="24" x2="27" y2="24" stroke={S} strokeWidth="1.8" />
    <circle cx="18" cy="13" r="2.2" fill="#e63946" />
  </svg>
);

export const NeighborhoodIcon: React.FC<IconProps> = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 36 36">
    <polygon points="6,18 14,10 22,18" fill="#e63946" stroke={S} strokeWidth="2" strokeLinejoin="round" />
    <rect x="8" y="18" width="12" height="10" fill="#fff8ec" stroke={S} strokeWidth="2" />
    <polygon points="18,20 25,13 32,20" fill="#f4a261" stroke={S} strokeWidth="2" strokeLinejoin="round" />
    <rect x="20" y="20" width="10" height="8" fill="#ffd166" stroke={S} strokeWidth="2" />
  </svg>
);

export const KidsToyIcon: React.FC<IconProps> = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 36 36">
    <circle cx="11" cy="11" r="4" fill="#d4a373" stroke={S} strokeWidth="2" />
    <circle cx="25" cy="11" r="4" fill="#d4a373" stroke={S} strokeWidth="2" />
    <circle cx="18" cy="19" r="9.5" fill="#e9c46a" stroke={S} strokeWidth="2.2" />
    <ellipse cx="18" cy="22" rx="4.5" ry="3.2" fill="#fff8ec" />
    <circle cx="14.5" cy="16.5" r="1.5" fill={S} />
    <circle cx="21.5" cy="16.5" r="1.5" fill={S} />
    <circle cx="18" cy="21" r="1.6" fill={S} />
  </svg>
);

export const CartoonIcon: React.FC<IconProps> = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 36 36">
    <line x1="14" y1="6" x2="18" y2="11" stroke={S} strokeWidth="2" strokeLinecap="round" />
    <line x1="22" y1="6" x2="18" y2="11" stroke={S} strokeWidth="2" strokeLinecap="round" />
    <rect x="6" y="11" width="24" height="18" rx="4" fill="#e63946" stroke={S} strokeWidth="2.2" />
    <rect x="9" y="14" width="15" height="12" rx="2.5" fill="#bfe9ff" stroke={S} strokeWidth="1.6" />
    <circle cx="26.8" cy="17" r="1.6" fill="#ffd166" />
    <circle cx="26.8" cy="22" r="1.6" fill="#ffd166" />
  </svg>
);

export const TownHallIcon: React.FC<IconProps> = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 36 36">
    <polygon points="6,14 18,6 30,14" fill="#ffd166" stroke={S} strokeWidth="2" strokeLinejoin="round" />
    <rect x="9" y="14" width="3.5" height="12" fill="#fff8ec" stroke={S} strokeWidth="1.6" />
    <rect x="16.2" y="14" width="3.5" height="12" fill="#fff8ec" stroke={S} strokeWidth="1.6" />
    <rect x="23.5" y="14" width="3.5" height="12" fill="#fff8ec" stroke={S} strokeWidth="1.6" />
    <rect x="6" y="26" width="24" height="4" rx="1" fill="#e63946" stroke={S} strokeWidth="2" />
  </svg>
);

export const TreeFundIcon: React.FC<IconProps> = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 36 36">
    <rect x="15.5" y="21" width="5" height="10" rx="1.5" fill="#8b5a2b" stroke={S} strokeWidth="1.8" />
    <circle cx="18" cy="14" r="8" fill="#6ab04c" stroke={S} strokeWidth="2" />
    <circle cx="13" cy="17" r="5" fill="#529a3a" stroke={S} strokeWidth="1.8" />
    <circle cx="23" cy="17" r="5" fill="#8be05a" stroke={S} strokeWidth="1.8" />
  </svg>
);

export const HygieneIcon: React.FC<IconProps> = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 36 36">
    <path d="M18 5 L29 10 V19 C29 25 23 29 18 31 C13 29 7 25 7 19 V10 Z" fill="#9be564" stroke={S} strokeWidth="2.2" strokeLinejoin="round" />
    <polyline points="13,18 16.5,22 23.5,14" fill="none" stroke="#fff8ec" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const DietitianIcon: React.FC<IconProps> = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 36 36">
    <circle cx="18" cy="19" r="9.5" fill="#ff5252" stroke={S} strokeWidth="2.2" />
    <path d="M18 10 Q18 6 22 6" fill="none" stroke="#8b5a2b" strokeWidth="2.2" strokeLinecap="round" />
    <ellipse cx="14.5" cy="8.5" rx="3.5" ry="2" fill="#6ab04c" stroke={S} strokeWidth="1.4" transform="rotate(-25 14.5 8.5)" />
    <ellipse cx="14" cy="15" rx="2" ry="3.2" fill="#fff" opacity=".45" transform="rotate(-20 14 15)" />
  </svg>
);

export const MoodFace: React.FC<{ value: number; size?: number }> = ({ value, size = 30 }) => {
  const fill = value > 60 ? '#7bd35a' : value > 40 ? '#ffd166' : value > 25 ? '#ff9f43' : '#ff5252';
  return (
    <svg width={size} height={size} viewBox="0 0 32 32">
      <circle cx="16" cy="16" r="13" fill={fill} stroke={S} strokeWidth="2.2" />
      <circle cx="11.5" cy="13" r="1.8" fill={S} />
      <circle cx="20.5" cy="13" r="1.8" fill={S} />
      {value > 60 && <path d="M10 18 Q16 25 22 18" fill="none" stroke={S} strokeWidth="2.2" strokeLinecap="round" />}
      {value > 40 && value <= 60 && <path d="M11 19 Q16 22 21 19" fill="none" stroke={S} strokeWidth="2.2" strokeLinecap="round" />}
      {value > 25 && value <= 40 && <line x1="11" y1="20" x2="21" y2="20" stroke={S} strokeWidth="2.2" strokeLinecap="round" />}
      {value <= 25 && (
        <>
          <line x1="9" y1="9" x2="13.5" y2="11" stroke={S} strokeWidth="2" strokeLinecap="round" />
          <line x1="23" y1="9" x2="18.5" y2="11" stroke={S} strokeWidth="2" strokeLinecap="round" />
          <path d="M11 22 Q16 17 21 22" fill="none" stroke={S} strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
};
