// Curated country list for KLOW shipping / market personalization.
// Continents: asia | ca | me | eu | na | sa | oc | af
//   asia = 동/동남/남아시아 (East / SE / South Asia)
//   ca   = 중앙아시아 (Central Asia)
//   me   = 중동 (Middle East)
//   eu   = 유럽 (Europe)
//   na   = 북미 (North America)
//   sa   = 남미 (South / Latin America)
//   oc   = 오세아니아 (Oceania)
//   af   = 아프리카 (Africa)

export type Continent = 'asia' | 'ca' | 'me' | 'eu' | 'na' | 'sa' | 'oc' | 'af';

export type Country = {
  code: string;
  flag: string;
  name: string; // Korean
  en: string;   // English (for search)
  continent: Continent;
};

export const COUNTRIES: Country[] = [
  // ── Asia (East / SE / South) ──
  { code: 'KR', flag: '🇰🇷', name: '대한민국', en: 'Korea', continent: 'asia' },
  { code: 'JP', flag: '🇯🇵', name: '일본', en: 'Japan', continent: 'asia' },
  { code: 'CN', flag: '🇨🇳', name: '중국', en: 'China', continent: 'asia' },
  { code: 'TW', flag: '🇹🇼', name: '대만', en: 'Taiwan', continent: 'asia' },
  { code: 'HK', flag: '🇭🇰', name: '홍콩', en: 'Hong Kong', continent: 'asia' },
  { code: 'UZ', flag: '🇺🇿', name: '우즈베키스탄', en: 'Uzbekistan', continent: 'asia' },
  { code: 'MN', flag: '🇲🇳', name: '몽골', en: 'Mongolia', continent: 'asia' },
  { code: 'SG', flag: '🇸🇬', name: '싱가포르', en: 'Singapore', continent: 'asia' },
  { code: 'TH', flag: '🇹🇭', name: '태국', en: 'Thailand', continent: 'asia' },
  { code: 'VN', flag: '🇻🇳', name: '베트남', en: 'Vietnam', continent: 'asia' },
  { code: 'ID', flag: '🇮🇩', name: '인도네시아', en: 'Indonesia', continent: 'asia' },
  { code: 'MY', flag: '🇲🇾', name: '말레이시아', en: 'Malaysia', continent: 'asia' },
  { code: 'PH', flag: '🇵🇭', name: '필리핀', en: 'Philippines', continent: 'asia' },
  { code: 'KZ', flag: '🇰🇿', name: '카자흐스탄', en: 'Kazakhstan', continent: 'asia' },
  { code: 'LA', flag: '🇱🇦', name: '라오스', en: 'Laos', continent: 'asia' },
  { code: 'MM', flag: '🇲🇲', name: '미얀마', en: 'Myanmar', continent: 'asia' },
  { code: 'BN', flag: '🇧🇳', name: '브루나이', en: 'Brunei', continent: 'asia' },
  { code: 'IN', flag: '🇮🇳', name: '인도', en: 'India', continent: 'asia' },
  { code: 'PK', flag: '🇵🇰', name: '파키스탄', en: 'Pakistan', continent: 'asia' },
  { code: 'BD', flag: '🇧🇩', name: '방글라데시', en: 'Bangladesh', continent: 'asia' },
  { code: 'LK', flag: '🇱🇰', name: '스리랑카', en: 'Sri Lanka', continent: 'asia' },
  { code: 'NP', flag: '🇳🇵', name: '네팔', en: 'Nepal', continent: 'asia' },

  // ── Central Asia ──
  { code: 'KZ', flag: '🇰🇿', name: '카자흐스탄', en: 'Kazakhstan', continent: 'ca' },
  { code: 'UZ', flag: '🇺🇿', name: '우즈베키스탄', en: 'Uzbekistan', continent: 'ca' },
  { code: 'KG', flag: '🇰🇬', name: '키르기스스탄', en: 'Kyrgyzstan', continent: 'ca' },
  { code: 'TJ', flag: '🇹🇯', name: '타지키스탄', en: 'Tajikistan', continent: 'ca' },
  { code: 'TM', flag: '🇹🇲', name: '투르크메니스탄', en: 'Turkmenistan', continent: 'ca' },
  { code: 'AZ', flag: '🇦🇿', name: '아제르바이잔', en: 'Azerbaijan', continent: 'ca' },
  { code: 'GE', flag: '🇬🇪', name: '조지아', en: 'Georgia', continent: 'ca' },
  { code: 'AM', flag: '🇦🇲', name: '아르메니아', en: 'Armenia', continent: 'ca' },

  // ── Middle East ──
  { code: 'AE', flag: '🇦🇪', name: 'UAE', en: 'United Arab Emirates', continent: 'me' },
  { code: 'SA', flag: '🇸🇦', name: '사우디아라비아', en: 'Saudi Arabia', continent: 'me' },
  { code: 'QA', flag: '🇶🇦', name: '카타르', en: 'Qatar', continent: 'me' },
  { code: 'KW', flag: '🇰🇼', name: '쿠웨이트', en: 'Kuwait', continent: 'me' },
  { code: 'BH', flag: '🇧🇭', name: '바레인', en: 'Bahrain', continent: 'me' },
  { code: 'OM', flag: '🇴🇲', name: '오만', en: 'Oman', continent: 'me' },
  { code: 'IL', flag: '🇮🇱', name: '이스라엘', en: 'Israel', continent: 'me' },
  { code: 'JO', flag: '🇯🇴', name: '요르단', en: 'Jordan', continent: 'me' },
  { code: 'LB', flag: '🇱🇧', name: '레바논', en: 'Lebanon', continent: 'me' },
  { code: 'TR', flag: '🇹🇷', name: '튀르키예', en: 'Turkey', continent: 'me' },
  { code: 'IR', flag: '🇮🇷', name: '이란', en: 'Iran', continent: 'me' },
  { code: 'IQ', flag: '🇮🇶', name: '이라크', en: 'Iraq', continent: 'me' },

  // ── Europe ──
  { code: 'GB', flag: '🇬🇧', name: '영국', en: 'United Kingdom', continent: 'eu' },
  { code: 'IE', flag: '🇮🇪', name: '아일랜드', en: 'Ireland', continent: 'eu' },
  { code: 'FR', flag: '🇫🇷', name: '프랑스', en: 'France', continent: 'eu' },
  { code: 'DE', flag: '🇩🇪', name: '독일', en: 'Germany', continent: 'eu' },
  { code: 'IT', flag: '🇮🇹', name: '이탈리아', en: 'Italy', continent: 'eu' },
  { code: 'ES', flag: '🇪🇸', name: '스페인', en: 'Spain', continent: 'eu' },
  { code: 'PT', flag: '🇵🇹', name: '포르투갈', en: 'Portugal', continent: 'eu' },
  { code: 'NL', flag: '🇳🇱', name: '네덜란드', en: 'Netherlands', continent: 'eu' },
  { code: 'BE', flag: '🇧🇪', name: '벨기에', en: 'Belgium', continent: 'eu' },
  { code: 'LU', flag: '🇱🇺', name: '룩셈부르크', en: 'Luxembourg', continent: 'eu' },
  { code: 'CH', flag: '🇨🇭', name: '스위스', en: 'Switzerland', continent: 'eu' },
  { code: 'AT', flag: '🇦🇹', name: '오스트리아', en: 'Austria', continent: 'eu' },
  { code: 'SE', flag: '🇸🇪', name: '스웨덴', en: 'Sweden', continent: 'eu' },
  { code: 'NO', flag: '🇳🇴', name: '노르웨이', en: 'Norway', continent: 'eu' },
  { code: 'DK', flag: '🇩🇰', name: '덴마크', en: 'Denmark', continent: 'eu' },
  { code: 'FI', flag: '🇫🇮', name: '핀란드', en: 'Finland', continent: 'eu' },
  { code: 'IS', flag: '🇮🇸', name: '아이슬란드', en: 'Iceland', continent: 'eu' },
  { code: 'PL', flag: '🇵🇱', name: '폴란드', en: 'Poland', continent: 'eu' },
  { code: 'CZ', flag: '🇨🇿', name: '체코', en: 'Czechia', continent: 'eu' },
  { code: 'SK', flag: '🇸🇰', name: '슬로바키아', en: 'Slovakia', continent: 'eu' },
  { code: 'HU', flag: '🇭🇺', name: '헝가리', en: 'Hungary', continent: 'eu' },
  { code: 'RO', flag: '🇷🇴', name: '루마니아', en: 'Romania', continent: 'eu' },
  { code: 'BG', flag: '🇧🇬', name: '불가리아', en: 'Bulgaria', continent: 'eu' },
  { code: 'GR', flag: '🇬🇷', name: '그리스', en: 'Greece', continent: 'eu' },
  { code: 'HR', flag: '🇭🇷', name: '크로아티아', en: 'Croatia', continent: 'eu' },
  { code: 'SI', flag: '🇸🇮', name: '슬로베니아', en: 'Slovenia', continent: 'eu' },
  { code: 'EE', flag: '🇪🇪', name: '에스토니아', en: 'Estonia', continent: 'eu' },
  { code: 'LV', flag: '🇱🇻', name: '라트비아', en: 'Latvia', continent: 'eu' },
  { code: 'LT', flag: '🇱🇹', name: '리투아니아', en: 'Lithuania', continent: 'eu' },
  { code: 'UA', flag: '🇺🇦', name: '우크라이나', en: 'Ukraine', continent: 'eu' },
  { code: 'RU', flag: '🇷🇺', name: '러시아', en: 'Russia', continent: 'eu' },
  { code: 'BY', flag: '🇧🇾', name: '벨라루스', en: 'Belarus', continent: 'eu' },

  // ── North America ──
  { code: 'US', flag: '🇺🇸', name: '미국', en: 'United States', continent: 'na' },
  { code: 'CA', flag: '🇨🇦', name: '캐나다', en: 'Canada', continent: 'na' },
  { code: 'MX', flag: '🇲🇽', name: '멕시코', en: 'Mexico', continent: 'na' },

  // ── South / Latin America ──
  { code: 'BR', flag: '🇧🇷', name: '브라질', en: 'Brazil', continent: 'sa' },
  { code: 'AR', flag: '🇦🇷', name: '아르헨티나', en: 'Argentina', continent: 'sa' },
  { code: 'CL', flag: '🇨🇱', name: '칠레', en: 'Chile', continent: 'sa' },
  { code: 'CO', flag: '🇨🇴', name: '콜롬비아', en: 'Colombia', continent: 'sa' },
  { code: 'PE', flag: '🇵🇪', name: '페루', en: 'Peru', continent: 'sa' },
  { code: 'UY', flag: '🇺🇾', name: '우루과이', en: 'Uruguay', continent: 'sa' },
  { code: 'EC', flag: '🇪🇨', name: '에콰도르', en: 'Ecuador', continent: 'sa' },

  // ── Oceania ──
  { code: 'AU', flag: '🇦🇺', name: '호주', en: 'Australia', continent: 'oc' },
  { code: 'NZ', flag: '🇳🇿', name: '뉴질랜드', en: 'New Zealand', continent: 'oc' },
  { code: 'FJ', flag: '🇫🇯', name: '피지', en: 'Fiji', continent: 'oc' },

  // ── Africa ──
  { code: 'ZA', flag: '🇿🇦', name: '남아공', en: 'South Africa', continent: 'af' },
  { code: 'EG', flag: '🇪🇬', name: '이집트', en: 'Egypt', continent: 'af' },
  { code: 'MA', flag: '🇲🇦', name: '모로코', en: 'Morocco', continent: 'af' },
  { code: 'NG', flag: '🇳🇬', name: '나이지리아', en: 'Nigeria', continent: 'af' },
  { code: 'KE', flag: '🇰🇪', name: '케냐', en: 'Kenya', continent: 'af' },
  { code: 'ET', flag: '🇪🇹', name: '에티오피아', en: 'Ethiopia', continent: 'af' },
  { code: 'TN', flag: '🇹🇳', name: '튀니지', en: 'Tunisia', continent: 'af' },
  { code: 'GH', flag: '🇬🇭', name: '가나', en: 'Ghana', continent: 'af' },
];

export const CONTINENT_LABEL: Record<Continent, string> = {
  asia: '아시아',
  ca: '중앙아시아 · 코카서스',
  me: '중동',
  eu: '유럽',
  na: '북미',
  sa: '중남미',
  oc: '오세아니아',
  af: '아프리카',
};

// Render order in the grouped list
export const CONTINENT_ORDER: Continent[] = [
  'asia',
  'ca',
  'me',
  'eu',
  'na',
  'sa',
  'oc',
  'af',
];

// Top K-beauty markets shown as quick chips
export const POPULAR_COUNTRY_CODES = [
  'KR',
  'JP',
  'US',
  'CN',
  'VN',
  'TH',
  'SG',
  'KZ',
];

export const getCountryByCode = (code: string | null) =>
  COUNTRIES.find((c) => c.code === code);
