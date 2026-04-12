// ─────────────────────────────────────────────────────────
// Flat Korean → {en, th} lookup
//
// For strings that come from data files (skinTypes.ts,
// mock.ts) and don't fit cleanly into the inline t({...})
// pattern. Adding new entries is just:
//    'some korean': { en: '...', th: '...' },
// ─────────────────────────────────────────────────────────

export type LocalizedEntry = { en?: string; th?: string };

const KO_LOOKUP: Record<string, LocalizedEntry> = {
  // ── Skin profile titles (data/skinTypes.ts) ──
  '도자기 수분광 타입': {
    en: 'Porcelain Glow type',
    th: 'ผิวกระจ่างใสเนียนนุ่ม',
  },
  '광 폭발 글로우 타입': {
    en: 'Radiant Glow type',
    th: 'ผิวเปล่งประกายโกลว์',
  },
  '밸런스 큐레이터 타입': {
    en: 'Balance Curator type',
    th: 'ผิวสมดุลรอบด้าน',
  },
  '겉촉속건 글로우 타입': {
    en: 'Surface-Glow Dehydrated type',
    th: 'ผิวมันนอกแห้งใน',
  },
  '시카 진정러 타입': {
    en: 'Cica Calm type',
    th: 'ผิวบอบบางต้องการการปลอบประโลม',
  },

  // ── Top need / cautions[0] ──
  '속당김·잔주름': {
    en: 'Tightness & fine lines',
    th: 'ผิวตึงและริ้วรอย',
  },
  '모공 확장': { en: 'Enlarged pores', th: 'รูขุมขนกว้าง' },
  '부위별 컨디션 차이': {
    en: 'Uneven across zones',
    th: 'สภาพผิวต่างกันแต่ละโซน',
  },
  '겉번들·속당김': {
    en: 'Surface oil & inner tightness',
    th: 'มันด้านนอก ตึงด้านใน',
  },
  '붉은기·따가움': { en: 'Redness & stinging', th: 'ผิวแดงและแสบ' },

  // ── goodCategories labels ──
  미스트: { en: 'Mist', th: 'มิสต์' },
  '히알루론 세럼': { en: 'Hyaluronic serum', th: 'เซรั่มไฮยาลูรอน' },
  '수분 크림': { en: 'Moisture cream', th: 'ครีมบำรุงผิว' },
  '페이스 오일': { en: 'Face oil', th: 'เฟซออยล์' },
  '약산성 클렌저': { en: 'Low-pH cleanser', th: 'คลีนเซอร์ low pH' },
  '모공 토너': { en: 'Pore toner', th: 'โทเนอร์รูขุมขน' },
  '겔 크림': { en: 'Gel cream', th: 'เจลครีม' },
  '클레이 마스크': { en: 'Clay mask', th: 'มาสก์ดิน' },
  '속수분 앰플': {
    en: 'Deep-hydration ampoule',
    th: 'แอมพูลให้ความชุ่มชื้นล้ำลึก',
  },
  '시카·진정 크림': {
    en: 'Cica calming cream',
    th: 'ครีมซิก้าปลอบประโลม',
  },
  '존별 스팟 케어': {
    en: 'Zone-targeted care',
    th: 'การดูแลแบบเฉพาะจุด',
  },
  '약산성 토너': { en: 'Low-pH toner', th: 'โทเนอร์ low pH' },
  '장벽 앰플': { en: 'Barrier ampoule', th: 'แอมพูลฟื้นฟูเกราะผิว' },
  '겔 미스트': { en: 'Gel mist', th: 'เจลมิสต์' },
  '리밸런싱 크림': { en: 'Rebalancing cream', th: 'ครีมปรับสมดุล' },
  '니들·스피큘': { en: 'Needle/spicule', th: 'นีดเดิล/สปิคูล' },
  '시카·판테놀': { en: 'Cica & panthenol', th: 'ซิก้า/แพนทีนอล' },
  '저자극 클렌저': { en: 'Gentle cleanser', th: 'คลีนเซอร์อ่อนโยน' },
  '무기자차 선크림': {
    en: 'Mineral sunscreen',
    th: 'กันแดดฟิสิคัล',
  },

  // ── avoidCategories labels ──
  '강한 매트 제품': {
    en: 'Heavy matte products',
    th: 'ผลิตภัณฑ์เมตต์เข้ม',
  },
  '알코올 토너': { en: 'Alcohol toner', th: 'โทเนอร์มีแอลกอฮอล์' },
  '오일·리치 크림': { en: 'Oil-rich creams', th: 'ครีมเข้มข้นมาก' },
  '왁스 함유 베이스': {
    en: 'Wax-based products',
    th: 'เบสที่มีแว็กซ์',
  },
  '올인원 단일 제품': {
    en: 'All-in-one single product',
    th: 'ผลิตภัณฑ์ออลอินวันเดียว',
  },
  '강한 향 제품': {
    en: 'Strongly fragranced',
    th: 'ผลิตภัณฑ์มีน้ำหอมแรง',
  },
  '강한 매트 베이스': { en: 'Heavy matte base', th: 'เบสเมตต์เข้ม' },
  '무거운 오일 크림': { en: 'Heavy oil cream', th: 'ครีมออยล์หนัก' },
  '강한 향·에센셜오일': {
    en: 'Strong fragrance & essential oils',
    th: 'น้ำหอมแรง·เอสเซนเชียลออยล์',
  },
  '고농도 산·레티놀': {
    en: 'High-strength acids & retinol',
    th: 'กรดเข้มข้น·เรตินอล',
  },

  // ── FEED_THEMES labels (data/mock.ts) ──
  '깊은 수분 충전': { en: 'Deep Hydration', th: 'เติมความชุ่มชื้น' },
  '진정·민감 케어': {
    en: 'Calm & Soothe',
    th: 'ปลอบประโลมผิวบอบบาง',
  },
  '브라이트닝·톤업': { en: 'Brightening', th: 'ผิวกระจ่างใส' },
  '탄력·안티에이징': {
    en: 'Firming & Anti-aging',
    th: 'ยกกระชับและแอนตี้เอจ',
  },
  '모공·피지 컨트롤': {
    en: 'Pore & Sebum',
    th: 'ควบคุมรูขุมขนและความมัน',
  },

  // ── Trait labels (skinTypes.ts) ──
  '수분 갈증': { en: 'Moisture craving', th: 'ความต้องการน้ำ' },
  수분: { en: 'Moisture', th: 'ความชุ่มชื้น' },
  속수분: { en: 'Inner moisture', th: 'ความชุ่มชื้นภายใน' },
  유분: { en: 'Sebum', th: 'ความมัน' },
  겉유분: { en: 'Surface oil', th: 'ความมันภายนอก' },
  예민도: { en: 'Sensitivity', th: 'ความบอบบาง' },
  탄력: { en: 'Firmness', th: 'ความยืดหยุ่น' },

  // ── Skin profile taglines ──
  '한 겹 두 겹, 레이어로 완성되는 촉촉 글로우': {
    en: 'A dewy glow built layer by layer',
    th: 'ความเปล่งประกายชุ่มชื้นที่สร้างทีละชั้น',
  },
  '유분은 무기, 컨트롤만 잡으면 진짜 광채': {
    en: 'Sebum is your weapon — control it and the glow follows',
    th: 'ความมันคืออาวุธ ควบคุมได้ก็เปล่งประกายของจริง',
  },
  'T존은 번들, U존과 속은 건조 — 균형이 가장 어려운 큐레이터': {
    en: 'Oily T-zone, dry U-zone — the toughest balance to curate',
    th: 'T-zone มัน U-zone และภายในแห้ง — สมดุลที่ดูแลยากที่สุด',
  },
  '겉은 번들, 속은 사막 — 가장 까다로운 컨트롤 마스터': {
    en: 'Oily outside, parched inside — the trickiest type to master',
    th: 'มันด้านนอก แห้งเหมือนทะเลทรายด้านใน — ประเภทที่ท้าทายที่สุด',
  },
  '작은 자극에도 붉어지는 — 장벽이 1순위인 섬세 피부': {
    en: 'Reacts to the smallest trigger — barrier care comes first',
    th: 'แดงได้แม้กับสิ่งเร้าเล็กน้อย — ผิวบอบบางที่ต้องดูแลเกราะผิวก่อน',
  },

  // ── Strengths (data/skinTypes.ts) ──
  '결이 곱고 모공이 작음': {
    en: 'Fine texture, small pores',
    th: 'ผิวเรียบเนียน รูขุมขนเล็ก',
  },
  '메이크업이 잘 먹힘': {
    en: 'Makeup goes on smoothly',
    th: 'แต่งหน้าติดง่าย',
  },
  '유분기 없는 청량한 인상': {
    en: 'Fresh, oil-free impression',
    th: 'ดูสดชื่นไร้ความมัน',
  },
  '탄력 있는 베이스': {
    en: 'Resilient base',
    th: 'เบสผิวมีความยืดหยุ่น',
  },
  '광 잘 잡힘': { en: 'Catches light easily', th: 'เปล่งประกายง่าย' },
  '주름이 잘 안 생김': { en: 'Resists wrinkles', th: 'ริ้วรอยเกิดยาก' },
  '유연한 케어 가능': {
    en: 'Flexible care possible',
    th: 'ดูแลได้ยืดหยุ่น',
  },
  '계절 적응 빠름': {
    en: 'Adapts quickly to seasons',
    th: 'ปรับตัวตามฤดูกาลได้เร็ว',
  },
  '베이스 메이크업 호환성 좋음': {
    en: 'Plays well with base makeup',
    th: 'เข้ากับเบสเมคอัพได้ดี',
  },
  '관리만 잡히면 결 좋음': {
    en: 'Beautiful texture once managed',
    th: 'ผิวสวยเมื่อดูแลถูกวิธี',
  },
  '광채 잠재력 큼': {
    en: 'High glow potential',
    th: 'มีศักยภาพในการเปล่งประกายสูง',
  },
  '메이크업 지속력': {
    en: 'Long-lasting makeup',
    th: 'แต่งหน้าติดทนนาน',
  },
  '결이 얇고 투명함': {
    en: 'Thin, translucent texture',
    th: 'ผิวบางและใส',
  },
  '은은한 혈색감': {
    en: 'Natural rosy undertone',
    th: 'ระเรื่อนุ่มนวลตามธรรมชาติ',
  },
  '미니멀 케어로도 충분': {
    en: 'Minimal care is enough',
    th: 'ดูแลขั้นต่ำก็เพียงพอ',
  },

  // ── Cautions (data/skinTypes.ts) ──
  '잦은 각질': { en: 'Frequent flakiness', th: 'ผิวลอกบ่อย' },
  '겨울철 붉은기': { en: 'Redness in winter', th: 'ผิวแดงในหน้าหนาว' },
  '유분 과다·블랙헤드': {
    en: 'Excess sebum and blackheads',
    th: 'ความมันมากและสิวเสี้ยน',
  },
  '메이크업 들뜸': { en: 'Makeup creases', th: 'แต่งหน้าหลุดล่อน' },
  '계절 환절기 민감': {
    en: 'Sensitive to seasonal changes',
    th: 'ไวต่อช่วงเปลี่ยนฤดู',
  },
  '장벽 손상': { en: 'Compromised barrier', th: 'เกราะผิวเสียหาย' },
  '제품 호불호 큼': {
    en: 'Picky about products',
    th: 'เลือกผลิตภัณฑ์มาก',
  },
  '환절기 트러블': {
    en: 'Seasonal breakouts',
    th: 'ปัญหาช่วงเปลี่ยนฤดู',
  },
};

export default KO_LOOKUP;
