import type { Metadata, Viewport } from 'next';
import './globals.css';
import BottomTabBar from '@/components/layout/BottomTabBar';
import OnboardingMount from '@/components/onboarding/OnboardingMount';

export const metadata: Metadata = {
  title: 'KLOW · 당신과 닮은 피부, 그 사람의 루틴',
  description: '나와 비슷한 피부를 가진 크리에이터의 K-뷰티 루틴을 한 번에 따라사기',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#FFFFFF',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        {children}
        <BottomTabBar />
        <OnboardingMount />
      </body>
    </html>
  );
}
