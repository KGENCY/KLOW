'use client';

import Image from 'next/image';
import { Product } from '@/data/mock';
import PriceTag from './PriceTag';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="flex gap-3 items-center">
      <div className="relative w-20 h-20 rounded-2xl overflow-hidden bg-surface-gray flex-shrink-0">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
          sizes="80px"
        />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[11px] text-text-light font-semibold uppercase tracking-wide">
          {product.brand}
        </p>
        <p className="text-[14px] text-text-black font-medium leading-snug truncate">
          {product.name}
        </p>
        <div className="mt-1">
          <PriceTag
            price={product.price}
            salePrice={product.salePrice}
            discount={product.discount}
            size="sm"
          />
        </div>
      </div>
    </div>
  );
}
