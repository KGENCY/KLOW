import type { Translatable } from '../lib/i18n';
import type { ResultTypeKey } from '../app/discover/explore-data';

export interface RecommendationReason {
  painPoint: Translatable;
  solution: Translatable;
  evidence: Translatable;
}

export interface ProductRecommendationEntry {
  rank: 1 | 2 | 3;
  productId: string;
  reason: RecommendationReason;
}

export const PRODUCT_RECOMMENDATIONS: Record<ResultTypeKey, ProductRecommendationEntry[]> = {
  사막의공주: [
    {
      rank: 1,
      productId: 'dol1',
      reason: {
        painPoint: {
          ko: '세안 후 1분만 지나도 얼굴이 당기고 각질이 일어나요',
          en: 'Face feels tight and flaky within a minute after washing',
        },
        solution: {
          ko: '트레할로스 + 판테놀 겔 미스트가 즉각 수분막을 형성해요',
          en: 'Trehalose + Panthenol gel mist creates an instant moisture film',
        },
        evidence: {
          ko: '트레할로스는 자기 무게의 10배 수분을 붙잡아두는 천연 보습 성분이에요. 세안 직후 뿌리면 수분 증발을 막아줘요',
          en: 'Trehalose holds 10× its weight in moisture. Sprayed right after washing, it prevents water loss',
        },
      },
    },
    {
      rank: 2,
      productId: 'dol3',
      reason: {
        painPoint: {
          ko: '수분 제품을 발라도 금방 날아가고 다시 건조해져요',
          en: 'Hydrating products evaporate quickly and dryness returns',
        },
        solution: {
          ko: '세라마이드 리밸런싱 크림이 수분을 가둬서 하루종일 촉촉하게 유지해요',
          en: 'Ceramide rebalancing cream locks moisture in for all-day hydration',
        },
        evidence: {
          ko: '세라마이드는 피부 장벽의 50%를 구성하는 핵심 성분이에요. 장벽이 채워지면 수분이 빠져나가지 않아요',
          en: 'Ceramide makes up 50% of the skin barrier. A restored barrier stops moisture from escaping',
        },
      },
    },
    {
      rank: 3,
      productId: 'p5',
      reason: {
        painPoint: {
          ko: '토너를 발라도 속이 여전히 메마른 느낌이에요',
          en: 'Even after toner, skin still feels parched inside',
        },
        solution: {
          ko: '5가지 분자 크기의 히알루론산이 피부 깊은 곳까지 수분을 채워요',
          en: '5 molecular sizes of hyaluronic acid deliver moisture to every layer',
        },
        evidence: {
          ko: '저분자 히알루론산은 피부 깊숙이, 고분자는 표면에서 수분을 잡아줘요. 겹겹이 수분층이 생겨요',
          en: 'Low-molecular HA penetrates deep, high-molecular HA holds surface moisture — layered hydration',
        },
      },
    },
  ],

  글로우천사: [
    {
      rank: 1,
      productId: 'dol1',
      reason: {
        painPoint: {
          ko: '아침에 세수했는데 점심이면 이미 번들거려요',
          en: 'Washed up in the morning, face is already shiny by lunch',
        },
        solution: {
          ko: '가벼운 겔 미스트가 유수분 밸런스를 잡아서 피지 분비를 줄여줘요',
          en: 'Lightweight gel mist balances oil-water ratio to reduce sebum',
        },
        evidence: {
          ko: '피부가 건조하면 오히려 기름을 더 만들어요. 수분을 채워주면 피지 과다 분비가 자연스럽게 줄어들어요',
          en: 'Dehydrated skin overproduces oil. Proper hydration naturally reduces excess sebum',
        },
      },
    },
    {
      rank: 2,
      productId: 'dol2',
      reason: {
        painPoint: {
          ko: '모공이 넓어지고 피부결이 울퉁불퉁해 보여요',
          en: 'Pores look enlarged and skin texture feels uneven',
        },
        solution: {
          ko: '스피큘 앰플이 피부 턴오버를 촉진해서 모공과 피부결을 정돈해요',
          en: 'Spicule ampoule accelerates turnover to refine pores and texture',
        },
        evidence: {
          ko: '해면침(스피큘)은 피부에 미세 자극을 줘서 자연 재생을 유도해요. 홈 에스테틱 효과를 낼 수 있어요',
          en: 'Spicules create micro-stimulation that triggers natural regeneration — home esthetic effect',
        },
      },
    },
    {
      rank: 3,
      productId: 'p7',
      reason: {
        painPoint: {
          ko: '클렌저가 너무 세면 더 기름이 나고, 약하면 세안이 안 돼요',
          en: 'Harsh cleansers cause more oil; mild ones don\'t clean enough',
        },
        solution: {
          ko: '약산성 젤 클렌저가 피지는 깨끗하게, 수분은 지키면서 세안해줘요',
          en: 'Low-pH gel cleanser removes sebum cleanly while preserving moisture',
        },
        evidence: {
          ko: '건강한 피부는 pH 5.5 약산성이에요. 약산성 세안은 장벽을 무너뜨리지 않아요',
          en: 'Healthy skin is pH 5.5. Low-pH cleansing doesn\'t disrupt the barrier',
        },
      },
    },
  ],

  유리꽃장미: [
    {
      rank: 1,
      productId: 'dol1',
      reason: {
        painPoint: {
          ko: '새 제품 쓸 때마다 얼굴이 빨개지고 따가워요',
          en: 'Every new product turns your face red and stings',
        },
        solution: {
          ko: '판테놀 겔 미스트가 자극 없이 피부를 즉각 진정시켜줘요',
          en: 'Panthenol gel mist instantly soothes without irritation',
        },
        evidence: {
          ko: '판테놀(비타민B5)은 피부 장벽을 강화하면서 염증을 줄여주는 진정 성분이에요. 민감 피부에 가장 안전한 성분 중 하나예요',
          en: 'Panthenol (Vitamin B5) strengthens the barrier while reducing inflammation — one of the safest ingredients for sensitive skin',
        },
      },
    },
    {
      rank: 2,
      productId: 'dol3',
      reason: {
        painPoint: {
          ko: '피부가 얇아진 느낌이고 외부 자극에 너무 예민해졌어요',
          en: 'Skin feels thinner and oversensitive to external irritants',
        },
        solution: {
          ko: '세라마이드 크림이 무너진 피부 장벽을 다시 채워줘요',
          en: 'Ceramide cream rebuilds the compromised skin barrier',
        },
        evidence: {
          ko: '민감 피부는 장벽이 약해진 상태예요. 세라마이드가 장벽을 복원하면 외부 자극 차단력이 올라가요',
          en: 'Sensitive skin has a weakened barrier. Ceramide restores it, boosting defense against irritants',
        },
      },
    },
    {
      rank: 3,
      productId: 'p8',
      reason: {
        painPoint: {
          ko: '트러블이 자주 올라오고 붉은기가 쉽게 안 가라앉아요',
          en: 'Breakouts keep appearing and redness won\'t calm down',
        },
        solution: {
          ko: '센텔라 앰플이 붉은기와 트러블을 동시에 진정시켜줘요',
          en: 'Centella ampoule calms both redness and breakouts simultaneously',
        },
        evidence: {
          ko: '센텔라아시아티카의 마데카소사이드 성분은 피부 재생을 촉진하고 염증을 억제하는 효과가 임상으로 검증됐어요',
          en: 'Madecassoside from Centella Asiatica is clinically proven to promote skin regeneration and suppress inflammation',
        },
      },
    },
  ],

  새벽이슬천사: [
    {
      rank: 1,
      productId: 'dol3',
      reason: {
        painPoint: {
          ko: '당기는데 트러블도 나고, 건성인지 민감성인지 모르겠어요',
          en: 'Skin is tight yet breaking out — can\'t tell if it\'s dry or sensitive',
        },
        solution: {
          ko: '세라마이드 크림이 장벽부터 회복시켜서 근본 원인을 해결해요',
          en: 'Ceramide cream repairs the barrier first, fixing the root cause',
        },
        evidence: {
          ko: '장벽이 무너지면 수분 손실 + 외부 자극 유입이 동시에 일어나요. 장벽 회복이 모든 문제의 시작점이에요',
          en: 'A broken barrier causes moisture loss + irritant entry simultaneously. Barrier repair is the starting point for all fixes',
        },
      },
    },
    {
      rank: 2,
      productId: 'dol2',
      reason: {
        painPoint: {
          ko: '피부가 칙칙하고 재생력이 떨어진 느낌이에요',
          en: 'Skin looks dull and seems to have lost its renewal ability',
        },
        solution: {
          ko: '스피큘 앰플이 피부 자연 재생력을 깨워서 건강한 피부로 돌려줘요',
          en: 'Spicule ampoule awakens natural regeneration for healthier skin',
        },
        evidence: {
          ko: '해면침이 피부에 미세 자극을 줘서 콜라겐 생성과 세포 교체를 촉진해요. 손상된 피부가 스스로 회복하도록 도와줘요',
          en: 'Spicules micro-stimulate collagen production and cell turnover, helping damaged skin self-repair',
        },
      },
    },
    {
      rank: 3,
      productId: 'p5',
      reason: {
        painPoint: {
          ko: '뭘 발라도 흡수가 안 되고 위에 떠 있는 느낌이에요',
          en: 'Nothing seems to absorb — products just sit on top',
        },
        solution: {
          ko: '저분자 히알루론산 토너가 장벽 안쪽까지 수분을 전달해줘요',
          en: 'Low-molecular hyaluronic acid toner delivers moisture past the barrier',
        },
        evidence: {
          ko: '장벽이 약해진 피부는 흡수력이 떨어져요. 저분자 HA는 분자가 작아서 약해진 장벽도 통과해 수분을 전달할 수 있어요',
          en: 'Weakened barriers absorb poorly. Small-molecule HA passes through even compromised barriers to deliver hydration',
        },
      },
    },
  ],

  오아시스공주: [
    {
      rank: 1,
      productId: 'dol3',
      reason: {
        painPoint: {
          ko: '수분 제품을 아무리 발라도 2시간이면 다시 건조해져요',
          en: 'No matter how much moisturizer you apply, dryness returns in 2 hours',
        },
        solution: {
          ko: '세라마이드 크림이 수분 잠금막을 만들어서 하루종일 촉촉함을 유지해요',
          en: 'Ceramide cream creates a moisture lock for all-day dewiness',
        },
        evidence: {
          ko: '수분만 넣으면 증발해요. 세라마이드 크림의 유분막이 수분 증발을 물리적으로 차단해줘요',
          en: 'Water alone evaporates. Ceramide cream\'s lipid layer physically blocks moisture evaporation',
        },
      },
    },
    {
      rank: 2,
      productId: 'dol1',
      reason: {
        painPoint: {
          ko: '낮에 에어컨 바람 맞으면 피부가 바짝 말라요',
          en: 'Air conditioning dries out your skin throughout the day',
        },
        solution: {
          ko: '겔 미스트를 수시로 뿌려서 수분을 즉각 보충할 수 있어요',
          en: 'Gel mist lets you instantly replenish moisture anytime',
        },
        evidence: {
          ko: '겔 타입이라 일반 미스트보다 수분이 피부에 더 오래 머물러요. 메이크업 위에 뿌려도 밀리지 않아요',
          en: 'Gel formula keeps moisture on skin longer than regular mists. Won\'t disturb makeup when spritzed over it',
        },
      },
    },
    {
      rank: 3,
      productId: 'p10',
      reason: {
        painPoint: {
          ko: '아침에 일어나면 피부가 바짝 말라서 각질이 일어나 있어요',
          en: 'Skin is completely dried out with flakes every morning',
        },
        solution: {
          ko: '슬리핑 마스크가 밤새 수분을 공급하고 잠금해서 촉촉한 아침을 만들어줘요',
          en: 'Sleeping mask delivers and locks moisture overnight for a dewy morning',
        },
        evidence: {
          ko: '수면 중 피부 수분 손실(TEWL)이 가장 많아요. 슬리핑 마스크가 밤새 수분 증발을 막아줘요',
          en: 'Skin loses the most water during sleep (TEWL). Sleeping mask prevents overnight moisture loss',
        },
      },
    },
  ],

  달빛요정: [
    {
      rank: 1,
      productId: 'dol2',
      reason: {
        painPoint: {
          ko: '피부 탄력이 예전 같지 않고 처진 느낌이에요',
          en: 'Skin firmness isn\'t what it used to be and feels saggy',
        },
        solution: {
          ko: '스피큘 앰플이 콜라겐 생성을 촉진해서 탄력을 되살려줘요',
          en: 'Spicule ampoule stimulates collagen production to restore firmness',
        },
        evidence: {
          ko: '해면침(스피큘)은 피부에 물리적 미세 자극을 줘서 자체 콜라겐 합성을 유도해요. 에스테틱샵에서 쓰는 원리와 같아요',
          en: 'Spicules physically micro-stimulate the skin to induce collagen synthesis — the same principle used in esthetic clinics',
        },
      },
    },
    {
      rank: 2,
      productId: 'dol3',
      reason: {
        painPoint: {
          ko: '피부가 푸석하고 영양이 부족한 느낌이에요',
          en: 'Skin feels rough and lacking nourishment',
        },
        solution: {
          ko: '리밸런싱 크림이 영양과 수분을 동시에 채워서 탱탱한 피부로 만들어줘요',
          en: 'Rebalancing cream delivers nourishment and hydration for plump skin',
        },
        evidence: {
          ko: '탄력 저하는 수분+영양 부족이 원인이에요. 세라마이드와 펩타이드가 장벽을 강화하면서 영양을 공급해요',
          en: 'Sagging comes from lack of moisture + nutrition. Ceramide and peptides strengthen the barrier while nourishing',
        },
      },
    },
    {
      rank: 3,
      productId: 'p8',
      reason: {
        painPoint: {
          ko: '나이가 들면서 피부 회복 속도가 눈에 띄게 느려졌어요',
          en: 'Skin recovery has noticeably slowed with age',
        },
        solution: {
          ko: '센텔라 앰플이 피부 재생을 촉진해서 회복력을 높여줘요',
          en: 'Centella ampoule boosts regeneration to speed up recovery',
        },
        evidence: {
          ko: '센텔라의 아시아티코사이드는 피부 섬유아세포 증식을 촉진해요. 상처 치유와 콜라겐 합성에 도움을 줘요',
          en: 'Asiaticoside from Centella promotes fibroblast proliferation, aiding wound healing and collagen synthesis',
        },
      },
    },
  ],
};
