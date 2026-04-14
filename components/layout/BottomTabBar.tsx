'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Store, Compass, ShoppingBag, User } from 'lucide-react';
import { useT, type Translatable } from '@/lib/i18n';
import { useAppStore } from '@/store/useAppStore';

const tabs: { href: string; label: Translatable; icon: typeof Home; badge?: 'cart' }[] = [
  { href: '/shop', label: { ko: '샵', en: 'Shop', th: 'ช็อป' }, icon: Store },
  { href: '/discover', label: { ko: '탐색', en: 'Discover', th: 'สำรวจ' }, icon: Compass },
  { href: '/', label: { ko: '피드', en: 'Feed', th: 'ฟีด' }, icon: Home },
  { href: '/bag', label: { ko: '장바구니', en: 'Cart', th: 'ตะกร้า' }, icon: ShoppingBag, badge: 'cart' },
  { href: '/my', label: { ko: 'MY', en: 'MY', th: 'MY' }, icon: User },
];

const VISIBLE_PATHS = new Set(['/', '/shop', '/discover', '/my', '/bag']);

export default function BottomTabBar() {
  const pathname = usePathname() || '/';
  const t = useT();
  const cartCount = useAppStore((s) => s.cart.reduce((sum, c) => sum + c.quantity, 0));

  const isVisible =
    VISIBLE_PATHS.has(pathname) ||
    pathname.startsWith('/shop/category') ||
    pathname.startsWith('/creator/') ||
    pathname.startsWith('/discover/');
  if (!isVisible) return null;

  return (
    <nav className="fixed bottom-0 inset-x-0 max-w-[480px] mx-auto bg-white border-t border-surface-line z-40">
      <div className="flex items-center justify-around py-2 pb-safe">
        {tabs.map((tab) => {
          const isActive = pathname === tab.href;
          const Icon = tab.icon;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className="relative flex flex-col items-center gap-1 py-2 px-3"
            >
              <div className="relative">
                <Icon
                  size={22}
                  className={isActive ? 'text-text-black' : 'text-text-light'}
                  strokeWidth={isActive ? 2.5 : 2}
                />
                {tab.badge === 'cart' && cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 rounded-full klow-gradient text-white text-[9px] font-bold flex items-center justify-center px-1">
                    {cartCount > 99 ? '99+' : cartCount}
                  </span>
                )}
              </div>
              <span
                className={`text-[11px] ${
                  isActive
                    ? 'text-text-black font-semibold'
                    : 'text-text-light'
                }`}
              >
                {t(tab.label)}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
