'use client';

import Image from 'next/image';

export default function EarnWhileYouShop() {
  return (
    <section className="px-4 pb-6 bg-gray">
      <div className="max-w-7xl mx-auto">
        <div className="overflow-hidden  transition-transform duration-300 hover:scale-105">
          <Image
            src="/images/earn while you shop.webp"
            alt="Earn While You Shop"
            width={1200}
            height={400}
            className="w-full h-auto object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}
