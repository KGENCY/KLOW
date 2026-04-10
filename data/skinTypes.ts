// MBTI 스타일 피부타입 결과 데이터
// K-pop 아이돌 매칭 + 트레잇 바 + 카테고리 추천 (정적 매핑)

export type IdolMatch = {
  name: string;
  group: string;
  image: string;
  why: string;
};

export type Trait = {
  key: string;
  label: string;
  value: number; // 0 ~ 100
  emoji: string;
};

export type SkinTypeProfile = {
  code: '건성' | '지성' | '복합성' | '수부지' | '민감성';
  letterCode: string; // ex) DRY-G, OIL-M ...
  emoji: string;
  title: string; // 한 줄 별명
  tagline: string; // 한 문장 캐치프레이즈
  gradient: string; // tailwind gradient classes
  hero: IdolMatch; // 메인 매칭 아이돌
  sideIdols: { name: string; group: string }[]; // 같은 타입 아이돌들
  traits: Trait[]; // MBTI 트레잇 바
  keywords: string[];
  description: string;
  strengths: string[];
  cautions: string[];
  goodCategories: { id: string; label: string; emoji: string }[];
  avoidCategories: { id: string; label: string; emoji: string }[];
  creatorMatch: { creatorId: string };
};

// 카테고리는 mock.ts 의 product.category 와 자유롭게 매핑됩니다.
export const SKIN_TYPES: Record<string, SkinTypeProfile> = {
  건성: {
    code: '건성',
    letterCode: 'D-G-L',
    emoji: '🌵',
    title: '도자기 수분광 타입',
    tagline: '한 겹 두 겹, 레이어로 완성되는 촉촉 글로우',
    gradient: 'from-[#E0F2FE] via-[#F0F9FF] to-[#FFFFFF]',
    hero: {
      name: '카리나',
      group: 'aespa',
      image:
        'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=800&q=80',
      why: '쫀쫀한 결과 도자기 광택, 속당김 없는 풀-수분 베이스가 닮았어요.',
    },
    sideIdols: [
      { name: '윈터', group: 'aespa' },
      { name: '아이유', group: 'soloist' },
      { name: '뷔', group: 'BTS' },
    ],
    traits: [
      { key: 'moist', label: '수분 갈증', value: 88, emoji: '💧' },
      { key: 'oil', label: '유분', value: 22, emoji: '✨' },
      { key: 'sensitive', label: '예민도', value: 64, emoji: '🌸' },
      { key: 'elastic', label: '탄력', value: 70, emoji: '🫧' },
    ],
    keywords: ['#속당김', '#각질', '#보습러버', '#레이어링', '#광채'],
    description:
      '세안 직후 1분만 지나도 당기는 진성 건성. 유분이 적은 만큼 결이 곱고 도자기처럼 매끈한 게 강점이지만, 수분이 빠지면 잔주름·각질이 빠르게 올라와요. "한 겹씩 천천히" 가 키워드.',
    strengths: ['결이 곱고 모공이 작음', '메이크업이 잘 먹힘', '유분기 없는 청량한 인상'],
    cautions: ['속당김·잔주름', '잦은 각질', '겨울철 붉은기'],
    goodCategories: [
      { id: 'mist', label: '미스트', emoji: '💦' },
      { id: 'serum', label: '히알루론 세럼', emoji: '🧪' },
      { id: 'cream', label: '수분 크림', emoji: '🫧' },
      { id: 'oil', label: '페이스 오일', emoji: '🌿' },
    ],
    avoidCategories: [
      { id: 'matte', label: '강한 매트 제품', emoji: '🚫' },
      { id: 'alcohol', label: '알코올 토너', emoji: '⚠️' },
    ],
    creatorMatch: { creatorId: 'c2' },
  },
  지성: {
    code: '지성',
    letterCode: 'O-S-M',
    emoji: '✨',
    title: '광 폭발 글로우 타입',
    tagline: '유분은 무기, 컨트롤만 잡으면 진짜 광채',
    gradient: 'from-[#FFF7ED] via-[#FFFBEB] to-[#FFFFFF]',
    hero: {
      name: '제니',
      group: 'BLACKPINK',
      image:
        'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=800&q=80',
      why: 'T존 광이 매력 포인트, 자체 발광 글로우 베이스가 닮은꼴이에요.',
    },
    sideIdols: [
      { name: '정국', group: 'BTS' },
      { name: '미연', group: '(여자)아이들' },
      { name: '리사', group: 'BLACKPINK' },
    ],
    traits: [
      { key: 'moist', label: '수분', value: 55, emoji: '💧' },
      { key: 'oil', label: '유분', value: 92, emoji: '✨' },
      { key: 'sensitive', label: '예민도', value: 38, emoji: '🌸' },
      { key: 'elastic', label: '탄력', value: 78, emoji: '🫧' },
    ],
    keywords: ['#T존번들', '#모공', '#피지', '#광채', '#쿨링'],
    description:
      '정오만 지나도 T존이 번들. 그치만 유분 덕에 노화가 느리고 탄력은 강점. 과한 매트화보다 "세미 글로우 + 모공 케어" 조합이 훨씬 잘 맞아요.',
    strengths: ['탄력 있는 베이스', '광 잘 잡힘', '주름이 잘 안 생김'],
    cautions: ['모공 확장', '유분 과다·블랙헤드', '메이크업 들뜸'],
    goodCategories: [
      { id: 'lowph', label: '약산성 클렌저', emoji: '🫧' },
      { id: 'pore', label: '모공 토너', emoji: '🧴' },
      { id: 'gel', label: '겔 크림', emoji: '💎' },
      { id: 'mask', label: '클레이 마스크', emoji: '🪨' },
    ],
    avoidCategories: [
      { id: 'heavy', label: '오일·리치 크림', emoji: '🚫' },
      { id: 'wax', label: '왁스 함유 베이스', emoji: '⚠️' },
    ],
    creatorMatch: { creatorId: 'c1' },
  },
  복합성: {
    code: '복합성',
    letterCode: 'C-B-N',
    emoji: '🧖‍♀️',
    title: '밸런스 큐레이터 타입',
    tagline: 'T존은 번들, U존과 속은 건조 — 균형이 가장 어려운 큐레이터',
    gradient: 'from-[#FCE7F3] via-[#FFF1F2] to-[#FFFFFF]',
    hero: {
      name: '아이유',
      group: 'soloist',
      image:
        'https://images.unsplash.com/photo-1517070208541-6ddc4d3efbcb?w=800&q=80',
      why: 'T존 광 + U존 촉촉의 균형, 어떤 베이스에도 어울리는 만능형이에요.',
    },
    sideIdols: [
      { name: '장원영', group: 'IVE' },
      { name: '민지', group: 'NewJeans' },
      { name: '차은우', group: 'ASTRO' },
    ],
    traits: [
      { key: 'moist', label: '수분', value: 60, emoji: '💧' },
      { key: 'oil', label: '유분', value: 65, emoji: '✨' },
      { key: 'sensitive', label: '예민도', value: 55, emoji: '🌸' },
      { key: 'elastic', label: '탄력', value: 72, emoji: '🫧' },
    ],
    keywords: ['#T존번들', '#U존당김', '#속건조', '#밸런스', '#존별케어'],
    description:
      'T존은 번들, 볼·턱은 당기고 속은 사막처럼 건조한 두 얼굴 피부. "속건조"도 사실 이 타입의 핵심 고민이에요. 한 가지 제품으로 끝낼 수 없고, 부위별로 다른 제품을 쓰는 큐레이션 + 속수분 보강이 키워드.',
    strengths: ['유연한 케어 가능', '계절 적응 빠름', '베이스 메이크업 호환성 좋음'],
    cautions: ['부위별 컨디션 차이', '속당김·잔주름', '계절 환절기 민감'],
    goodCategories: [
      { id: 'barrier', label: '속수분 앰플', emoji: '💧' },
      { id: 'cica', label: '시카·진정 크림', emoji: '🌿' },
      { id: 'spot', label: '존별 스팟 케어', emoji: '🎯' },
      { id: 'toner', label: '약산성 토너', emoji: '🫧' },
    ],
    avoidCategories: [
      { id: 'one', label: '올인원 단일 제품', emoji: '🚫' },
      { id: 'fragrance', label: '강한 향 제품', emoji: '⚠️' },
    ],
    creatorMatch: { creatorId: 'c3' },
  },
  수부지: {
    code: '수부지',
    letterCode: 'D-O-X',
    emoji: '💧',
    title: '겉촉속건 글로우 타입',
    tagline: '겉은 번들, 속은 사막 — 가장 까다로운 컨트롤 마스터',
    gradient: 'from-[#ECFDF5] via-[#F0FDFA] to-[#FFFFFF]',
    hero: {
      name: '장원영',
      group: 'IVE',
      image:
        'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=800&q=80',
      why: '얇고 투명한 광채 + 속수분 가득한 촉촉 베이스. 수부지의 이상향이에요.',
    },
    sideIdols: [
      { name: '카즈하', group: 'LE SSERAFIM' },
      { name: '하니', group: 'NewJeans' },
      { name: '지수', group: 'BLACKPINK' },
    ],
    traits: [
      { key: 'moist', label: '속수분', value: 30, emoji: '💧' },
      { key: 'oil', label: '겉유분', value: 75, emoji: '✨' },
      { key: 'sensitive', label: '예민도', value: 60, emoji: '🌸' },
      { key: 'elastic', label: '탄력', value: 68, emoji: '🫧' },
    ],
    keywords: ['#속건조', '#겉번들', '#수부지', '#속보습', '#장벽케어'],
    description:
      '유분만 보고 지성용 매트 제품을 쓰면 더 망가지는 가장 어려운 타입. 진짜 해법은 "속수분 폭탄 + 겉 유분 컨트롤". 장벽 회복이 1순위예요.',
    strengths: ['관리만 잡히면 결 좋음', '광채 잠재력 큼', '메이크업 지속력'],
    cautions: ['겉번들·속당김', '장벽 손상', '제품 호불호 큼'],
    goodCategories: [
      { id: 'barrier', label: '장벽 앰플', emoji: '🛡️' },
      { id: 'gelmist', label: '겔 미스트', emoji: '💦' },
      { id: 'rebalance', label: '리밸런싱 크림', emoji: '⚖️' },
      { id: 'spicule', label: '니들·스피큘', emoji: '🪡' },
    ],
    avoidCategories: [
      { id: 'matte', label: '강한 매트 베이스', emoji: '🚫' },
      { id: 'thick', label: '무거운 오일 크림', emoji: '⚠️' },
    ],
    creatorMatch: { creatorId: 'c1' },
  },
  민감성: {
    code: '민감성',
    letterCode: 'S-R-C',
    emoji: '🌸',
    title: '시카 진정러 타입',
    tagline: '작은 자극에도 붉어지는 — 장벽이 1순위인 섬세 피부',
    gradient: 'from-[#FFE4E6] via-[#FFF1F2] to-[#FFFFFF]',
    hero: {
      name: '윈터',
      group: 'aespa',
      image:
        'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=800&q=80',
      why: '자극 없는 맑은 결, 은은한 혈색감이 살아있는 진정 베이스가 닮았어요.',
    },
    sideIdols: [
      { name: '조이', group: 'Red Velvet' },
      { name: '쯔위', group: 'TWICE' },
      { name: '뷔', group: 'BTS' },
    ],
    traits: [
      { key: 'moist', label: '수분', value: 58, emoji: '💧' },
      { key: 'oil', label: '유분', value: 40, emoji: '✨' },
      { key: 'sensitive', label: '예민도', value: 92, emoji: '🌸' },
      { key: 'elastic', label: '탄력', value: 66, emoji: '🫧' },
    ],
    keywords: ['#붉은기', '#따가움', '#저자극', '#장벽', '#시카'],
    description:
      '계절·온도·새 제품 하나에도 바로 반응하는 섬세한 피부. 화려한 성분보다 "덜어내는 케어" 가 정답. 장벽 회복과 저자극 루틴이 1순위예요.',
    strengths: ['결이 얇고 투명함', '은은한 혈색감', '미니멀 케어로도 충분'],
    cautions: ['붉은기·따가움', '제품 호불호 큼', '환절기 트러블'],
    goodCategories: [
      { id: 'cica', label: '시카·판테놀', emoji: '🌿' },
      { id: 'barrier', label: '장벽 앰플', emoji: '🛡️' },
      { id: 'mildcleanser', label: '저자극 클렌저', emoji: '🫧' },
      { id: 'mineralspf', label: '무기자차 선크림', emoji: '☀️' },
    ],
    avoidCategories: [
      { id: 'fragrance', label: '강한 향·에센셜오일', emoji: '🚫' },
      { id: 'acid', label: '고농도 산·레티놀', emoji: '⚠️' },
    ],
    creatorMatch: { creatorId: 'c2' },
  },
};

export const getSkinProfile = (code: string | null): SkinTypeProfile =>
  SKIN_TYPES[code ?? '수부지'] ?? SKIN_TYPES['수부지'];
