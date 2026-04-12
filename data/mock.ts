// Mock data for KLOW MVP
// Real K-beauty product data + curated Unsplash imagery

export type Product = {
  id: string;
  step: number;
  category: string;
  brand: string;
  name: string;
  image: string;
  price: number;
  salePrice: number;
  discount: number;
  tip: string;
  isLoss?: boolean;
  isHero?: boolean;
  sourceUrl?: string;
  // ── PDP / FOMO 확장 필드 ─────────────────
  stockLeft: number;
  viewersNow: number;
  totalSold: number;
  rating: number;
  reviewCount: number;
  videoClipUrl: string | null;
  detailImages: string[];
  ingredients: string;
  howToUse: string;
  volume: string;
  // ── Discover 확장 필드 ─────────────────
  categoryKey?: ProductCategoryKey;
  recommendedFor?: string[];
  concerns?: string[];
  // ── 성분 분석 필드 ─────────────────
  keyIngredients?: KeyIngredient[];
  purposeBreakdown?: PurposeBreakdown[];
  skinTypeMatch?: SkinTypeMatchEntry[];
};

export type KeyIngredient = {
  name: string;
  nameEn: string;
  effect: { ko: string; en?: string; th?: string };
  forSkinTypes: string[];
  purpose: string;
};

export type PurposeBreakdown = {
  purpose: string;
  purposeEn: string;
  count: number;
};

export type SkinTypeMatchEntry = {
  skinType: string;
  good: number;
  bad: number;
};

export type ProductCategoryKey =
  | 'cleanser'
  | 'toner'
  | 'serum'
  | 'cream'
  | 'mist'
  | 'suncream'
  | 'mask'
  | 'etc';

export type TimeOfDay = 'morning' | 'evening' | 'weekend';

export type Routine = {
  id: string;
  title: string;
  subtitle: string;
  timeOfDay: TimeOfDay;
  products: string[];
  thumbnailImage: string;
  bundlePrice: number;
  originalTotal: number;
  savedAmount: number;
  savedPercent: number;
  description: string;
};

export type Creator = {
  id: string;
  name: string;
  handle: string;
  skinType: string;
  matchTags: string[];
  profileImage: string;
  heroImage: string;
  story: string;
  routineTitle: string;
  routine: string[];
  followers: string;
  match: number;
  isReal?: boolean;
  // ── 확장 필드 ─────────────────
  country: string; // ISO country code (KR, US, ...)
  instagram: string;
  tiktok: string;
  heroVideoUrl: string;
  routines: Routine[];
};

export type Review = {
  id: string;
  productId: string;
  userName: string;
  userSkinType: string;
  rating: number;
  date: string;
  content: string;
  images: string[];
  helpful: number;
};

// ─────────────────────────────────────────────────────────
// 닥터오아시스랩 — 실제 자사몰 제품 (c1 지우 루틴)
// ─────────────────────────────────────────────────────────
export const droasislabProducts: Product[] = [
  {
    id: 'dol1',
    step: 1,
    category: '미스트',
    brand: 'Dr. OASIS LAB',
    name: '슈퍼겐 트리플 글로우 겔 미스트 100ml',
    image:
      'https://ecimg.cafe24img.com/pg1627b17501560001/ogmarketing/web/product/medium/20260303/012434ee677a9388a15b69538cbcd408.png',
    price: 20,
    salePrice: 17,
    discount: 15,
    tip: '결 정리 + 수분 장벽용. 메이크업 위에도 뿌려요. 뿌리면 광이 한 톤 올라와요.',
    isLoss: false,
    sourceUrl:
      'https://droasislab.com/product/new-슈퍼겐-트리플-글로우-겔-미스트-100ml/26/',
    stockLeft: 47,
    viewersNow: 184,
    totalSold: 2840,
    rating: 4.8,
    reviewCount: 312,
    videoClipUrl:
      'https://videos.pexels.com/video-files/8764858/8764858-uhd_1440_2560_25fps.mp4',
    detailImages: [
      'https://ecimg.cafe24img.com/pg1627b17501560001/ogmarketing/web/product/medium/20260303/012434ee677a9388a15b69538cbcd408.png',
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=1200&q=80',
      'https://images.unsplash.com/photo-1556228720-da4e85bc6c63?w=1200&q=80',
    ],
    ingredients:
      '정제수, 글리세린, 나이아신아마이드, 부틸렌글라이콜, 판테놀, 트레할로스, 알란토인, 마데카소사이드',
    howToUse:
      '세안 후 토너 단계에서 얼굴 전체에 20cm 거리에서 가볍게 분사하세요. 메이크업 위에도 사용 가능.',
    volume: '100ml',
    categoryKey: 'mist',
    recommendedFor: ['수부지', '건성', '복합성'],
    concerns: ['hydration', 'soothing'],
    keyIngredients: [
      { name: '나이아신아마이드', nameEn: 'Niacinamide', effect: { ko: '피부 톤 개선, 피부 장벽 강화', en: 'Brightens skin tone, strengthens barrier', th: 'ปรับสีผิว เสริมผิวแข็งแรง' }, forSkinTypes: ['지성', '복합성', '수부지'], purpose: '피부 보호' },
      { name: '판테놀', nameEn: 'Panthenol', effect: { ko: '진정 및 보습, 피부 장벽 회복', en: 'Soothes & hydrates, repairs barrier', th: 'สงบผิว ให้ความชุ่มชื้น' }, forSkinTypes: ['민감성', '건성', '수부지'], purpose: '수렴 진정' },
      { name: '트레할로스', nameEn: 'Trehalose', effect: { ko: '강력한 수분 보유력, 건조 방지', en: 'Powerful moisture retention', th: 'กักเก็บความชุ่มชื้นสูง' }, forSkinTypes: ['건성', '수부지'], purpose: '피부 보습' },
      { name: '마데카소사이드', nameEn: 'Madecassoside', effect: { ko: '피부 재생 촉진, 진정 효과', en: 'Promotes skin regeneration, calming', th: 'ส่งเสริมการฟื้นฟูผิว' }, forSkinTypes: ['민감성', '복합성'], purpose: '수렴 진정' },
    ],
    purposeBreakdown: [
      { purpose: '피부 보습', purposeEn: 'Hydration', count: 27 },
      { purpose: '피부 보호', purposeEn: 'Protection', count: 3 },
      { purpose: '수렴 진정', purposeEn: 'Soothing', count: 1 },
      { purpose: '수분 증발 차단', purposeEn: 'Moisture Lock', count: 0 },
      { purpose: '각질 제거', purposeEn: 'Exfoliation', count: 0 },
    ],
    skinTypeMatch: [
      { skinType: '지성', good: 1, bad: 0 },
      { skinType: '건성', good: 4, bad: 0 },
      { skinType: '민감성', good: 1, bad: 0 },
      { skinType: '수부지', good: 3, bad: 0 },
      { skinType: '복합성', good: 2, bad: 0 },
    ],
  },
  {
    id: 'dol2',
    step: 2,
    category: '니들 세럼',
    brand: 'Dr. OASIS LAB',
    name: '슈퍼겐 트리플 스피큘 앰플',
    image:
      'https://ecimg.cafe24img.com/pg1627b17501560001/ogmarketing/web/product/medium/20260304/6563a98e6fd36ae30390c75640d0826f.jpg',
    price: 36,
    salePrice: 36,
    discount: 0,
    tip: '이 루틴의 심장. 스피큘이 각질층을 톡톡 자극해서 흡수율이 확 달라져요. 처음엔 이틀에 한 번부터.',
    isLoss: false,
    isHero: true,
    sourceUrl: 'https://droasislab.com/product/슈퍼겐-트리플-스피큘-앰플/11/',
    stockLeft: 8,
    viewersNow: 247,
    totalSold: 5120,
    rating: 4.9,
    reviewCount: 681,
    videoClipUrl:
      'https://videos.pexels.com/video-files/4612138/4612138-hd_1080_1920_25fps.mp4',
    detailImages: [
      'https://ecimg.cafe24img.com/pg1627b17501560001/ogmarketing/web/product/medium/20260304/6563a98e6fd36ae30390c75640d0826f.jpg',
      'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=1200&q=80',
      'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=1200&q=80',
    ],
    ingredients:
      '정제수, 부틸렌글라이콜, 글리세린, 펩타이드 콤플렉스, 스피큘, 마데카소사이드, 히알루론산, 나이아신아마이드, 판테놀',
    howToUse:
      '미스트 단계 후 2~3방울을 손바닥에 덜어 얼굴 전체에 부드럽게 펴 발라주세요. 처음엔 이틀에 한 번부터 시작.',
    volume: '30ml',
    categoryKey: 'serum',
    recommendedFor: ['수부지', '복합성'],
    concerns: ['elasticity', 'wrinkle'],
    keyIngredients: [
      { name: '스피큘', nameEn: 'Spicule', effect: { ko: '각질층 자극으로 흡수율 극대화', en: 'Micro-needling for max absorption', th: 'เพิ่มการดูดซึมสูงสุด' }, forSkinTypes: ['수부지', '복합성', '지성'], purpose: '각질 제거' },
      { name: '펩타이드 콤플렉스', nameEn: 'Peptide Complex', effect: { ko: '콜라겐 생성 촉진, 탄력 개선', en: 'Boosts collagen, improves elasticity', th: 'กระตุ้นคอลลาเจน เพิ่มความยืดหยุ่น' }, forSkinTypes: ['건성', '복합성'], purpose: '피부 보호' },
      { name: '히알루론산', nameEn: 'Hyaluronic Acid', effect: { ko: '깊은 보습, 수분 공급', en: 'Deep hydration, moisture supply', th: 'ให้ความชุ่มชื้นล้ำลึก' }, forSkinTypes: ['건성', '수부지', '민감성'], purpose: '피부 보습' },
      { name: '나이아신아마이드', nameEn: 'Niacinamide', effect: { ko: '피부 톤 균일화, 모공 축소', en: 'Evens tone, minimizes pores', th: 'ปรับสีผิวสม่ำเสมอ กระชับรูขุมขน' }, forSkinTypes: ['지성', '복합성', '수부지'], purpose: '피부 보호' },
    ],
    purposeBreakdown: [
      { purpose: '피부 보습', purposeEn: 'Hydration', count: 18 },
      { purpose: '피부 보호', purposeEn: 'Protection', count: 8 },
      { purpose: '각질 제거', purposeEn: 'Exfoliation', count: 4 },
      { purpose: '수렴 진정', purposeEn: 'Soothing', count: 2 },
      { purpose: '탄력 개선', purposeEn: 'Elasticity', count: 3 },
    ],
    skinTypeMatch: [
      { skinType: '지성', good: 2, bad: 0 },
      { skinType: '건성', good: 2, bad: 1 },
      { skinType: '민감성', good: 1, bad: 1 },
      { skinType: '수부지', good: 4, bad: 0 },
      { skinType: '복합성', good: 3, bad: 0 },
    ],
  },
  {
    id: 'dol3',
    step: 3,
    category: '진정 크림',
    brand: 'Dr. OASIS LAB',
    name: '[NEW] 슈퍼겐 트리플 리밸런싱 크림 50g',
    image:
      'https://ecimg.cafe24img.com/pg1627b17501560001/ogmarketing/web/product/medium/20260303/9d80a6f819d0811afc62e104bed94a89.png',
    price: 40,
    salePrice: 34,
    discount: 15,
    tip: '앰플 자극 후 덮어주는 마무리 크림. 아침엔 얇게, 밤엔 듬뿍. 다음 날 유수분 밸런스가 달라요.',
    isLoss: false,
    sourceUrl:
      'https://droasislab.com/product/new-슈퍼겐-트리플-리밸런싱-크림-50g/25/',
    stockLeft: 24,
    viewersNow: 156,
    totalSold: 1980,
    rating: 4.7,
    reviewCount: 234,
    videoClipUrl:
      'https://videos.pexels.com/video-files/8801062/8801062-hd_1080_1920_25fps.mp4',
    detailImages: [
      'https://ecimg.cafe24img.com/pg1627b17501560001/ogmarketing/web/product/medium/20260303/9d80a6f819d0811afc62e104bed94a89.png',
      'https://images.unsplash.com/photo-1556228841-a3f6c9e72353?w=1200&q=80',
      'https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=1200&q=80',
    ],
    ingredients:
      '정제수, 글리세린, 카프릴릭/카프릭트라이글리세라이드, 스쿠알란, 시어버터, 세라마이드 NP, 콜레스테롤, 판테놀',
    howToUse:
      '앰플 흡수 후 적당량을 손에 덜어 얼굴 전체에 부드럽게 발라주세요. 아침엔 얇게, 저녁엔 듬뿍.',
    volume: '50g',
    categoryKey: 'cream',
    recommendedFor: ['수부지', '건성'],
    concerns: ['hydration', 'soothing'],
    keyIngredients: [
      { name: '세라마이드 NP', nameEn: 'Ceramide NP', effect: { ko: '피부 장벽 강화, 수분 증발 차단', en: 'Strengthens barrier, locks moisture', th: 'เสริมผิวแข็งแรง กันการระเหยน้ำ' }, forSkinTypes: ['건성', '민감성', '수부지'], purpose: '피부 보호' },
      { name: '스쿠알란', nameEn: 'Squalane', effect: { ko: '가볍고 깊은 보습, 유수분 밸런스', en: 'Lightweight deep moisture, oil-water balance', th: 'ให้ความชุ่มชื้นเบาสบาย' }, forSkinTypes: ['건성', '수부지', '복합성'], purpose: '피부 보습' },
      { name: '시어버터', nameEn: 'Shea Butter', effect: { ko: '풍부한 영양 공급, 건조 방지', en: 'Rich nourishment, prevents dryness', th: 'บำรุงผิวอย่างล้ำลึก' }, forSkinTypes: ['건성', '수부지'], purpose: '피부 보습' },
      { name: '판테놀', nameEn: 'Panthenol', effect: { ko: '진정 및 장벽 회복', en: 'Calming & barrier repair', th: 'สงบผิว ซ่อมแซมผิว' }, forSkinTypes: ['민감성', '건성'], purpose: '수렴 진정' },
    ],
    purposeBreakdown: [
      { purpose: '피부 보습', purposeEn: 'Hydration', count: 22 },
      { purpose: '피부 보호', purposeEn: 'Protection', count: 5 },
      { purpose: '수렴 진정', purposeEn: 'Soothing', count: 3 },
      { purpose: '수분 증발 차단', purposeEn: 'Moisture Lock', count: 2 },
      { purpose: '각질 제거', purposeEn: 'Exfoliation', count: 0 },
    ],
    skinTypeMatch: [
      { skinType: '지성', good: 0, bad: 2 },
      { skinType: '건성', good: 5, bad: 0 },
      { skinType: '민감성', good: 2, bad: 0 },
      { skinType: '수부지', good: 4, bad: 0 },
      { skinType: '복합성', good: 1, bad: 1 },
    ],
  },
];

export const droasislabBundle = {
  title: '닥터오아시스랩 홈에스테틱 3스텝 루틴',
  products: ['dol1', 'dol2', 'dol3'],
  originalTotal: 96,
  individualSaleTotal: 87,
  bundlePrice: 76,
  bundleLabel: '루틴 세트가',
  savedAmount: 20,
  savedPercent: 21,
  sourceUrl:
    'https://droasislab.com/product/세트할인-슈퍼겐-트리플-자생-케어-3종/22/',
};

// ─────────────────────────────────────────────────────────
// 더미 K-뷰티 제품 (c2 하늘, c3 서연 루틴)
// ─────────────────────────────────────────────────────────
const stub = (
  partial: Omit<
    Product,
    | 'stockLeft'
    | 'viewersNow'
    | 'totalSold'
    | 'rating'
    | 'reviewCount'
    | 'videoClipUrl'
    | 'detailImages'
    | 'ingredients'
    | 'howToUse'
    | 'volume'
  > & {
    stockLeft: number;
    viewersNow: number;
    totalSold: number;
    rating: number;
    reviewCount: number;
    videoClipUrl?: string | null;
    detailImages?: string[];
    ingredients?: string;
    howToUse?: string;
    volume?: string;
  },
): Product => ({
  videoClipUrl: null,
  detailImages: [partial.image],
  ingredients: '정제수, 글리세린, 부틸렌글라이콜, 판테놀, 알란토인',
  howToUse: '적당량을 손에 덜어 얼굴 전체에 부드럽게 발라주세요.',
  keyIngredients: [
    { name: '글리세린', nameEn: 'Glycerin', effect: { ko: '피부 수분 공급, 보습막 형성', en: 'Moisturizes, forms hydration layer', th: 'ให้ความชุ่มชื้น' }, forSkinTypes: ['건성', '수부지'], purpose: '피부 보습' },
    { name: '판테놀', nameEn: 'Panthenol', effect: { ko: '진정 및 보습, 피부 장벽 회복', en: 'Soothes & hydrates, repairs barrier', th: 'สงบผิว ให้ความชุ่มชื้น' }, forSkinTypes: ['민감성', '건성', '수부지'], purpose: '수렴 진정' },
    { name: '알란토인', nameEn: 'Allantoin', effect: { ko: '자극 완화, 피부 보호', en: 'Relieves irritation, protects skin', th: 'บรรเทาอาการระคายเคือง' }, forSkinTypes: ['민감성', '복합성'], purpose: '피부 보호' },
  ],
  purposeBreakdown: [
    { purpose: '피부 보습', purposeEn: 'Hydration', count: 12 },
    { purpose: '수렴 진정', purposeEn: 'Soothing', count: 3 },
    { purpose: '피부 보호', purposeEn: 'Protection', count: 2 },
    { purpose: '각질 제거', purposeEn: 'Exfoliation', count: 0 },
    { purpose: '수분 증발 차단', purposeEn: 'Moisture Lock', count: 0 },
  ],
  skinTypeMatch: [
    { skinType: '지성', good: 1, bad: 0 },
    { skinType: '건성', good: 3, bad: 0 },
    { skinType: '민감성', good: 2, bad: 0 },
    { skinType: '수부지', good: 2, bad: 0 },
    { skinType: '복합성', good: 1, bad: 0 },
  ],
  volume: '100ml',
  ...partial,
});

export const dummyProducts: Product[] = [
  stub({
    id: 'p4',
    step: 1,
    category: '클렌징 폼',
    brand: 'ROUND LAB',
    name: '라운드랩 1025 독도 클렌저',
    image:
      'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&q=80',
    price: 10,
    salePrice: 8,
    discount: 20,
    tip: '미네랄 풍부한 독도 해수 베이스. 세안 후에도 안 당겨요.',
    stockLeft: 62,
    viewersNow: 98,
    totalSold: 4210,
    rating: 4.6,
    reviewCount: 421,
    detailImages: [
      'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=1200&q=80',
      'https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=1200&q=80',
    ],
    volume: '150ml',
    categoryKey: 'cleanser',
    recommendedFor: ['건성', '복합성'],
    concerns: ['hydration'],
    keyIngredients: [
      { name: '독도 해양 미네랄', nameEn: 'Dokdo Deep Sea Water', effect: { ko: '미네랄 풍부한 수분 공급', en: 'Mineral-rich hydration', th: 'ให้ความชุ่มชื้นจากแร่ธาตุ' }, forSkinTypes: ['건성', '수부지', '복합성'], purpose: '피부 보습' },
      { name: '히알루론산', nameEn: 'Hyaluronic Acid', effect: { ko: '세안 후 수분 유지', en: 'Retains moisture after cleansing', th: 'รักษาความชุ่มชื้นหลังล้างหน้า' }, forSkinTypes: ['건성', '수부지'], purpose: '피부 보습' },
      { name: '판테놀', nameEn: 'Panthenol', effect: { ko: '진정, 세안 후 당김 방지', en: 'Calms, prevents tightness', th: 'สงบผิว ป้องกันผิวตึง' }, forSkinTypes: ['민감성', '건성'], purpose: '수렴 진정' },
    ],
    purposeBreakdown: [
      { purpose: '피부 보습', purposeEn: 'Hydration', count: 15 },
      { purpose: '수렴 진정', purposeEn: 'Soothing', count: 4 },
      { purpose: '피부 보호', purposeEn: 'Protection', count: 2 },
      { purpose: '각질 제거', purposeEn: 'Exfoliation', count: 1 },
      { purpose: '수분 증발 차단', purposeEn: 'Moisture Lock', count: 0 },
    ],
    skinTypeMatch: [
      { skinType: '지성', good: 1, bad: 0 },
      { skinType: '건성', good: 4, bad: 0 },
      { skinType: '민감성', good: 2, bad: 0 },
      { skinType: '수부지', good: 2, bad: 0 },
      { skinType: '복합성', good: 3, bad: 0 },
    ],
  }),
  stub({
    id: 'p5',
    step: 2,
    category: '히알루론 토너',
    brand: 'TORRIDEN',
    name: '토리든 다이브인 저분자 히알루론산 토너',
    image:
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80',
    price: 20,
    salePrice: 0.99,
    discount: 95,
    tip: '5종 히알루론산이 속까지. 이 루틴 구매 시 $0.99 특가!',
    isLoss: true,
    stockLeft: 9,
    viewersNow: 312,
    totalSold: 8740,
    rating: 4.8,
    reviewCount: 1204,
    videoClipUrl:
      'https://videos.pexels.com/video-files/8801062/8801062-hd_1080_1920_25fps.mp4',
    volume: '300ml',
    categoryKey: 'toner',
    recommendedFor: ['건성', '수부지', '복합성'],
    concerns: ['hydration'],
    keyIngredients: [
      { name: '5종 히알루론산', nameEn: '5-Layer Hyaluronic Acid', effect: { ko: '분자 크기별 보습, 속부터 촉촉', en: 'Multi-layer hydration from within', th: 'ให้ความชุ่มชื้นหลายชั้น' }, forSkinTypes: ['건성', '수부지', '복합성'], purpose: '피부 보습' },
      { name: '판테놀', nameEn: 'Panthenol', effect: { ko: '수분 장벽 강화, 진정', en: 'Strengthens moisture barrier', th: 'เสริมเกราะผิว' }, forSkinTypes: ['민감성', '건성'], purpose: '수렴 진정' },
      { name: '알란토인', nameEn: 'Allantoin', effect: { ko: '자극 완화, 피부 컨디셔닝', en: 'Soothes irritation', th: 'บรรเทาอาการระคาย' }, forSkinTypes: ['민감성', '복합성'], purpose: '피부 보호' },
    ],
    purposeBreakdown: [
      { purpose: '피부 보습', purposeEn: 'Hydration', count: 24 },
      { purpose: '수렴 진정', purposeEn: 'Soothing', count: 3 },
      { purpose: '피부 보호', purposeEn: 'Protection', count: 2 },
      { purpose: '수분 증발 차단', purposeEn: 'Moisture Lock', count: 1 },
      { purpose: '각질 제거', purposeEn: 'Exfoliation', count: 0 },
    ],
    skinTypeMatch: [
      { skinType: '지성', good: 0, bad: 1 },
      { skinType: '건성', good: 5, bad: 0 },
      { skinType: '민감성', good: 2, bad: 0 },
      { skinType: '수부지', good: 4, bad: 0 },
      { skinType: '복합성', good: 3, bad: 0 },
    ],
  }),
  stub({
    id: 'p6',
    step: 3,
    category: '수분 크림',
    brand: 'ISNTREE',
    name: '이즌트리 히알루론산 모이스트 크림',
    image:
      'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=800&q=80',
    price: 20,
    salePrice: 15,
    discount: 25,
    tip: '겔 타입이라 답답함 없이 흡수돼요. 속당김 잡는 마무리.',
    stockLeft: 28,
    viewersNow: 142,
    totalSold: 3210,
    rating: 4.7,
    reviewCount: 389,
    volume: '100ml',
    categoryKey: 'cream',
    recommendedFor: ['건성', '수부지'],
    concerns: ['hydration'],
  }),
  stub({
    id: 'p7',
    step: 1,
    category: '약산성 클렌저',
    brand: 'COSRX',
    name: '코스알엑스 로우 pH 굿모닝 젤 클렌저',
    image:
      'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=800&q=80',
    price: 10,
    salePrice: 7,
    discount: 30,
    tip: '약산성이라 트러블 피부에 자극 없어요. 거품 조밀.',
    stockLeft: 51,
    viewersNow: 88,
    totalSold: 6120,
    rating: 4.5,
    reviewCount: 802,
    volume: '150ml',
    categoryKey: 'cleanser',
    recommendedFor: ['지성', '복합성', '수부지'],
    concerns: ['acne', 'pore'],
    keyIngredients: [
      { name: '티트리 오일', nameEn: 'Tea Tree Oil', effect: { ko: '항균·항염, 트러블 진정', en: 'Antibacterial, calms breakouts', th: 'ต้านเชื้อแบคทีเรีย สงบสิว' }, forSkinTypes: ['지성', '복합성'], purpose: '피부 보호' },
      { name: 'BHA (살리실산)', nameEn: 'BHA (Salicylic Acid)', effect: { ko: '모공 속 노폐물 제거, 각질 케어', en: 'Unclogs pores, exfoliates', th: 'ทำความสะอาดรูขุมขน' }, forSkinTypes: ['지성', '복합성', '수부지'], purpose: '각질 제거' },
      { name: '글리세린', nameEn: 'Glycerin', effect: { ko: '세안 후 수분 보충', en: 'Hydrates after cleansing', th: 'เติมน้ำหลังล้างหน้า' }, forSkinTypes: ['건성', '수부지'], purpose: '피부 보습' },
    ],
    purposeBreakdown: [
      { purpose: '피부 보호', purposeEn: 'Protection', count: 8 },
      { purpose: '각질 제거', purposeEn: 'Exfoliation', count: 6 },
      { purpose: '피부 보습', purposeEn: 'Hydration', count: 4 },
      { purpose: '수렴 진정', purposeEn: 'Soothing', count: 2 },
      { purpose: '수분 증발 차단', purposeEn: 'Moisture Lock', count: 0 },
    ],
    skinTypeMatch: [
      { skinType: '지성', good: 4, bad: 0 },
      { skinType: '건성', good: 1, bad: 2 },
      { skinType: '민감성', good: 0, bad: 2 },
      { skinType: '수부지', good: 2, bad: 0 },
      { skinType: '복합성', good: 3, bad: 0 },
    ],
  }),
  stub({
    id: 'p8',
    step: 2,
    category: '진정 세럼',
    brand: 'SKIN1004',
    name: '스킨천사 마다가스카르 센텔라 앰플',
    image:
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800&q=80',
    price: 25,
    salePrice: 0.99,
    discount: 96,
    tip: '센텔라 100% 추출. 트러블 올라오는 날 도장 발라요. $0.99 특가!',
    isLoss: true,
    stockLeft: 6,
    viewersNow: 287,
    totalSold: 9870,
    rating: 4.9,
    reviewCount: 1521,
    videoClipUrl: null,
    volume: '100ml',
    categoryKey: 'serum',
    recommendedFor: ['복합성', '지성'],
    concerns: ['acne', 'soothing'],
    keyIngredients: [
      { name: '센텔라 아시아티카', nameEn: 'Centella Asiatica', effect: { ko: '진정·재생, 트러블 흔적 케어', en: 'Soothes, repairs, fades marks', th: 'สงบผิว ฟื้นฟู ลดรอย' }, forSkinTypes: ['민감성', '복합성', '지성'], purpose: '수렴 진정' },
      { name: '마데카소사이드', nameEn: 'Madecassoside', effect: { ko: '피부 재생, 상처 회복 촉진', en: 'Promotes skin regeneration', th: 'ส่งเสริมการฟื้นฟูผิว' }, forSkinTypes: ['민감성', '복합성'], purpose: '수렴 진정' },
      { name: '아시아틱산', nameEn: 'Asiatic Acid', effect: { ko: '콜라겐 합성 촉진, 탄력 개선', en: 'Boosts collagen synthesis', th: 'กระตุ้นการสร้างคอลลาเจน' }, forSkinTypes: ['복합성', '건성'], purpose: '피부 보호' },
    ],
    purposeBreakdown: [
      { purpose: '수렴 진정', purposeEn: 'Soothing', count: 18 },
      { purpose: '피부 보호', purposeEn: 'Protection', count: 6 },
      { purpose: '피부 보습', purposeEn: 'Hydration', count: 4 },
      { purpose: '각질 제거', purposeEn: 'Exfoliation', count: 0 },
      { purpose: '수분 증발 차단', purposeEn: 'Moisture Lock', count: 0 },
    ],
    skinTypeMatch: [
      { skinType: '지성', good: 3, bad: 0 },
      { skinType: '건성', good: 1, bad: 0 },
      { skinType: '민감성', good: 4, bad: 0 },
      { skinType: '수부지', good: 2, bad: 0 },
      { skinType: '복합성', good: 3, bad: 0 },
    ],
  }),
  stub({
    id: 'p9',
    step: 3,
    category: '시카 크림',
    brand: 'MEDIHEAL',
    name: '메디힐 마다가스카르 시카 카밍 크림',
    image:
      'https://images.unsplash.com/photo-1556228841-a3f6c9e72353?w=800&q=80',
    price: 18,
    salePrice: 14,
    discount: 22,
    tip: 'T존엔 얇게, U존엔 듬뿍. 유수분 밸런스 잡아줘요.',
    stockLeft: 33,
    viewersNow: 121,
    totalSold: 2510,
    rating: 4.6,
    reviewCount: 287,
    volume: '70g',
    categoryKey: 'cream',
    recommendedFor: ['복합성', '건성'],
    concerns: ['soothing', 'acne'],
  }),
  stub({
    id: 'p10',
    step: 4,
    category: '나이트 마스크',
    brand: 'LANEIGE',
    name: '라네즈 워터 슬리핑 마스크',
    image:
      'https://images.unsplash.com/photo-1631730486572-226d1f595b68?w=800&q=80',
    price: 25,
    salePrice: 20,
    discount: 20,
    tip: '자기 전 마무리. 다음 날 아침 결이 살아있어요.',
    stockLeft: 19,
    viewersNow: 167,
    totalSold: 4320,
    rating: 4.8,
    reviewCount: 612,
    volume: '70ml',
    categoryKey: 'mask',
    recommendedFor: ['건성', '수부지'],
    concerns: ['hydration'],
  }),
  stub({
    id: 'p11',
    step: 4,
    category: '필링 패드',
    brand: 'COSRX',
    name: '코스알엑스 원스텝 모이스처 업 패드',
    image:
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800&q=80',
    price: 20,
    salePrice: 16,
    discount: 20,
    tip: '주 2회 각질 정리. 부드러운 결로 리셋.',
    stockLeft: 41,
    viewersNow: 76,
    totalSold: 1820,
    rating: 4.5,
    reviewCount: 198,
    volume: '70매',
    categoryKey: 'mask',
    recommendedFor: ['복합성', '지성'],
    concerns: ['pore', 'dead_skin'],
  }),
  stub({
    id: 'p12',
    step: 5,
    category: '핸드크림',
    brand: "ROUND LAB",
    name: '라운드랩 자작나무 수분 핸드크림',
    image:
      'https://images.unsplash.com/photo-1631730359585-38a4935cbec4?w=800&q=80',
    price: 12,
    salePrice: 9,
    discount: 25,
    tip: '끈적임 없이 흡수 빠른 데일리 핸드크림. 향이 은은해요.',
    stockLeft: 88,
    viewersNow: 54,
    totalSold: 2310,
    rating: 4.7,
    reviewCount: 332,
    volume: '50ml',
    categoryKey: 'etc',
    recommendedFor: ['건성', '복합성'],
    concerns: ['hydration'],
  }),
  stub({
    id: 'p13',
    step: 5,
    category: '샴푸',
    brand: 'AROMATICA',
    name: '아로마티카 로즈마리 스칼프 스케일링 샴푸',
    image:
      'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=800&q=80',
    price: 22,
    salePrice: 17,
    discount: 23,
    tip: '두피 쿨링감과 청량한 로즈마리향. 비건 포뮬러.',
    stockLeft: 47,
    viewersNow: 73,
    totalSold: 4180,
    rating: 4.6,
    reviewCount: 524,
    volume: '400ml',
    categoryKey: 'etc',
    recommendedFor: ['지성', '복합성'],
    concerns: ['soothing'],
  }),
  stub({
    id: 'p14',
    step: 5,
    category: '바디로션',
    brand: 'ILLIYOON',
    name: '일리윤 세라마이드 아토 집중 로션',
    image:
      'https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?w=800&q=80',
    price: 18,
    salePrice: 14,
    discount: 22,
    tip: '세라마이드 9종 함유. 가려움 잡아주는 보습 로션.',
    stockLeft: 62,
    viewersNow: 91,
    totalSold: 5210,
    rating: 4.8,
    reviewCount: 678,
    volume: '528ml',
    categoryKey: 'etc',
    recommendedFor: ['건성', '민감성'],
    concerns: ['hydration', 'soothing'],
  }),
  stub({
    id: 'p15',
    step: 5,
    category: '립밤',
    brand: 'LANEIGE',
    name: '라네즈 립 슬리핑 마스크',
    image:
      'https://images.unsplash.com/photo-1599733589046-8ddc5e1d7afb?w=800&q=80',
    price: 24,
    salePrice: 19,
    discount: 21,
    tip: '자기 전 듬뿍. 다음 날 입술 결이 매끈해져요.',
    stockLeft: 35,
    viewersNow: 142,
    totalSold: 6890,
    rating: 4.9,
    reviewCount: 1102,
    volume: '20g',
    categoryKey: 'etc',
    recommendedFor: ['건성', '수부지'],
    concerns: ['hydration'],
  }),
];

export const products: Product[] = [...droasislabProducts, ...dummyProducts];

// ─────────────────────────────────────────────────────────
// 크리에이터
// ─────────────────────────────────────────────────────────
export const creators: Creator[] = [
  {
    id: 'c1',
    name: '지우',
    handle: '@jiwoo.skin',
    skinType: '수부지',
    matchTags: ['#수부지', '#모공고민', '#21호'],
    profileImage:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&q=80',
    heroImage:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1200&q=80',
    story:
      '지성인데 속은 건조한 수부지 피부 3년차. 광고 없이 제가 진짜 정착한 아침 루틴만 골랐어요. 닥터오아시스랩 슈퍼겐 트리플 라인으로 결까지 정리됐어요.',
    routineTitle: '번들거림 없이 촉촉한 아침 7분 루틴',
    routine: ['dol1', 'dol2', 'dol3'],
    followers: '12.4만',
    match: 96,
    isReal: true,
    country: 'KR',
    instagram: 'https://instagram.com/jiwoo.skin',
    tiktok: 'https://tiktok.com/@jiwoo.skin',
    heroVideoUrl:
      'https://videos.pexels.com/video-files/8764858/8764858-uhd_1440_2560_25fps.mp4',
    routines: [
      {
        id: 'c1-r1',
        title: '번들거림 없이 촉촉한 아침 7분 루틴',
        subtitle: '출근 전 빠른 루틴',
        timeOfDay: 'morning',
        products: ['dol1', 'dol2', 'dol3'],
        thumbnailImage:
          'https://ecimg.cafe24img.com/pg1627b17501560001/ogmarketing/web/product/medium/20260303/012434ee677a9388a15b69538cbcd408.png',
        bundlePrice: 76,
        originalTotal: 96,
        savedAmount: 20,
        savedPercent: 21,
        description:
          '피부과 관리 끊고 홈케어로 정착한 조합. 미스트 → 앰플 → 크림.',
      },
      {
        id: 'c1-r2',
        title: '저녁 집중 케어 루틴',
        subtitle: '자기 전 10분 투자',
        timeOfDay: 'evening',
        products: ['dol2', 'dol3', 'p10'],
        thumbnailImage:
          'https://images.unsplash.com/photo-1631730486572-226d1f595b68?w=800&q=80',
        bundlePrice: 86,
        originalTotal: 101,
        savedAmount: 15,
        savedPercent: 15,
        description: '앰플 두 번, 크림 두껍게. 다음 날 아침이 다릅니다.',
      },
      {
        id: 'c1-r3',
        title: '주말 스페셜 홈에스테틱',
        subtitle: '일요일 저녁 30분',
        timeOfDay: 'weekend',
        products: ['dol1', 'dol2', 'dol3', 'p11'],
        thumbnailImage:
          'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800&q=80',
        bundlePrice: 94,
        originalTotal: 116,
        savedAmount: 22,
        savedPercent: 19,
        description: '필링 패드로 결 리셋 후 풀 코스. 일주일 컨디션 차이 큼.',
      },
    ],
  },
  {
    id: 'c2',
    name: '하늘',
    handle: '@haneul_glow',
    skinType: '건성',
    matchTags: ['#건성', '#탄력', '#속당김'],
    profileImage:
      'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=800&q=80',
    heroImage:
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1200&q=80',
    story:
      '세안만 해도 당기는 극건성. 히알루론산 층층이 쌓는 저만의 "도장 레이어링" 공개할게요.',
    routineTitle: '속당김 잡는 수분 레이어링 루틴',
    routine: ['p4', 'p5', 'p6'],
    followers: '8.7만',
    match: 91,
    country: 'KR',
    instagram: 'https://instagram.com/haneul_glow',
    tiktok: 'https://tiktok.com/@haneul_glow',
    heroVideoUrl:
      'https://videos.pexels.com/video-files/4612138/4612138-hd_1080_1920_25fps.mp4',
    routines: [
      {
        id: 'c2-r1',
        title: '속당김 잡는 수분 레이어링 루틴',
        subtitle: '출근 전 수분 충전',
        timeOfDay: 'morning',
        products: ['p4', 'p5', 'p6'],
        thumbnailImage:
          'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80',
        bundlePrice: 25,
        originalTotal: 50,
        savedAmount: 25,
        savedPercent: 50,
        description: '도장 레이어링 3단계. 토너를 손바닥 가득 두 번 더.',
      },
      {
        id: 'c2-r2',
        title: '저녁 진정 보습 루틴',
        subtitle: '하루 마무리 5분',
        timeOfDay: 'evening',
        products: ['p4', 'p5', 'p10'],
        thumbnailImage:
          'https://images.unsplash.com/photo-1631730486572-226d1f595b68?w=800&q=80',
        bundlePrice: 30,
        originalTotal: 55,
        savedAmount: 25,
        savedPercent: 45,
        description: '슬리핑 마스크로 밀봉. 다음 날 결이 살아 있어요.',
      },
    ],
  },
  {
    id: 'c3',
    name: '서연',
    handle: '@seoyeon.daily',
    skinType: '복합성',
    matchTags: ['#복합성', '#트러블', '#진정'],
    profileImage:
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&q=80',
    heroImage:
      'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=1200&q=80',
    story:
      '볼은 건조하고 T존은 번들, 주기적으로 올라오는 트러블까지. 진정 + 유수분 밸런스 루틴이에요.',
    routineTitle: '트러블 진정 & 유수분 밸런스 루틴',
    routine: ['p7', 'p8', 'p9'],
    followers: '15.2만',
    match: 88,
    country: 'KR',
    instagram: 'https://instagram.com/seoyeon.daily',
    tiktok: 'https://tiktok.com/@seoyeon.daily',
    heroVideoUrl:
      'https://videos.pexels.com/video-files/8801062/8801062-hd_1080_1920_25fps.mp4',
    routines: [
      {
        id: 'c3-r1',
        title: '트러블 진정 아침 루틴',
        subtitle: '출근 전 진정 케어',
        timeOfDay: 'morning',
        products: ['p7', 'p8', 'p9'],
        thumbnailImage:
          'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=800&q=80',
        bundlePrice: 22,
        originalTotal: 53,
        savedAmount: 31,
        savedPercent: 58,
        description: '센텔라 100% 도장. 트러블 올라온 날 필수.',
      },
      {
        id: 'c3-r2',
        title: '저녁 집중 진정 루틴',
        subtitle: '자기 전 10분',
        timeOfDay: 'evening',
        products: ['p7', 'p8', 'p9', 'p10'],
        thumbnailImage:
          'https://images.unsplash.com/photo-1556228841-a3f6c9e72353?w=800&q=80',
        bundlePrice: 40,
        originalTotal: 78,
        savedAmount: 38,
        savedPercent: 49,
        description: '시카 크림 + 슬리핑 마스크 콤보. 다음 날 가라앉아요.',
      },
      {
        id: 'c3-r3',
        title: '주말 각질 리셋 루틴',
        subtitle: '토요일 저녁 20분',
        timeOfDay: 'weekend',
        products: ['p7', 'p11', 'p8', 'p9'],
        thumbnailImage:
          'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800&q=80',
        bundlePrice: 45,
        originalTotal: 73,
        savedAmount: 28,
        savedPercent: 38,
        description: '필링 패드 후 진정 풀세트. 일주일 컨디션 차이.',
      },
    ],
  },
];

export const getProductById = (id: string): Product | undefined =>
  products.find((p) => p.id === id);

/** 유저 피부타입 + 상품 기반 추천. skinType 우선, 없으면 상품 기반 fallback */
export const getRelatedProducts = (
  productId: string,
  skinType?: string | null,
  limit = 6,
): Product[] => {
  const base = getProductById(productId);
  if (!base) return [];
  const scored = products
    .filter((p) => p.id !== productId)
    .map((p) => {
      let score = 0;
      // 유저 피부타입 매치 +3
      if (skinType && p.recommendedFor?.includes(skinType)) score += 3;
      // 같은 피부타입 추천이면 +2
      if (p.recommendedFor && base.recommendedFor) {
        score += p.recommendedFor.filter((s) => base.recommendedFor!.includes(s)).length * 2;
      }
      // 같은 고민이면 +1
      if (p.concerns && base.concerns) {
        score += p.concerns.filter((c) => base.concerns!.includes(c)).length;
      }
      // 다른 카테고리면 +1 (세트 느낌)
      if (p.categoryKey && p.categoryKey !== base.categoryKey) score += 1;
      return { product: p, score };
    })
    .sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.product);
};

export const getCreatorById = (id: string): Creator | undefined =>
  creators.find((c) => c.id === id);

// ─────────────────────────────────────────────────────────
// 리뷰
// ─────────────────────────────────────────────────────────
export const reviews: Review[] = [
  {
    id: 'rv1',
    productId: 'dol2',
    userName: '수연님',
    userSkinType: '수부지',
    rating: 5,
    date: '2026.03.28',
    content:
      '스피큘이 처음엔 좀 따가웠는데 일주일 쓰니까 탄력이 확 살아났어요. 재구매합니다.',
    images: [
      'https://images.unsplash.com/photo-1556228720-da4e85bc6c63?w=600&q=80',
    ],
    helpful: 47,
  },
  {
    id: 'rv2',
    productId: 'dol2',
    userName: '민지',
    userSkinType: '건성',
    rating: 5,
    date: '2026.03.21',
    content:
      '건성인데 자극 없이 흡수가 빨라요. 모공이 많이 줄었고 결이 매끈해진 게 보여요.',
    images: [],
    helpful: 32,
  },
  {
    id: 'rv3',
    productId: 'dol2',
    userName: '하영',
    userSkinType: '복합성',
    rating: 4,
    date: '2026.03.14',
    content:
      'T존만 좀 따끔거렸지만 확실히 흡수율이 다른 앰플과 달라요. 적응되니까 매일 써요.',
    images: [],
    helpful: 21,
  },
  {
    id: 'rv4',
    productId: 'dol2',
    userName: '지연',
    userSkinType: '지성',
    rating: 5,
    date: '2026.03.05',
    content:
      '유분기 잡으면서 속건조도 잡혀요. 끈적임 없는 게 진짜 신기. 가격은 있지만 만족.',
    images: [
      'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=600&q=80',
    ],
    helpful: 58,
  },
  {
    id: 'rv5',
    productId: 'dol1',
    userName: '예나',
    userSkinType: '수부지',
    rating: 5,
    date: '2026.03.30',
    content:
      '미스트인데 광이 진짜 한 톤 올라와요. 메이크업 위에도 부담 없어서 데일리템.',
    images: [],
    helpful: 41,
  },
  {
    id: 'rv6',
    productId: 'dol1',
    userName: '소민',
    userSkinType: '건성',
    rating: 4,
    date: '2026.03.22',
    content: '겔 미스트라 분사력이 좀 약하지만 보습감은 만족. 휴대용으로 좋아요.',
    images: [],
    helpful: 19,
  },
  {
    id: 'rv7',
    productId: 'dol1',
    userName: '윤아',
    userSkinType: '복합성',
    rating: 5,
    date: '2026.03.10',
    content: '결 정리에 진심인 사람들 다 써봐요. 진짜 한 톤 살아납니다.',
    images: [],
    helpful: 27,
  },
  {
    id: 'rv8',
    productId: 'dol3',
    userName: '서윤',
    userSkinType: '건성',
    rating: 5,
    date: '2026.03.27',
    content:
      '아침엔 얇게, 밤엔 듬뿍 발라요. 다음 날 유수분 밸런스가 진짜 다릅니다.',
    images: [],
    helpful: 36,
  },
  {
    id: 'rv9',
    productId: 'dol3',
    userName: '나연',
    userSkinType: '복합성',
    rating: 5,
    date: '2026.03.18',
    content: '앰플 흡수 후 덮어주면 진정감이 좋아요. 무겁지 않은 게 장점.',
    images: [],
    helpful: 24,
  },
  {
    id: 'rv10',
    productId: 'dol3',
    userName: '채원',
    userSkinType: '지성',
    rating: 4,
    date: '2026.03.06',
    content: '지성도 부담 없이 쓸 수 있어요. 여름엔 살짝 무거울 수도.',
    images: [],
    helpful: 15,
  },
  {
    id: 'rv11',
    productId: 'p5',
    userName: '하늘',
    userSkinType: '건성',
    rating: 5,
    date: '2026.03.29',
    content: '5종 히알루론산 진짜 속까지 채워줘요. 도장 레이어링 필수템.',
    images: [],
    helpful: 52,
  },
  {
    id: 'rv12',
    productId: 'p5',
    userName: '예린',
    userSkinType: '수부지',
    rating: 4,
    date: '2026.03.20',
    content: '끈적임 없고 빠르게 스며들어요. 가성비 좋은 토너.',
    images: [],
    helpful: 28,
  },
  {
    id: 'rv13',
    productId: 'p8',
    userName: '서연',
    userSkinType: '복합성',
    rating: 5,
    date: '2026.03.31',
    content: '트러블 올라온 날 도장 발라요. 다음 날 정말 가라앉아 있어요.',
    images: [],
    helpful: 67,
  },
  {
    id: 'rv14',
    productId: 'p8',
    userName: '지원',
    userSkinType: '지성',
    rating: 5,
    date: '2026.03.23',
    content: '센텔라 100% 진정력 짱이에요. $0.99 특가일 때 무조건 사세요.',
    images: [],
    helpful: 44,
  },
];

export const getReviewsByProduct = (productId: string): Review[] =>
  reviews.filter((r) => r.productId === productId);

export const getCreatorByProduct = (productId: string): Creator | undefined =>
  creators.find((c) =>
    c.routines.some((r) => r.products.includes(productId)),
  );

export const getRoutineById = (
  creator: Creator,
  routineId?: string,
): Routine | undefined =>
  routineId
    ? creator.routines.find((r) => r.id === routineId)
    : creator.routines.find((r) => r.timeOfDay === 'morning') ??
      creator.routines[0];

// ─────────────────────────────────────────────────────────
// 브랜드
// ─────────────────────────────────────────────────────────
export type Brand = {
  id: string;
  name: string;
  initial: string;
  tagline: string;
};

// ─────────────────────────────────────────────────────────
// Videos (숏폼 피드용)
//   * 실제 영상 재생은 하지 않고 썸네일 + 재생 표시만 사용.
// ─────────────────────────────────────────────────────────
export type VideoTheme =
  | 'acne'
  | 'whitening'
  | 'brightening'
  | 'antiaging'
  | 'glow'
  | 'hydration'
  | 'pore';

export type Video = {
  id: string;
  creatorId: string;
  title: string;
  description?: string;
  thumbnailUrl: string;
  videoUrl: string; // 표시용 메타데이터(렌더링에는 사용 안 함)
  durationSec: number;
  views: number;
  likes: number;
  productIds: string[];
  themes: VideoTheme[];
  forSkinTypes: string[];
  // 크리에이터 프로필 그리드 타일에 노출되는 "이 영상의 상황/컨셉" 카피.
  // 제품 하나의 브랜드 훅이 되는 짧은 문구(예: "오일리한 게 싫은 여드름 지성에게").
  concept?: {
    hook: { ko: string; en?: string; th?: string };
  };
};

export const videos: Video[] = [
  {
    id: 'v1',
    creatorId: 'c1',
    title: '광 한 톤 올리는 모닝 미스트 루틴',
    description: '메이크업 위에도 OK. 결 정리부터 광까지.',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=900&q=80',
    videoUrl:
      'https://videos.pexels.com/video-files/8764858/8764858-uhd_1440_2560_25fps.mp4',
    durationSec: 38,
    views: 184000,
    likes: 12400,
    productIds: ['dol1', 'dol2', 'dol3'],
    themes: ['glow', 'hydration', 'brightening'],
    forSkinTypes: ['수부지', '복합성'],
    concept: {
      hook: {
        ko: '속당김에 지친\n수부지 아침',
        en: 'Mornings for\ntight-but-oily skin',
        th: 'เช้าของผิวผสมขาดน้ำ',
      },
    },
  },
  {
    id: 'v2',
    creatorId: 'c2',
    title: '극건성 도장 레이어링 전 vs 후',
    description: '히알루론 토너를 손바닥에 두 번. 속당김 끝.',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=900&q=80',
    videoUrl:
      'https://videos.pexels.com/video-files/4612138/4612138-hd_1080_1920_25fps.mp4',
    durationSec: 52,
    views: 211000,
    likes: 18900,
    productIds: ['p4', 'p5', 'p6'],
    themes: ['hydration', 'glow'],
    forSkinTypes: ['건성', '수부지'],
    concept: {
      hook: {
        ko: '속당김 심한\n극건성 구원',
        en: 'Rescue for\nparched dry skin',
        th: 'ช่วยผิวแห้งจัด',
      },
    },
  },
  {
    id: 'v3',
    creatorId: 'c3',
    title: '트러블 도장 진정 루틴 60초',
    description: '센텔라 100% 앰플로 다음 날 가라앉는 마법.',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=900&q=80',
    videoUrl:
      'https://videos.pexels.com/video-files/8801062/8801062-hd_1080_1920_25fps.mp4',
    durationSec: 47,
    views: 305000,
    likes: 28100,
    productIds: ['p7', 'p8', 'p9'],
    themes: ['acne'],
    forSkinTypes: ['복합성', '지성'],
    concept: {
      hook: {
        ko: '트러블 도장\n진정 60초',
        en: 'Calm angry\nbreakouts fast',
        th: 'ลดสิวใน 60 วิ',
      },
    },
  },
  {
    id: 'v4',
    creatorId: 'c1',
    title: '저녁 집중 케어 — 앰플 더블 레이어',
    description: '앰플 두 번, 크림 듬뿍. 다음 날 컨디션 비교.',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=900&q=80',
    videoUrl:
      'https://videos.pexels.com/video-files/8801062/8801062-hd_1080_1920_25fps.mp4',
    durationSec: 64,
    views: 92000,
    likes: 7800,
    productIds: ['dol2', 'dol3', 'p10'],
    themes: ['glow', 'hydration', 'antiaging'],
    forSkinTypes: ['수부지'],
    concept: {
      hook: {
        ko: '밤새 컨디션\n확 끌어올리는',
        en: 'Overnight\nskin rescue',
        th: 'ฟื้นผิวข้ามคืน',
      },
    },
  },
  {
    id: 'v5',
    creatorId: 'c3',
    title: '주말 각질 리셋 + 진정 풀세트',
    description: '필링 패드 → 시카 앰플. 일주일 컨디션이 바뀜.',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=900&q=80',
    videoUrl:
      'https://videos.pexels.com/video-files/4612138/4612138-hd_1080_1920_25fps.mp4',
    durationSec: 71,
    views: 142000,
    likes: 11200,
    productIds: ['p11', 'p8', 'p9'],
    themes: ['pore', 'acne'],
    forSkinTypes: ['복합성'],
    concept: {
      hook: {
        ko: '주말 각질\n리셋 풀세트',
        en: 'Weekend\nexfoliation reset',
        th: 'รีเซ็ตขี้ไคลสุดสัปดาห์',
      },
    },
  },
  {
    id: 'v6',
    creatorId: 'c2',
    title: '슬리핑 마스크로 하루 마무리',
    description: '도포 → 마사지 → 밀봉. 다음 날 결이 살아 있음.',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1631730486572-226d1f595b68?w=900&q=80',
    videoUrl:
      'https://videos.pexels.com/video-files/8764858/8764858-uhd_1440_2560_25fps.mp4',
    durationSec: 33,
    views: 88000,
    likes: 6900,
    productIds: ['p10', 'p5'],
    themes: ['hydration', 'glow', 'antiaging'],
    forSkinTypes: ['건성', '수부지'],
    concept: {
      hook: {
        ko: '다음 날 결이\n살아나는 슬리핑',
        en: 'Wake up with\nlive-looking skin',
        th: 'ตื่นมาผิวฟื้นตัว',
      },
    },
  },
  {
    id: 'v7',
    creatorId: 'c1',
    title: '미백 루틴 첫 주 후기',
    description: '나이아신아마이드 + 비타민C. 톤 차이 인증.',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1556228720-da4e85bc6c63?w=900&q=80',
    videoUrl:
      'https://videos.pexels.com/video-files/8801062/8801062-hd_1080_1920_25fps.mp4',
    durationSec: 56,
    views: 121000,
    likes: 9500,
    productIds: ['dol2', 'dol1'],
    themes: ['whitening', 'brightening', 'glow'],
    forSkinTypes: ['수부지', '건성'],
    concept: {
      hook: {
        ko: '톤 확 밝아지는\n미백 첫 주',
        en: 'Brighter tone in\nthe first week',
        th: 'ผิวสว่างในสัปดาห์แรก',
      },
    },
  },
];

export const getVideoById = (id: string): Video | undefined =>
  videos.find((v) => v.id === id);

export const getProductsByVideo = (videoId: string): Product[] => {
  const v = getVideoById(videoId);
  if (!v) return [];
  return v.productIds
    .map((pid) => getProductById(pid))
    .filter((p): p is Product => !!p);
};

export const getVideosByProduct = (productId: string): Video[] =>
  videos.filter((v) => v.productIds.includes(productId));

export const getVideosByCreator = (creatorId: string): Video[] =>
  videos.filter((v) => v.creatorId === creatorId);

export const getVideosByTheme = (theme: VideoTheme): Video[] =>
  videos.filter((v) => v.themes.includes(theme));

export const getRecommendedVideos = (skinType: string): Video[] =>
  videos
    .filter((v) => v.forSkinTypes.includes(skinType))
    .sort((a, b) => b.likes - a.likes);

export const getTrendingVideos = (): Video[] =>
  [...videos].sort((a, b) => b.views - a.views);

export const getCelebsCountByProduct = (productId: string): number => {
  const creatorIds = new Set<string>();
  // 비디오에 등장한 크리에이터
  videos
    .filter((v) => v.productIds.includes(productId))
    .forEach((v) => creatorIds.add(v.creatorId));
  // 루틴에 포함한 크리에이터
  creators.forEach((c) => {
    if (c.routines.some((r) => r.products.includes(productId))) {
      creatorIds.add(c.id);
    }
  });
  // 시그널을 살짝 부풀려서 사회적 증거로 보이게
  return creatorIds.size === 0 ? 0 : creatorIds.size + 9;
};

// Feed top hashtags — aligned to onboarding "어떤 케어가 필요해요?" concerns
// so the answer in the test pre-selects the matching pill on the feed.
export const FEED_THEMES: {
  id: VideoTheme;
  label: string;
  concernId: string;
}[] = [
  { id: 'hydration', label: '깊은 수분 충전', concernId: 'hydration' },
  { id: 'acne', label: '진정·민감 케어', concernId: 'soothing' },
  { id: 'brightening', label: '브라이트닝·톤업', concernId: 'brightening' },
  { id: 'antiaging', label: '탄력·안티에이징', concernId: 'anti-aging' },
  { id: 'pore', label: '모공·피지 컨트롤', concernId: 'pore' },
];

export const brands: Brand[] = [
  {
    id: 'dol',
    name: 'Dr. OASIS LAB',
    initial: 'DOL',
    tagline: 'Home Esthetic Cosmetic',
  },
  {
    id: 'anua',
    name: 'ANUA',
    initial: 'ANUA',
    tagline: '어성초 진정 케어',
  },
  {
    id: 'torriden',
    name: 'TORRIDEN',
    initial: 'TRD',
    tagline: '5D 히알루론산',
  },
  {
    id: 'numbuzin',
    name: 'NUMBUZIN',
    initial: 'NUM',
    tagline: '번호로 풀어내는 스킨케어',
  },
];
