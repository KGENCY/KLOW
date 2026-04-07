// Curated country list for KLOW shipping / market personalization.
// Continent codes: asia | na | eu | oc | me | sa

export type Country = {
  code: string;
  flag: string;
  name: string; // Korean
  en: string;   // English (for search)
  continent: 'asia' | 'na' | 'eu' | 'oc' | 'me' | 'sa';
};

export const COUNTRIES: Country[] = [
  // Asia (K-Beauty 핵심 시장)
  { code: 'KR', flag: '🇰🇷', name: '대한민국', en: 'Korea', continent: 'asia' },
  { code: 'JP', flag: '🇯🇵', name: '일본', en: 'Japan', continent: 'asia' },
  { code: 'CN', flag: '🇨🇳', name: '중국', en: 'China', continent: 'asia' },
  { code: 'TW', flag: '🇹🇼', name: '대만', en: 'Taiwan', continent: 'asia' },
  { code: 'HK', flag: '🇭🇰', name: '홍콩', en: 'Hong Kong', continent: 'asia' },
  { code: 'SG', flag: '🇸🇬', name: '싱가포르', en: 'Singapore', continent: 'asia' },
  { code: 'TH', flag: '🇹🇭', name: '태국', en: 'Thailand', continent: 'asia' },
  { code: 'VN', flag: '🇻🇳', name: '베트남', en: 'Vietnam', continent: 'asia' },
  { code: 'ID', flag: '🇮🇩', name: '인도네시아', en: 'Indonesia', continent: 'asia' },
  { code: 'MY', flag: '🇲🇾', name: '말레이시아', en: 'Malaysia', continent: 'asia' },
  { code: 'PH', flag: '🇵🇭', name: '필리핀', en: 'Philippines', continent: 'asia' },
  { code: 'IN', flag: '🇮🇳', name: '인도', en: 'India', continent: 'asia' },

  // North America
  { code: 'US', flag: '🇺🇸', name: '미국', en: 'United States', continent: 'na' },
  { code: 'CA', flag: '🇨🇦', name: '캐나다', en: 'Canada', continent: 'na' },
  { code: 'MX', flag: '🇲🇽', name: '멕시코', en: 'Mexico', continent: 'na' },

  // Europe
  { code: 'GB', flag: '🇬🇧', name: '영국', en: 'United Kingdom', continent: 'eu' },
  { code: 'FR', flag: '🇫🇷', name: '프랑스', en: 'France', continent: 'eu' },
  { code: 'DE', flag: '🇩🇪', name: '독일', en: 'Germany', continent: 'eu' },
  { code: 'IT', flag: '🇮🇹', name: '이탈리아', en: 'Italy', continent: 'eu' },
  { code: 'ES', flag: '🇪🇸', name: '스페인', en: 'Spain', continent: 'eu' },
  { code: 'NL', flag: '🇳🇱', name: '네덜란드', en: 'Netherlands', continent: 'eu' },
  { code: 'PL', flag: '🇵🇱', name: '폴란드', en: 'Poland', continent: 'eu' },

  // Oceania
  { code: 'AU', flag: '🇦🇺', name: '호주', en: 'Australia', continent: 'oc' },
  { code: 'NZ', flag: '🇳🇿', name: '뉴질랜드', en: 'New Zealand', continent: 'oc' },

  // Middle East
  { code: 'AE', flag: '🇦🇪', name: 'UAE', en: 'United Arab Emirates', continent: 'me' },
  { code: 'SA', flag: '🇸🇦', name: '사우디', en: 'Saudi Arabia', continent: 'me' },

  // South America
  { code: 'BR', flag: '🇧🇷', name: '브라질', en: 'Brazil', continent: 'sa' },
];

export const CONTINENTS: { id: 'all' | Country['continent']; label: string }[] = [
  { id: 'all', label: '전체' },
  { id: 'asia', label: '아시아' },
  { id: 'na', label: '북미' },
  { id: 'eu', label: '유럽' },
  { id: 'oc', label: '오세아니아' },
  { id: 'me', label: '중동' },
  { id: 'sa', label: '남미' },
];

export const getCountryByCode = (code: string | null) =>
  COUNTRIES.find((c) => c.code === code);
