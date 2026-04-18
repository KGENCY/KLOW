export const SHOP_CATEGORY_KEYS = [
  'cleanser',
  'toner',
  'serum',
  'cream',
  'mist',
  'suncream',
  'mask',
  'etc',
] as const;

export type ShopCategoryKey = (typeof SHOP_CATEGORY_KEYS)[number];

export const SHOP_CATEGORY_LABELS: Record<ShopCategoryKey, string> = {
  cleanser: 'Cleanser',
  toner: 'Toner',
  serum: 'Serum',
  cream: 'Cream',
  mist: 'Mist',
  suncream: 'Sunscreen',
  mask: 'Mask',
  etc: 'Other',
};

export const SHOP_CATEGORY_LABELS_EN: Record<ShopCategoryKey, string> = {
  cleanser: 'Cleanser',
  toner: 'Toner',
  serum: 'Serum',
  cream: 'Cream',
  mist: 'Mist',
  suncream: 'Sunscreen',
  mask: 'Mask',
  etc: 'Other',
};

export const SHOP_CATEGORY_LABELS_KO: Record<ShopCategoryKey, string> = {
  cleanser: '클렌저',
  toner: '토너',
  serum: '세럼',
  cream: '크림',
  mist: '미스트',
  suncream: '선크림',
  mask: '마스크',
  etc: '기타',
};
