// ── Result data for the Discover quiz ─────────────────────
// Separated from explore-data.ts for readability.
// Contains: RESULT_COPY, AGE_COPY, KEY_INGREDIENTS,
//           AGE_GROUP_LABEL, CROSSSELL_COPY, CROSSSELL_PRODUCTS

import type { Translatable } from '../../lib/i18n';
import type { AgeGroup } from '../../lib/klowUserState';
import type {
  ResultTypeKey,
  ResultCopy,
  CrosssellCopyItem,
  CrosssellProduct,
} from './explore-data';

// ── Age group labels ────────────────────────────────────────

export const AGE_GROUP_LABEL: Record<AgeGroup, Translatable> = {
  teen: { ko: '10대', en: 'Teens' },
  twenties: { ko: '20대', en: '20s' },
  thirties: { ko: '30대', en: '30s' },
  forties: { ko: '40대 이상', en: '40s+' },
};

// ── Age-specific advice per result type ─────────────────────

export const AGE_COPY: Record<ResultTypeKey, Record<AgeGroup, Translatable>> = {
  사막의공주: {
    teen: { ko: '10대 피부는 수분 공급만 잘 해줘도 확 달라져', en: 'In your teens, consistent hydration alone changes everything' },
    twenties: { ko: '20대 속건조는 지금 잡아야 나이 들어서 편해', en: 'Fixing inner dryness in your 20s pays off forever' },
    thirties: { ko: '30대부터는 수분이랑 영양을 같이 챙겨야 해', en: 'From your 30s, pair hydration with nourishment' },
    forties: { ko: '40대 이상은 수분 잠금이 핵심이야, 오일까지 함께', en: 'In your 40s+, locking moisture in — with oil — is key' },
  },
  글로우천사: {
    teen: { ko: '10대 지성은 과도한 세안이 오히려 피지를 늘려', en: 'Teen oily skin: over-washing makes it worse' },
    twenties: { ko: '20대 번들거림은 수분 부족이 원인인 경우가 많아', en: '20s shine is often a sign of dehydration' },
    thirties: { ko: '30대는 피지 잡으면서 노화도 같이 신경 써야 해', en: 'In your 30s, control oil while easing into anti-aging' },
    forties: { ko: '40대는 피지보다 모공 케어에 더 집중해야 할 때야', en: 'In your 40s, pore care matters more than sebum control' },
  },
  유리꽃장미: {
    teen: { ko: '10대 민감성은 최대한 단순하게, 자극 없이가 답이야', en: 'Teen sensitive skin needs the simplest, gentlest routine' },
    twenties: { ko: '20대 민감성은 장벽 강화가 근본적인 해결책이야', en: '20s sensitivity: strengthening the barrier is the real fix' },
    thirties: { ko: '30대는 진정하면서 초기 노화도 같이 잡아야 해', en: 'In your 30s, soothe while catching early aging signs' },
    forties: { ko: '40대는 얇아진 피부 장벽부터 다시 채워야 해', en: 'In your 40s, rebuild the thinning barrier first' },
  },
  새벽이슬천사: {
    teen: { ko: '10대 장벽 붕괴는 잘못된 세안 습관이 원인일 수 있어', en: 'Teen barrier damage often traces back to wrong cleansing habits' },
    twenties: { ko: '20대는 지금 장벽 회복에만 집중하면 금방 나아져', en: 'In your 20s, focus only on barrier repair — it bounces back fast' },
    thirties: { ko: '30대 장벽 붕괴는 회복하면서 영양도 같이 줘야 해', en: 'In your 30s, repair the barrier and nourish at once' },
    forties: { ko: '40대는 장벽 회복과 탄력 케어를 동시에 해야 해', en: 'In your 40s, repair and firming have to happen together' },
  },
  오아시스공주: {
    teen: { ko: '10대는 수분 레이어링 습관만 잡아도 피부가 달라져', en: 'Just learning to layer hydration changes teen skin fast' },
    twenties: { ko: '20대 수분 중독형은 수분 잠금 마지막 단계가 핵심이야', en: 'A proper lock-in step is the secret for 20s moisture junkies' },
    thirties: { ko: '30대는 수분 잠금에 콜라겐까지 더해줄 때야', en: 'In your 30s, add collagen on top of the moisture lock' },
    forties: { ko: '40대는 수분이랑 유분을 같이 채워줘야 촉촉함이 유지돼', en: 'In your 40s, moisture and oils together keep dewiness lasting' },
  },
  달빛요정: {
    teen: { ko: '10대에 탄력 케어라니, 나중에 진짜 감사하게 될 거야', en: 'Firming care as a teen — your future self will thank you' },
    twenties: { ko: '20대부터 탄력 관리 시작하면 30대가 완전히 달라져', en: 'Starting in your 20s completely changes your 30s' },
    thirties: { ko: '30대는 지금이 탄력 케어 골든타임이야, 지금 시작해', en: "Your 30s are firming's golden hour — start now" },
    forties: { ko: '40대는 집중 리프팅 케어가 필요한 시점이야', en: 'Your 40s call for focused lifting care' },
  },
};

// ── Key ingredients per result type × age group ─────────────

export const KEY_INGREDIENTS: Record<ResultTypeKey, Record<AgeGroup, Translatable[]>> = {
  사막의공주: {
    teen: [{ ko: '히알루론산', en: 'Hyaluronic Acid' }, { ko: '세라마이드', en: 'Ceramide' }, { ko: '알로에베라', en: 'Aloe Vera' }],
    twenties: [{ ko: '히알루론산', en: 'Hyaluronic Acid' }, { ko: '판테놀', en: 'Panthenol' }, { ko: '글리세린', en: 'Glycerin' }],
    thirties: [{ ko: '히알루론산', en: 'Hyaluronic Acid' }, { ko: '펩타이드', en: 'Peptide' }, { ko: '나이아신아마이드', en: 'Niacinamide' }],
    forties: [{ ko: '히알루론산', en: 'Hyaluronic Acid' }, { ko: '콜라겐', en: 'Collagen' }, { ko: '스쿠알란', en: 'Squalane' }],
  },
  글로우천사: {
    teen: [{ ko: '살리실산', en: 'Salicylic Acid' }, { ko: '티트리', en: 'Tea Tree' }, { ko: '나이아신아마이드', en: 'Niacinamide' }],
    twenties: [{ ko: 'BHA', en: 'BHA' }, { ko: 'AHA', en: 'AHA' }, { ko: '나이아신아마이드', en: 'Niacinamide' }],
    thirties: [{ ko: '나이아신아마이드', en: 'Niacinamide' }, { ko: '레티놀', en: 'Retinol' }, { ko: 'AHA', en: 'AHA' }],
    forties: [{ ko: '나이아신아마이드', en: 'Niacinamide' }, { ko: '레티놀', en: 'Retinol' }, { ko: '펩타이드', en: 'Peptide' }],
  },
  유리꽃장미: {
    teen: [{ ko: '센텔라', en: 'Centella' }, { ko: '판테놀', en: 'Panthenol' }, { ko: '알로에베라', en: 'Aloe Vera' }],
    twenties: [{ ko: '센텔라', en: 'Centella' }, { ko: '마데카소사이드', en: 'Madecassoside' }, { ko: '베타글루칸', en: 'Beta-glucan' }],
    thirties: [{ ko: '센텔라', en: 'Centella' }, { ko: '펩타이드', en: 'Peptide' }, { ko: '아줄렌', en: 'Azulene' }],
    forties: [{ ko: '센텔라', en: 'Centella' }, { ko: '세라마이드', en: 'Ceramide' }, { ko: '스쿠알란', en: 'Squalane' }],
  },
  새벽이슬천사: {
    teen: [{ ko: '세라마이드', en: 'Ceramide' }, { ko: '판테놀', en: 'Panthenol' }, { ko: '마데카소사이드', en: 'Madecassoside' }],
    twenties: [{ ko: '세라마이드', en: 'Ceramide' }, { ko: '콜레스테롤', en: 'Cholesterol' }, { ko: '베타글루칸', en: 'Beta-glucan' }],
    thirties: [{ ko: '세라마이드', en: 'Ceramide' }, { ko: '펩타이드', en: 'Peptide' }, { ko: '나이아신아마이드', en: 'Niacinamide' }],
    forties: [{ ko: '세라마이드', en: 'Ceramide' }, { ko: '레티놀', en: 'Retinol' }, { ko: '스쿠알란', en: 'Squalane' }],
  },
  오아시스공주: {
    teen: [{ ko: '히알루론산', en: 'Hyaluronic Acid' }, { ko: '글리세린', en: 'Glycerin' }, { ko: '알란토인', en: 'Allantoin' }],
    twenties: [{ ko: '히알루론산', en: 'Hyaluronic Acid' }, { ko: '판테놀', en: 'Panthenol' }, { ko: '폴리글루타민산', en: 'Polyglutamic Acid' }],
    thirties: [{ ko: '히알루론산', en: 'Hyaluronic Acid' }, { ko: '펩타이드', en: 'Peptide' }, { ko: '마린콜라겐', en: 'Marine Collagen' }],
    forties: [{ ko: '히알루론산', en: 'Hyaluronic Acid' }, { ko: '콜라겐', en: 'Collagen' }, { ko: '스쿠알란', en: 'Squalane' }],
  },
  달빛요정: {
    teen: [{ ko: '나이아신아마이드', en: 'Niacinamide' }, { ko: '비타민C', en: 'Vitamin C' }, { ko: '펩타이드', en: 'Peptide' }],
    twenties: [{ ko: '레티놀', en: 'Retinol' }, { ko: '비타민C', en: 'Vitamin C' }, { ko: '펩타이드', en: 'Peptide' }],
    thirties: [{ ko: '레티놀', en: 'Retinol' }, { ko: '콜라겐', en: 'Collagen' }, { ko: 'EGF', en: 'EGF' }],
    forties: [{ ko: '레티놀', en: 'Retinol' }, { ko: '콜라겐', en: 'Collagen' }, { ko: '엘라스틴', en: 'Elastin' }],
  },
};

// ── Result copy (main result cards) ─────────────────────────

const TH: Translatable = { ko: '태국', en: 'Thailand' };
const KZ: Translatable = { ko: '카자흐스탄', en: 'Kazakhstan' };
const VN: Translatable = { ko: '베트남', en: 'Vietnam' };
const JP: Translatable = { ko: '일본', en: 'Japan' };

export const RESULT_COPY: Record<ResultTypeKey, ResultCopy> = {
  사막의공주: {
    emoji: '💧',
    name: { ko: '수분 밸런스 키퍼', en: 'Water Balance Keeper' },
    headline: { ko: '스킨케어를 다 발랐는데도 당김이 남는 느낌, 익숙하신가요?', en: 'Your skin feels tight even after skincare — does this sound familiar?' },
    copy: [
      { ko: '답변에서 속이 건조한 패턴이 보여요.', en: 'Your answers suggest a pattern of dryness beneath the surface.' },
      { ko: '세안 직후나 제품을 발라도 금세 당김이 올라올 수 있어요.', en: 'You might notice tightness shortly after cleansing or finishing a routine.' },
      { ko: '수분을 붙잡아두는 힘이 약할 때 흔히 이렇게 나타나곤 해요.', en: 'This often shows up when skin loses water faster than it holds onto it.' },
      { ko: '두껍게 덮기보다 속까지 스미는 수분을 챙기는 게 도움이 되곤 해요.', en: 'Hydration that settles in tends to help more than heavy layering.' },
      { ko: '작고 꾸준한 보습 루틴이 더 오래가는 편이에요.', en: 'Steady, gentle habits usually bring comfort back over time.' },
    ],
    good: [
      { ko: '가벼운 수분 세럼', en: 'Lightweight hydrating serum' },
      { ko: '장벽 복구 크림', en: 'Barrier-repair cream' },
      { ko: '약산성 저자극 클렌저', en: 'Low pH gentle cleanser' },
    ],
    bad: [
      { ko: '과도한 세안', en: 'Over-cleansing' },
      { ko: '유분 위주의 무거운 크림', en: 'Heavy oil-only creams' },
    ],
    star: { male: '정해인', female: '아이브 레이' },
    products: [
      { id: 'dsc-cosrx-snail', brand: 'COSRX', name: { ko: '어드밴스드 달팽이 96 뮤신 파워 에센스', en: 'Advanced Snail 96 Mucin Power Essence' }, emoji: '🐌', discount: '18%', price: '$22', original: '$27' },
      { id: 'dsc-roundlab-dokdo', brand: 'ROUND LAB', name: { ko: '독도 토너', en: '1025 Dokdo Toner' }, emoji: '💧', discount: '15%', price: '$18', original: '$21' },
      { id: 'dsc-illiyoon-cream', brand: 'ILLIYOON', name: { ko: '세라마이드 아토 크림', en: 'Ceramide Ato Cream' }, emoji: '🌿', discount: '22%', price: '$14', original: '$18' },
    ],
    videos: [
      { influencer: '@ploy.beauty', country: TH, caption: { ko: '건성 피부 아침 루틴 5분', en: 'Dry-skin 5-min morning routine' }, duration: '0:52' },
      { influencer: '@aisha.kr', country: KZ, caption: { ko: '수분 폭발 K-뷰티 루틴', en: 'Hydration-bomb K-beauty routine' }, duration: '1:04' },
      { influencer: '@linh.korea', country: VN, caption: { ko: '달팽이 에센스 실사용 후기', en: 'Snail essence real review' }, duration: '0:47' },
    ],
  },

  글로우천사: {
    emoji: '💄',
    name: { ko: '스무스 베이스 메이커', en: 'Smooth Base Creator' },
    headline: { ko: '오후가 되면 피부가 번들거리는 느낌, 익숙하신가요?', en: 'Your base gets shiny and uneven by midday — does this sound familiar?' },
    copy: [
      { ko: '답변에서 피지와 번들거림에 대한 패턴이 보여요.', en: 'Your answers suggest a pattern around sebum and shine.' },
      { ko: '모공이 더 보이거나 메이크업이 흘러내리는 느낌을 받을 수 있어요.', en: "You might notice pores looking more visible or makeup moving around." },
      { ko: '피부가 건조함에 반응해 더 많은 기름을 내보낼 때 이렇게 나타나곤 해요.', en: 'This often shows up when skin overproduces oil in response to being stripped or under-hydrated.' },
      { ko: '기름기를 없애는 것보다 밸런스를 잡는 게 도움이 되곤 해요.', en: 'Balance tends to work better than trying to strip oil away.' },
      { ko: '가볍고 꾸준한 베이스 관리가 메이크업을 더 오래 유지해 주는 편이에요.', en: 'A lighter, more consistent base often feels smoother.' },
    ],
    good: [
      { ko: '피지 밸런스 토너', en: 'Sebum-balancing toner' },
      { ko: '모공 케어 가벼운 세럼', en: 'Lightweight pore-refining serum' },
      { ko: '유분 컨트롤 선크림', en: 'Oil-control sunscreen' },
    ],
    bad: [
      { ko: '과도한 세안', en: 'Over-cleansing' },
      { ko: '두껍고 무거운 크림', en: 'Thick heavy creams' },
    ],
    star: { male: 'BTS V', female: 'Suzy' },
    products: [
      { id: 'dsc-somebymi-aha', brand: 'SOME BY MI', name: { ko: 'AHA BHA PHA 30데이 토너', en: 'AHA BHA PHA 30 Days Miracle Toner' }, emoji: '✨', discount: '25%', price: '$15', original: '$20' },
      { id: 'dsc-innisfree-blacktea', brand: 'INNISFREE', name: { ko: '블랙티 유스 인핸싱 앰플', en: 'Black Tea Youth Enhancing Ampoule' }, emoji: '🫖', discount: '18%', price: '$28', original: '$34' },
      { id: 'dsc-cosrx-bha', brand: 'COSRX', name: { ko: 'BHA 블랙헤드 파워 리퀴드', en: 'BHA Blackhead Power Liquid' }, emoji: '🕳', discount: '20%', price: '$21', original: '$26' },
    ],
    videos: [
      { influencer: '@mint.kbeauty', country: TH, caption: { ko: '지성 피부 피지 케어 루틴', en: 'Oily-skin sebum-control routine' }, duration: '0:58' },
      { influencer: '@sora.kz', country: KZ, caption: { ko: '모공 관리 K-뷰티 루틴', en: 'Pore-care K-beauty routine' }, duration: '1:12' },
      { influencer: '@hana.jpn', country: JP, caption: { ko: '번들거림 없애는 아침 루틴', en: 'No-shine morning routine' }, duration: '0:44' },
    ],
  },

  유리꽃장미: {
    emoji: '🌿',
    name: { ko: '캄 스킨 프로텍터', en: 'Calm Skin Protector' },
    headline: { ko: '작은 자극에도 피부가 먼저 반응하는 느낌, 익숙하신가요?', en: 'Your skin reacts before you realize — does this sound familiar?' },
    copy: [
      { ko: '답변에서 자극에 예민한 패턴이 보여요.', en: 'Your answers suggest a more reactive skin pattern.' },
      { ko: '새 제품을 시도했을 때 붉어짐, 따가움, 작은 트러블이 보일 수 있어요.', en: 'You might notice redness, stinging, or small bumps after trying something new.' },
      { ko: '장벽이 안정될 시간이 조금 더 필요할 때 이렇게 나타나곤 해요.', en: 'This often shows up when the skin barrier needs more time to steady itself.' },
      { ko: '속도를 늦추고 루틴을 단순하게 하는 쪽이 도움이 되곤 해요.', en: 'Slowing down and simplifying usually helps more than a fresh routine.' },
      { ko: '먼저 진정이 되면 그 다음 단계가 더 수월해지는 편이에요.', en: 'Calming first tends to make the rest easier.' },
    ],
    good: [
      { ko: '진정 세럼 (센텔라·판테놀)', en: 'Soothing serum (Centella, Panthenol)' },
      { ko: '장벽 복구 크림', en: 'Barrier-repair cream' },
      { ko: '무향 클렌저', en: 'Fragrance-free cleanser' },
    ],
    bad: [
      { ko: '강한 활성 성분 과다 사용', en: 'Strong active ingredients overload' },
      { ko: '알코올 함량 높은 제품', en: 'Alcohol-heavy products' },
    ],
    star: { male: '하성운', female: '김성은' },
    products: [
      { id: 'dsc-skin1004-centella', brand: 'SKIN1004', name: { ko: '마다가스카르 센텔라 앰플', en: 'Madagascar Centella Ampoule' }, emoji: '🌱', discount: '20%', price: '$12', original: '$15' },
      { id: 'dsc-anua-heartleaf', brand: 'ANUA', name: { ko: '어성초 77 수분진정 토너', en: 'Heartleaf 77 Soothing Toner' }, emoji: '🍃', discount: '15%', price: '$16', original: '$19' },
      { id: 'dsc-purito-suncream', brand: 'PURITO', name: { ko: '센텔라 언센티드 선크림', en: 'Centella Unscented Sunscreen' }, emoji: '☀️', discount: '10%', price: '$19', original: '$21' },
    ],
    videos: [
      { influencer: '@ploy.beauty', country: TH, caption: { ko: '민감 피부 진정 루틴 60초', en: '60-sec sensitive skin calming routine' }, duration: '1:02' },
      { influencer: '@yuki.kr', country: JP, caption: { ko: '센텔라 루틴 솔직 후기', en: 'Honest centella routine review' }, duration: '0:55' },
      { influencer: '@linh.korea', country: VN, caption: { ko: '트러블 진정 K-뷰티 루틴', en: 'Breakout-calming K-beauty routine' }, duration: '0:48' },
    ],
  },

  새벽이슬천사: {
    emoji: '✨',
    name: { ko: '톤 코렉터', en: 'Tone Corrector' },
    headline: { ko: '피곤하지 않은데 얼굴이 지쳐 보이는 순간, 익숙하신가요?', en: "Your skin can look tired even when you're not — does this sound familiar?" },
    copy: [
      { ko: '답변에서 톤이 고르지 않은 패턴이 보여요.', en: 'Your answers suggest a pattern around uneven tone.' },
      { ko: '평소보다 밝은 조명이나 사진에서 칙칙해 보이는 느낌이 더 크게 느껴질 수 있어요.', en: 'You might notice dullness in bright light or photos more than in daily view.' },
      { ko: '색소가 천천히 쌓이면서 이렇게 나타나는 경우가 많아요.', en: 'This often reflects slow pigment build-up over time, not a surface issue.' },
      { ko: '강한 관리보다 꾸준함이 더 큰 차이를 만드는 편이에요.', en: 'Consistency tends to matter more than aggressive brightening.' },
      { ko: '부드럽고 규칙적인 케어가 톤을 더 안정적으로 정돈해 주곤 해요.', en: 'Gentle, steady care usually lifts tone more reliably.' },
    ],
    good: [
      { ko: '브라이트닝 세럼 (나이아신아마이드·비타민C)', en: 'Brightening serum (Niacinamide, Vitamin C)' },
      { ko: '순한 각질 토너', en: 'Mild exfoliating toner' },
      { ko: '매일 바르는 선크림', en: 'Daily sunscreen' },
    ],
    bad: [
      { ko: '강한 스크럽', en: 'Harsh scrubs' },
      { ko: '제품을 수시로 바꾸기', en: 'Random product switching' },
    ],
    star: { male: '하성운', female: '김성은' },
    products: [
      { id: 'dsc-illiyoon-cream', brand: 'ILLIYOON', name: { ko: '세라마이드 아토 크림', en: 'Ceramide Ato Cream' }, emoji: '🌿', discount: '22%', price: '$14', original: '$18' },
      { id: 'dsc-skin1004-centella', brand: 'SKIN1004', name: { ko: '마다가스카르 센텔라 앰플', en: 'Madagascar Centella Ampoule' }, emoji: '🌱', discount: '20%', price: '$12', original: '$15' },
      { id: 'dsc-roundlab-cleanser', brand: 'ROUND LAB', name: { ko: '독도 클렌저', en: '1025 Dokdo Cleanser' }, emoji: '🫧', discount: '15%', price: '$16', original: '$19' },
    ],
    videos: [
      { influencer: '@aisha.kr', country: KZ, caption: { ko: '장벽 회복 미니멀 루틴', en: 'Minimal barrier-repair routine' }, duration: '0:51' },
      { influencer: '@ploy.beauty', country: TH, caption: { ko: '피부 진정 3단계 루틴', en: '3-step skin-calming routine' }, duration: '0:44' },
      { influencer: '@yuki.kr', country: JP, caption: { ko: '민감 건성 K-뷰티 루틴', en: 'Sensitive-dry K-beauty routine' }, duration: '1:08' },
    ],
  },

  오아시스공주: {
    emoji: '🧴',
    name: { ko: '밸런스드 스킨 시커', en: 'Balanced Skin Seeker' },
    headline: { ko: '대체로 괜찮은데 뭔가 정리가 안 되는 느낌, 익숙하신가요?', en: 'Your skin feels mostly okay but a bit scattered — does this sound familiar?' },
    copy: [
      { ko: '답변에서 크게 치우치지 않은 균형 잡힌 패턴이 보여요.', en: 'Your answers suggest a fairly balanced pattern without one strong concern.' },
      { ko: '한 가지 큰 고민보다는 작은 여러 가지를 동시에 신경 쓰고 있을 수 있어요.', en: 'You might be juggling a few small things rather than chasing one big issue.' },
      { ko: '한 번에 너무 많은 제품을 쌓을 때 이렇게 나타나곤 해요.', en: 'This often shows up when too many products are layered at once.' },
      { ko: '더 단순하고 꾸준한 루틴이 오히려 더 큰 변화를 만들어 주곤 해요.', en: 'A simpler, steadier routine usually makes more of a difference.' },
      { ko: '새로운 것보다 구조가 먼저 자리를 잡을 때 도움이 되는 편이에요.', en: 'Structure tends to outperform novelty.' },
    ],
    good: [
      { ko: '기본 루틴 (클렌저·토너·세럼·크림)', en: 'Balanced daily routine (cleanser + toner + serum + cream)' },
      { ko: '멀티 기능 제품', en: 'Multi-functional products' },
      { ko: '꾸준한 사용', en: 'Consistent usage' },
    ],
    bad: [
      { ko: '과도한 레이어링', en: 'Over-layering products' },
      { ko: '루틴을 자꾸 바꾸기', en: 'Changing routines too often' },
    ],
    star: { male: '정해인', female: '아이브 레이' },
    products: [
      { id: 'dsc-laneige-waterbank', brand: 'LANEIGE', name: { ko: '워터뱅크 블루 히알루로닉 크림', en: 'Water Bank Blue Hyaluronic Cream' }, emoji: '💦', discount: '20%', price: '$35', original: '$44' },
      { id: 'dsc-tonymoly-ha', brand: 'TONYMOLY', name: { ko: '더 촉촉 히알루론산 앰플', en: 'The Chok Chok Hyaluronic Ampoule' }, emoji: '💧', discount: '18%', price: '$19', original: '$23' },
      { id: 'dsc-klairs-mist', brand: 'KLAIRS', name: { ko: '자두 완두 미스트', en: 'Fundamental Water Gel Mist' }, emoji: '🌸', discount: '15%', price: '$16', original: '$19' },
    ],
    videos: [
      { influencer: '@mint.kbeauty', country: TH, caption: { ko: '수분 가득 K-뷰티 루틴', en: 'Hydration-packed K-beauty routine' }, duration: '0:58' },
      { influencer: '@linh.korea', country: VN, caption: { ko: '촉촉 유리 피부 루틴', en: 'Glass-skin dewy routine' }, duration: '1:01' },
      { influencer: '@hana.jpn', country: JP, caption: { ko: '보습 잠금 핵심 루틴', en: 'Moisture lock-in routine' }, duration: '0:46' },
    ],
  },

  달빛요정: {
    emoji: '💪',
    name: { ko: '일래스티시티 빌더', en: 'Elasticity Builder' },
    headline: { ko: '예전과 조금 달라진 듯한 느낌, 익숙하신가요?', en: "You've started noticing subtle changes — does this sound familiar?" },
    copy: [
      { ko: '답변에서 탄력과 회복력에 대한 패턴이 보여요.', en: 'Your answers suggest a pattern around firmness and resilience.' },
      { ko: '예전보다 피부가 돌아오는 데 시간이 걸리는 느낌을 받을 수 있어요.', en: 'You might notice your skin takes longer to bounce back than it used to.' },
      { ko: '피부가 스스로 다시 채우는 속도가 서서히 변할 때 이렇게 나타나곤 해요.', en: 'This often reflects a gradual shift in how skin rebuilds itself.' },
      { ko: '구조를 도와주는 성분을 곁들이면 의미 있는 차이로 이어지는 편이에요.', en: 'Ingredients that actively support structure can make a real difference.' },
      { ko: '짧고 강한 방법보다 부드럽고 꾸준한 쪽이 결과적으로 더 도움이 되곤 해요.', en: 'Gentle consistency usually wins over short, intense fixes.' },
    ],
    good: [
      { ko: '콜라겐 서포트 세럼 (펩타이드·레티놀)', en: 'Collagen-support serum (Peptides, Retinol)' },
      { ko: '퍼밍 크림', en: 'Firming cream' },
      { ko: '항산화 케어', en: 'Antioxidant care' },
    ],
    bad: [
      { ko: '기본 수분 케어만 하기', en: 'Only using basic hydration' },
      { ko: '불규칙한 루틴', en: 'Inconsistent routine' },
    ],
    star: { male: 'Lee Jung-jae', female: 'Go Hyun-jung' },
    products: [
      { id: 'dsc-medipeel-retinol', brand: 'MEDI-PEEL', name: { ko: '레티놀 콜라겐 앰플', en: 'Retinol Collagen Ampoule' }, emoji: '💪', discount: '28%', price: '$35', original: '$49' },
      { id: 'dsc-shangpree-mask', brand: 'SHANGPREE', name: { ko: '골드 프리미엄 마스크', en: 'Gold Premium Mask' }, emoji: '✨', discount: '22%', price: '$45', original: '$58' },
      { id: 'dsc-sulwhasoo-serum', brand: 'SULWHASOO', name: { ko: '퍼스트 케어 액티베이팅 세럼', en: 'First Care Activating Serum' }, emoji: '🌸', discount: '15%', price: '$68', original: '$80' },
    ],
    videos: [
      { influencer: '@aisha.kr', country: KZ, caption: { ko: '안티에이징 K-뷰티 루틴', en: 'Anti-aging K-beauty routine' }, duration: '1:08' },
      { influencer: '@hana.jpn', country: JP, caption: { ko: '탄력 케어 아침 루틴', en: 'Firming morning routine' }, duration: '0:55' },
      { influencer: '@mint.kbeauty', country: TH, caption: { ko: '콜라겐 제품 실사용 후기', en: 'Collagen product honest review' }, duration: '0:49' },
    ],
  },
};

// ── Crosssell copy & products ───────────────────────────────

export const CROSSSELL_COPY: Record<string, CrosssellCopyItem> = {
  dry_scalp: {
    emoji: '🌵',
    title: { ko: '두피도 건조하다고 하셨죠?', en: 'You said your scalp feels dry too?' },
    sub: { ko: '두피 수분 케어 제품 추천해요', en: 'Hydrating scalp care picks for you' },
  },
  oily_scalp: {
    emoji: '🛢',
    title: { ko: '두피 기름이 고민이라고 하셨죠?', en: 'You said oily scalp was a concern?' },
    sub: { ko: '지성 두피 전용 제품이에요', en: 'Built for oily scalps' },
  },
  damaged_hair: {
    emoji: '🌾',
    title: { ko: '머릿결 손상이 고민이라고 하셨죠?', en: 'You said damaged hair was a concern?' },
    sub: { ko: '손상모 집중 케어 추천이에요', en: 'Intensive repair for damaged hair' },
  },
  body_basic: {
    emoji: '🧴',
    title: { ko: '바디 케어 시작해보실래요?', en: 'Ready to start body care?' },
    sub: { ko: '매일 1분으로 달라지는 루틴이에요', en: 'A 1-minute daily routine that changes everything' },
  },
};

export const CROSSSELL_PRODUCTS: Record<string, CrosssellProduct[]> = {
  dry_scalp: [
    { id: 'dsc-lador-mist', brand: 'LADOR', name: { ko: '두피 히알루론 미스트', en: 'Scalp Hyaluronic Mist' }, emoji: '💧', price: '$15' },
    { id: 'dsc-aromatica-tonic', brand: 'AROMATICA', name: { ko: '로즈마리 두피 토닉', en: 'Rosemary Scalp Tonic' }, emoji: '🌿', price: '$18' },
  ],
  oily_scalp: [
    { id: 'dsc-lador-scaler', brand: 'LADOR', name: { ko: '티트리 두피 스케일러', en: 'Tea Tree Scalp Scaler' }, emoji: '🌱', price: '$14' },
    { id: 'dsc-aromatica-teatree', brand: 'AROMATICA', name: { ko: '티트리 샴푸', en: 'Tea Tree Shampoo' }, emoji: '🫧', price: '$16' },
  ],
  damaged_hair: [
    { id: 'dsc-lador-treatment', brand: 'LADOR', name: { ko: '단백질 헤어 트리트먼트', en: 'Protein Hair Treatment' }, emoji: '✨', price: '$12' },
    { id: 'dsc-miseenscene-serum', brand: 'MISE EN SCENE', name: { ko: '퍼펙트 세럼', en: 'Perfect Serum' }, emoji: '💛', price: '$10' },
  ],
  body_basic: [
    { id: 'dsc-illiyoon-body', brand: 'ILLIYOON', name: { ko: '세라마이드 바디 로션', en: 'Ceramide Body Lotion' }, emoji: '🧴', price: '$14' },
    { id: 'dsc-roundlab-body', brand: 'ROUND LAB', name: { ko: '독도 바디워시', en: '1025 Dokdo Body Wash' }, emoji: '🫧', price: '$12' },
  ],
};
