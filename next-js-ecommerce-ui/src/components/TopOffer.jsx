'use client';

import Image from 'next/image';
import { FiStar } from 'react-icons/fi';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

const offers = [
  {
    id: 1,
    title: 'Smart Shopping',
    subtitle: 'Convenient Online Shopping For Everyday Needs.',
    image: '/images/smart_shopping.webp',
    delivery: '2–3 hours',
    discount: '10%',
  },
  {
    id: 2,
    title: 'Morning Mart',
    subtitle: 'Start Your Day With Fresh Groceries.',
    image: '/images/morning_mart.webp',
    delivery: '3–5 days',
    discount: '15%',
  },
  {
    id: 3,
    title: 'Fresh local',
    subtitle: 'Locally Sourced Groceries For Healthy Living.',
    image: '/images/fresh_local.webp',
    delivery: '2–3 hours',
    discount: '15%',
  },
];

export default function TopOffers() {
  return (
    <section className="max-w-7xl mx-auto bg-green-100 rounded-xl p-4 md:p-6 mt-4 dark:bg-[#16292A]">
      <div className="flex items-center justify-between mb-4 ">
        <h2 className="text-xl md:text-2xl font-semibold flex items-center gap-2">
          <span>🔥</span> Top Offers Near Me
        </h2>
        <a href="#" className="text-green-600 font-semibold text-sm hover:underline">
          See All
        </a>
      </div>

     
      <div className="block md:hidden ">
        <Swiper
          slidesPerView={1}
          spaceBetween={12}
          loop={true}
          autoplay={{
            delay: 4500,
            disableOnInteraction: false,
          }}
          modules={[Autoplay]}
        >
          {offers.map((offer) => (
            <SwiperSlide key={offer.id}>
              <div className="bg-white rounded-lg p-4 shadow-sm ">
                <div className="aspect-[4/2] mb-2 relative rounded-md overflow-hidden ">
                  <Image
                    src={offer.image}
                    alt={offer.title}
                    layout="fill"
                    objectFit="cover"
                  />
                </div>
                <h3 className="font-semibold text-sm">{offer.title}</h3>
                <p className="text-xs text-gray-500 mt-1">{offer.delivery}</p>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center text-green-600 text-sm">
                    <FiStar className="mr-1" />
                    <span>0</span>
                  </div>
                  <div className="bg-green-200 text-green-800 text-xs font-bold px-2 py-1 rounded-full ">
                    {offer.discount} off
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      
      <div className="hidden md:grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {offers.map((offer) => (
          <div key={offer.id} className="bg-white rounded-lg p-4 shadow-sm dark:bg-[#16292A]">
            <div className="aspect-[4/2] mb-2 relative rounded-md overflow-hidden">
              <Image
                src={offer.image}
                alt={offer.title}
                layout="fill"
                objectFit="cover"
              />
            </div>
            <h3 className="font-semibold text-sm md:text-base">{offer.title}</h3>
            <p className="text-xs text-gray-500 mt-1">{offer.delivery}</p>
            <div className="flex items-center justify-between mt-2">
              <div className="flex items-center text-green-600 text-sm">
                <FiStar className="mr-1" />
                <span>0</span>
              </div>
              <div className="bg-green-200 text-green-800 text-xs font-bold px-2 py-1 rounded-full">
                {offer.discount} off
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
