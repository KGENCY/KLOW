'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';

export default function ProductGallery({ images }: { images: string[] }) {
  const [active, setActive] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const onScroll = () => {
    if (!trackRef.current) return;
    const w = trackRef.current.clientWidth;
    const idx = Math.round(trackRef.current.scrollLeft / w);
    setActive(idx);
  };

  return (
    <div className="relative w-full aspect-square bg-surface-gray">
      <div
        ref={trackRef}
        onScroll={onScroll}
        className="flex w-full h-full overflow-x-auto snap-x snap-mandatory no-scrollbar"
      >
        {images.map((img, i) => (
          <div
            key={i}
            className="relative flex-shrink-0 w-full h-full snap-start"
          >
            <Image
              src={img}
              alt={`product ${i + 1}`}
              fill
              priority={i === 0}
              className="object-cover"
              sizes="(max-width: 480px) 100vw, 480px"
            />
          </div>
        ))}
      </div>
      {images.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
          {images.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all ${
                i === active ? 'w-5 bg-white' : 'w-1.5 bg-white/50'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
