'use client';

import { motion } from 'framer-motion';
import React from 'react';

export default function MobileFrame({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`max-w-[480px] mx-auto min-h-screen bg-white relative shadow-[0_0_40px_rgba(0,0,0,0.04)] ${className}`}
    >
      {children}
    </motion.main>
  );
}
