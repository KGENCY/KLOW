'use client';

import { useEffect, useState } from 'react';
import LoginSheet from './LoginSheet';

/**
 * Mounted globally in app/layout.tsx so requireAuth() can pop
 * the bottom sheet from any page without route changes.
 */
export default function LoginSheetMount() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return <LoginSheet />;
}
