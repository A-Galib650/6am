'use client';

import Image from 'next/image';

export default function JustForYou() {
  const items = [
    { src: '/images/juice and smoothe.webp', alt: 'Juice & Smoothie' },
    { src: '/images/baking.webp', alt: 'Baking' },
    { src: '/images/healthy breakfast.webp', alt: 'Healthy Breakfast' },
    { src: '/images/sweet treat.webp', alt: 'Sweet Treat' },
  ];

  return (
    <section className="bg-gray px-4 py-10 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-xl font-semibold mb-10 dark:text-white">Just For You</h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((img, i) => (
            <div
              key={i}
              className=" rounded-lg overflow-hidden w-full h-[200px] flex items-center justify-center"
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={200}
                height={200}
                className="object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
