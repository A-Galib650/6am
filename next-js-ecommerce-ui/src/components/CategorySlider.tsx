'use client';

import { useRef, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import 'swiper/css';
import 'swiper/css/navigation';
import Link from 'next/link';



const categories = [
  { name: 'Spices',       image: '/images/spices.webp' },
  { name: 'Cooking',      image: '/images/cooking.webp' },
  { name: 'Household',    image: '/images/household.webp' },
  { name: 'Fresh',        image: '/images/fresh.webp' },
  { name: 'Dairy & Eggs', image: '/images/dairy & eggs.webp' },
  { name: 'Meat',         image: '/images/meat.webp' },
  { name: 'Seafood',      image: '/images/seafood.webp' },
  { name: 'Bakery',       image: '/images/bakery.webp' },
  { name: 'Beverages',    image: '/images/beverage.webp' },
  { name: 'Frozen',       image: '/images/frozen.webp' },
  { name: 'Pantry',       image: '/images/pantry.webp' },
  { name: 'Snacks',       image: '/images/snackes.webp' },
  { name: 'Health',       image: '/images/health.webp' },
  { name: 'Personal',     image: '/images/personal.webp' },
  { name: 'Baby care',    image: '/images/baby-care.webp' },
];

export default function CategorySlider() {
  const prevRef  = useRef<HTMLButtonElement>(null);
  const nextRef  = useRef<HTMLButtonElement>(null);
  const swiperRef = useRef<any>(null);

 
  useEffect(() => {
    if (!swiperRef.current || !prevRef.current || !nextRef.current) return;

    swiperRef.current.params.navigation.prevEl = prevRef.current;
    swiperRef.current.params.navigation.nextEl = nextRef.current;
    swiperRef.current.navigation.init();
    swiperRef.current.navigation.update();
  }, []);

  return (
    <div className="relative max-w-7xl mx-auto bg-[#f9fbfc] py-20 px-4 md:px-10 dark:bg-gray-900 ">
     
      <button
        ref={prevRef}
        aria-label="Previous"
        className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full
                   bg-green-600 text-white hover:bg-green-700 transition"
      >
        <FiChevronLeft size={20} />
      </button>

      <button
        ref={nextRef}
        aria-label="Next"
        className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full
                   bg-green-600 text-white hover:bg-green-700 transition"
      >
        <FiChevronRight size={20} />
      </button>

      
      <Swiper
        modules={[Navigation]}
        spaceBetween={22}
        slidesPerView="auto"
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        breakpoints={{
          320:  { slidesPerView: 2.5 },
          480:  { slidesPerView: 3.5 },
          768:  { slidesPerView: 5.5 },
          1024: { slidesPerView: 7.5 },
          1280: { slidesPerView: 8.5 },
        }}
      >
        {categories.map((cat) => (
        <SwiperSlide key={cat.name} className="!w-[130px]">


          
  <Link
    href={`/category/${encodeURIComponent(cat.name)}`}
    className="flex flex-col items-center bg-white rounded-lg
               shadow-sm border border-gray-200 py-4 px-2 hover:shadow-md group dark:bg-gray-900 hover:border-2"
  >
    <div className="mb-2 bg-gray-50 flex items-center justify-center rounded-md ">
      <img
        src={cat.image}
        alt={cat.name}
        className="object-contain w-full h-full transition-transform transform hover:scale-105"
      />
    </div>
    <p className="text-sm text-center font-medium text-gray-700 truncate group-hover:text-green-600 transition-colors dark:text-white dark:group-hover:text-green-600">
      {cat.name}
    </p>
  </Link>
</SwiperSlide>


        ))}
      </Swiper>
    </div>
  );
}
