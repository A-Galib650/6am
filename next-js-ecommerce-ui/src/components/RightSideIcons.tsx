'use client';

import { useState } from 'react';
import Image from 'next/image';

const icons = [
  { name: 'Grocery', src: '/images/grocery.png' },
  { name: 'Pharmacy', src: '/images/pharmacy.png' },
  { name: 'Shop', src: '/images/shop.png' },
  { name: 'Food', src: '/images/food.png' },
  { name: 'Parcel', src: '/images/parcel.png' },
  { name: 'Rental', src: '/images/rental.png' },
];

export default function RightSideIcons() {
  const [active, setActive] = useState('Grocery');

  return (
    <div className="hidden lg:fixed lg:top-1/4 lg:right-2 lg:z-40 lg:bg-white lg:rounded-2xl lg:shadow-lg lg:py-4 lg:px-2 lg:flex lg:flex-col lg:space-y-4 lg:overflow-visible dark:bg-gray-900">
      {icons.map((item, idx) => {
        const isActive = active === item.name;

        return (
          <div
            key={idx}
            onClick={() => setActive(item.name)}
            className={`relative group w-16 h-16 flex items-center justify-center rounded-md cursor-pointer transition-all dark:bg-gray-700
              ${isActive
                ? 'bg-green-100 border-2 border-green-600 shadow-inner '
                : 'bg-gray-50 hover:bg-[#D2FFEA] hover:border border-green-600'}
            `}
          >
            <Image
              src={item.src}
              alt={item.name}
              width={40}
              height={40}
              className="object-contain transition-transform duration-300 group-hover:scale-110 "
            />

            <span className="absolute right-[calc(100%+10px)] top-1/2 -translate-y-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-50 whitespace-nowrap ">
              {item.name}
            </span>
          </div>
        );
      })}
    </div>
  );
}
