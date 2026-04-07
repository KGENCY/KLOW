'use client';

import { Instagram } from 'lucide-react';

export default function SocialLinks({
  instagram,
  tiktok,
}: {
  instagram?: string;
  tiktok?: string;
}) {
  return (
    <div className="flex gap-2">
      {instagram && (
        <a
          href={instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="w-9 h-9 rounded-full bg-white/20 backdrop-blur flex items-center justify-center"
        >
          <Instagram size={16} className="text-white" />
        </a>
      )}
      {tiktok && (
        <a
          href={tiktok}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="TikTok"
          className="w-9 h-9 rounded-full bg-white/20 backdrop-blur flex items-center justify-center"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="white"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43V8.84a8.16 8.16 0 0 0 4.77 1.52V6.93a4.85 4.85 0 0 1-1.84-.24z" />
          </svg>
        </a>
      )}
    </div>
  );
}
