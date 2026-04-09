'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Store, Compass, Heart } from 'lucide-react';
import { useT, type Translatable } from '@/lib/i18n';

const tabs: { href: string; label: Translatable; icon: typeof Home }[] = [
  { href: '/', label: { ko: '피드', en: 'Feed', th: 'ฟีด' }, icon: Home },
  { href: '/shop', label: { ko: '샵', en: 'Shop', th: 'ช็อป' }, icon: Store },
  { href: '/discover', label: { ko: '탐색', en: 'Discover', th: 'สำรวจ' }, icon: Compass },
  { href: '/my', label: { ko: '내루틴', en: 'My Routine', th: 'รูทีนของฉัน' }, icon: Heart },
];

const VISIBLE_PATHS = new Set(['/', '/shop', '/discover', '/my']);

export default function BottomTabBar() {
  const pathname = usePathname() || '/';
  const t = useT();

  if (!VISIBLE_PATHS.has(pathname)) return null;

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
              className="flex flex-col items-center gap-1 py-2 px-4"
            >
              <Icon
                size={22}
                className={isActive ? 'text-text-black' : 'text-text-light'}
                strokeWidth={isActive ? 2.5 : 2}
              />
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
