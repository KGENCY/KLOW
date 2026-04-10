'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Settings,
  ChevronRight,
  Bell,
  HelpCircle,
  FileText,
  LogOut,
  Globe,
  Sparkles,
  Package,
  Heart,
  MessageCircle,
  Star,
} from 'lucide-react';
import MobileFrame from '@/components/layout/MobileFrame';
import { useAppStore } from '@/store/useAppStore';
import { useUiStore } from '@/store/useUiStore';
import { getSkinProfile } from '@/data/skinTypes';
import { useT, SKIN_TYPE_NAME } from '@/lib/i18n';

const MENU_SECTIONS = [
  {
    title: { ko: '쇼핑', en: 'Shopping', th: 'ช็อปปิ้ง' },
    items: [
      {
        icon: Package,
        label: { ko: '주문 내역', en: 'Order History', th: 'ประวัติคำสั่งซื้อ' },
        href: null,
      },
      {
        icon: Heart,
        label: { ko: '위시리스트', en: 'Wishlist', th: 'รายการโปรด' },
        href: '/bag',
        tab: 'wishlist',
      },
      {
        icon: Star,
        label: { ko: '내 리뷰', en: 'My Reviews', th: 'รีวิวของฉัน' },
        href: null,
      },
    ],
  },
  {
    title: { ko: '설정', en: 'Settings', th: 'ตั้งค่า' },
    items: [
      {
        icon: Bell,
        label: { ko: '알림 설정', en: 'Notifications', th: 'การแจ้งเตือน' },
        href: null,
      },
      {
        icon: Globe,
        label: { ko: '언어 설정', en: 'Language', th: 'ภาษา' },
        href: null,
      },
    ],
  },
  {
    title: { ko: '고객지원', en: 'Support', th: 'ช่วยเหลือ' },
    items: [
      {
        icon: HelpCircle,
        label: { ko: '고객센터', en: 'Help Center', th: 'ศูนย์ช่วยเหลือ' },
        href: null,
      },
      {
        icon: MessageCircle,
        label: { ko: '1:1 문의', en: 'Contact Us', th: 'ติดต่อเรา' },
        href: null,
      },
      {
        icon: FileText,
        label: { ko: '이용약관', en: 'Terms of Service', th: 'ข้อกำหนดการใช้งาน' },
        href: null,
      },
    ],
  },
] as const;

export default function MyPage() {
  const router = useRouter();
  const t = useT();
  const skinType = useAppStore((s) => s.skinType);
  const country = useAppStore((s) => s.country);
  const onboardedAt = useAppStore((s) => s.onboardedAt);
  const wishlistCount = useAppStore((s) => s.wishlist.length);
  const cartCount = useAppStore((s) => s.cart.reduce((sum, c) => sum + c.quantity, 0));
  const openOnboarding = useUiStore((s) => s.openOnboarding);

  const profile = skinType ? getSkinProfile(skinType) : null;

  return (
    <MobileFrame className="pb-24 bg-[#FAFAFA]">
      {/* Header */}
      <header className="px-5 pt-5 pb-2 flex items-center justify-between">
        <h1 className="text-text-black text-[22px] font-extrabold tracking-tight">MY</h1>
        <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-gray transition-colors">
          <Settings size={20} className="text-text-gray" />
        </button>
      </header>

      {/* Profile card */}
      <section className="px-5 pt-2">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[22px] p-5 shadow-[0_2px_12px_rgba(0,0,0,0.04)]"
        >
          <div className="flex items-center gap-4">
            {/* Avatar */}
            <div className="relative w-16 h-16 rounded-full bg-brand-mintBg flex items-center justify-center overflow-hidden flex-shrink-0">
              {profile ? (
                <span className="text-[32px]">{profile.emoji}</span>
              ) : (
                <span className="text-[32px]">🧴</span>
              )}
            </div>

            <div className="flex-1 min-w-0">
              {skinType && profile ? (
                <>
                  <p className="text-[17px] font-extrabold text-text-black tracking-tight">
                    {SKIN_TYPE_NAME[skinType] ? t(SKIN_TYPE_NAME[skinType]) : skinType}
                  </p>
                  <p className="text-[12px] text-text-gray mt-0.5">
                    {profile.letterCode} · {t({ ko: '진단 완료', en: 'Diagnosed', th: 'วินิจฉัยแล้ว' })}
                  </p>
                </>
              ) : (
                <>
                  <p className="text-[17px] font-extrabold text-text-black tracking-tight">
                    {t({ ko: 'KLOW 사용자', en: 'KLOW User', th: 'ผู้ใช้ KLOW' })}
                  </p>
                  <p className="text-[12px] text-text-gray mt-0.5">
                    {t({ ko: '피부 진단을 해보세요', en: 'Take the skin test', th: 'ลองตรวจวิเคราะห์ผิว' })}
                  </p>
                </>
              )}
            </div>

            <button
              onClick={() => {
                if (profile) {
                  openOnboarding();
                } else {
                  router.push('/test');
                }
              }}
              className="shrink-0 text-[11px] font-bold text-brand-mint bg-brand-mintBg rounded-full px-3 py-1.5"
            >
              {skinType
                ? t({ ko: '재진단', en: 'Retake', th: 'ทำใหม่' })
                : t({ ko: '진단하기', en: 'Diagnose', th: 'วินิจฉัย' })}
            </button>
          </div>

          {/* Skin diagnosis mini info */}
          {profile && (
            <div className="mt-4 pt-4 border-t border-surface-line">
              <div className="flex items-center gap-1.5 mb-2">
                <Sparkles size={12} className="text-brand-mint" />
                <span className="text-[10px] font-extrabold tracking-[0.12em] text-brand-mint">
                  MY SKIN PROFILE
                </span>
              </div>
              <div className="flex gap-2">
                {profile.goodCategories.slice(0, 3).map((cat) => (
                  <span
                    key={cat.id}
                    className="text-[10px] font-bold text-text-black bg-brand-mintBg rounded-full px-2.5 py-1"
                  >
                    {cat.label}
                  </span>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </section>

      {/* Quick stats */}
      <section className="px-5 mt-4">
        <div className="bg-white rounded-[18px] shadow-[0_2px_12px_rgba(0,0,0,0.04)] flex">
          <button
            onClick={() => router.push('/bag')}
            className="flex-1 flex flex-col items-center py-4 gap-1 border-r border-surface-line"
          >
            <span className="text-[18px] font-extrabold text-text-black">{wishlistCount}</span>
            <span className="text-[11px] text-text-gray font-medium">
              {t({ ko: '위시리스트', en: 'Wishlist', th: 'รายการโปรด' })}
            </span>
          </button>
          <button
            onClick={() => router.push('/bag')}
            className="flex-1 flex flex-col items-center py-4 gap-1 border-r border-surface-line"
          >
            <span className="text-[18px] font-extrabold text-text-black">{cartCount}</span>
            <span className="text-[11px] text-text-gray font-medium">
              {t({ ko: '장바구니', en: 'Cart', th: 'ตะกร้า' })}
            </span>
          </button>
          <button className="flex-1 flex flex-col items-center py-4 gap-1">
            <span className="text-[18px] font-extrabold text-text-black">0</span>
            <span className="text-[11px] text-text-gray font-medium">
              {t({ ko: '주문', en: 'Orders', th: 'คำสั่งซื้อ' })}
            </span>
          </button>
        </div>
      </section>

      {/* Menu sections */}
      {MENU_SECTIONS.map((section, si) => (
        <section key={si} className="px-5 mt-5">
          <p className="text-[11px] font-bold text-text-light tracking-wider uppercase px-1 mb-2">
            {t(section.title)}
          </p>
          <div className="bg-white rounded-[18px] shadow-[0_2px_12px_rgba(0,0,0,0.04)] overflow-hidden">
            {section.items.map((item, ii) => {
              const Icon = item.icon;
              return (
                <button
                  key={ii}
                  onClick={() => {
                    if (item.href) router.push(item.href);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3.5 text-left hover:bg-surface-gray/50 transition-colors border-b border-surface-line last:border-0"
                >
                  <Icon size={18} className="text-text-gray flex-shrink-0" />
                  <span className="flex-1 text-[14px] text-text-black font-medium">
                    {t(item.label)}
                  </span>
                  <ChevronRight size={16} className="text-text-light" />
                </button>
              );
            })}
          </div>
        </section>
      ))}

      {/* Logout */}
      <section className="px-5 mt-5 mb-6">
        <button className="w-full flex items-center justify-center gap-2 py-3 text-text-light text-[13px] font-medium">
          <LogOut size={15} />
          {t({ ko: '로그아웃', en: 'Log out', th: 'ออกจากระบบ' })}
        </button>
      </section>

      {/* App version */}
      <p className="text-center text-[11px] text-text-light/60 pb-4">KLOW v1.0.0</p>
    </MobileFrame>
  );
}
