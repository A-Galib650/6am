'use client';

import { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import Image from 'next/image';
import { FiChevronLeft, FiChevronRight, FiHeart } from 'react-icons/fi';
import { FaStar, FaRegStar } from 'react-icons/fa';
import 'swiper/css';
import 'swiper/css/navigation';

type Store = {
  id: number;
  name: string;
  banner: string;
  icon: string;
  desc: string;
  rating: number;
};

const allStores: Record<'Popular' | 'Top Rated' | 'New', Store[]> = {
  Popular: [
    {
      id: 1,
      name: 'Supermarket',
      banner: '/images/family-supermarket.webp',
      icon: '/images/supermarket-icon.webp',
      desc: 'Quality Groceries For Your Everyday Needs.',
      rating: 3,
    },
    {
      id: 2,
      name: 'Veggie Market',
      banner: '/images/veggiemarket.webp',
      icon: '/images/veggie market-icon.webp',
      desc: 'Eco-Friendly Products For Sustainable Living.',
      rating: 4,
    },
    {
      id: 3,
      name: 'Family Supermarket',
      banner: '/images/supermarket.webp',
      icon: '/images/family supermarket-icon.webp',
      desc: 'Eco-Friendly Products For Sustainable Living.',
      rating: 5,
    },
  ],
  'Top Rated': [
    {
      id: 4,
      name: 'Eco Market',
      banner: '/images/eco-market.webp',
      icon: '/images/eco-market-icon.webp',
      desc: 'Eco-Friendly Products For Sustainable Living.',
      rating: 5,
    },
    {
      id: 5,
      name: 'Online market',
      banner: '/images/onlinemarket.webp',
      icon: '/images/online-market-icon.webp',
      desc: 'Shop Online For Fresh, Delivered Products.',
      rating: 4,
    },
  ],
  New: [
    {
      id: 6,
      name: 'Fresh supermarket',
      banner: '/images/fresh-supermarket.webp',
      icon: '/images/fresh-supermarket-icon.webp',
      desc: 'Your Daily Source Of Fresh Essentials.',
      rating: 3,
    },
    {
      id: 7,
      name: 'Vegan Market',
      banner: '/images/vegan market.webp',
      icon: '/images/vegan-market-icon.webp',
      desc: 'Your Daily Source Of Fresh Essentials.',
      rating: 2,
    },
    {
      id: 8,
      name: 'Online Market',
      banner: '/images/online market.webp',
      icon: '/images/online-market-icon.webp',
      desc: 'Your Daily Source Of Fresh Essentials.',
      rating: 2,
    },
    {
      id: 9,
      name: 'Fresh Supermarket',
      banner: '/images/fresh-supermarket.webp',
      icon: '/images/fresh-supermarket-icon.webp',
      desc: 'Your Daily Source Of Fresh Essentials.',
      rating: 5,
    },
     {
      id: 9,
      name: 'Vegan Market',
      banner: '/images/vegan market.webp',
      icon: '/images/vegan-market-icon.webp',
      desc: 'Your Daily Source Of Fresh Essentials.',
      rating: 4,
    },
  ],
};

export default function BestStoreNearby() {
  const [activeTab, setActiveTab] = useState<'Popular' | 'Top Rated' | 'New'>('Popular');
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  const stores = allStores[activeTab];

  return (
    <section className="bg-gray-50 px-4 py-10 dark:bg-gray-900 dark:text-white">
      <div className="max-w-7xl mx-auto relative">
       
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">Best Store Nearby</h2>
          <div className="flex gap-4 text-sm">
            {(['Popular', 'Top Rated', 'New'] as const).map((tab) => (
              <button
                key={tab}
                className={`font-medium ${
                  activeTab === tab ? 'text-green-600 underline' : 'text-gray-500'
                }`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        
        <div className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 z-10">
          <button ref={prevRef} className="p-2 bg-green-600 rounded-full shadow">
            <FiChevronLeft size={20} />
          </button>
        </div>
        <div className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 z-10">
          <button ref={nextRef} className="p-2 bg-green-600 rounded-full shadow">
            <FiChevronRight size={20} />
          </button>
        </div>

        
        <Swiper
          spaceBetween={16}
          slidesPerView={1.2}
          breakpoints={{
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onBeforeInit={(swiper) => {
            if (typeof swiper.params.navigation !== 'boolean' && swiper.params.navigation) {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
            }
          }}
          modules={[Navigation]}
          className="pb-4"
        >
          {stores.map((store) => (
            <SwiperSlide key={store.id}>
              <div className="bg-white border rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 group relative">
                
                <div className="relative w-full h-32 overflow-hidden">
                  <Image
                    src={store.banner}
                    alt={store.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

               
                <div className="absolute top-2 right-2 z-10">
                  <button className="p-1 rounded-full bg-white shadow hover:text-white hover:bg-green-600 dark:bg-gray-900">
                    <FiHeart size={16} />
                  </button>
                </div>

               
                <div className="p-4 dark:bg-gray-900">
                  <div className="flex items-center gap-2 mb-1">
                    <Image
                      src={store.icon}
                      alt={`${store.name} icon`}
                      width={32}
                      height={32}
                      className="rounded"
                    />
                    <h3 className="font-semibold text-sm">{store.name}</h3>
                  </div>

                  
                  <div className="flex items-center text-green-600 text-xs mb-1">
                    {[1, 2, 3, 4, 5].map((i) =>
                      i <= store.rating ? <FaStar key={i} /> : <FaRegStar key={i} />
                    )}
                  </div>

                  <p className="text-xs text-gray-500">{store.desc}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    House: 00, Road: 00, City-000, Country
                  </p>

                  <span className="inline-block mt-2 text-xs text-white bg-green-500 px-2 py-1 rounded">
                    1k+ km from you
                  </span>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
