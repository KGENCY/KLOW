'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export default function VideoClipModal({
  open,
  onClose,
  src,
  title,
}: {
  open: boolean;
  onClose: () => void;
  src: string | null;
  title?: string;
}) {
  return (
    <AnimatePresence>
      {open && src && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 z-40"
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-black rounded-t-3xl z-50 overflow-hidden"
          >
            <div className="flex items-center justify-between px-5 py-4">
              <p className="text-white text-[13px] font-bold truncate">
                {title ?? '미리 보기'}
              </p>
              <button
                onClick={onClose}
                className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center"
              >
                <X size={18} className="text-white" />
              </button>
            </div>
            <div className="relative w-full aspect-[9/16] bg-black">
              <video
                src={src}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.currentTarget as HTMLVideoElement).style.display = 'none';
                }}
              />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
