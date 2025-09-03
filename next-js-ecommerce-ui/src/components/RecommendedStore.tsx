"use client";

import { useRef, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { FiChevronLeft, FiChevronRight, FiHeart } from "react-icons/fi";
import "swiper/css";
import "swiper/css/navigation";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const stores = [
  { name: "Eco Market", image: "/images/eco market.webp", address: "House: 00, Road: 00, City‑000, Country", time: "2–5 days" },
  { name: "Online market", image: "/images/onlinemarket.webp", address: "House: 00, Road: 00, City‑000, Country", time: "2–3 hours" },
  { name: "Fresh supermarket", image: "/images/fresh supermarket.webp", address: "House: 00, Road: 00, City‑000, Country", time: "2–3 hours" },
  { name: "Fresh local", image: "/images/fresh local.webp", address: "House: 00, Road: 00, City‑000, Country", time: "2–3 hours" },
  { name: "Eorange", image: "/images/eorange.webp", address: "House: 00, Road: 00, City‑000, Country", time: "2–3 hours" },
  { name: "Family Supermarket", image: "/images/family supermarket.webp", address: "House: 00, Road: 00, City‑000, Country", time: "2–3 hours" },
  { name: "Organic Shop", image: "/images/organic shop.webp", address: "House: 00, Road: 00, City‑000, Country", time: "2–3 hours" },
];

export default function RecommendedStoreSlider() {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const swiperRef = useRef<any>(null);

  useEffect(() => {
    if (!swiperRef.current || !prevRef.current || !nextRef.current) return;

    swiperRef.current.params.navigation.prevEl = prevRef.current;
    swiperRef.current.params.navigation.nextEl = nextRef.current;
    swiperRef.current.navigation.init();
    swiperRef.current.navigation.update();
  }, []);

  return (
    <div className="relative max-w-7xl mx-auto bg-[#f9fbfc] py-6 px-4 md:px-12  dark:bg-gray-900 dark:text-white">
      <h2 className="text-xl md:text-2xl font-semibold text-gray-800 mb-6 dark:text-white">
        Recommended Store
      </h2>

     
      
<button
  ref={prevRef}
  aria-label="Previous"
  className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-green-600 text-white hover:bg-green-700 transition"
>
  <FiChevronLeft size={20} />
</button>

<button
  ref={nextRef}
  aria-label="Next"
  className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-green-600 text-white hover:bg-green-700 transition"
>
  <FiChevronRight size={20} />
</button>


      <TooltipProvider>
        <Swiper
          modules={[Navigation]}
          spaceBetween={20}
          slidesPerView={4}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          breakpoints={{
            320: { slidesPerView: 1.2 },
            480: { slidesPerView: 1.5 },
            640: { slidesPerView: 2.2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
            1280: { slidesPerView: 4 },
          }}
        >
          {stores.map((store, idx) => (
            <SwiperSlide
              key={idx}
              className=" bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all  dark:bg-gray-900 dark:text-white"
            >
              <div className="p-3 transition-transform duration-300 ease-in-out hover:scale-105 group">
                
                <div className="relative overflow-hidden rounded-md mb-3 ">
                  <img
                    src={store.image}
                    alt={store.name}
                    className="w-full h-32 object-cover rounded-md transition-transform duration-300 ease-in-out group-hover:scale-105 "
                  />

                 
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center ">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <button
                          aria-label="Add to wishlist"
                          className=""
                        >
                          <FiHeart size={24} className="text-white bg-white/50 p-1 w-9 h-9 rounded-sm cursor-pointer hover:bg-green-700" />
                        </button>
                      </TooltipTrigger>
                      <TooltipContent side="top" align="center">
                        Add to wishlist
                      </TooltipContent>
                    </Tooltip>
                  </div>
                </div>

                
                <h4 className="font-semibold text-gray-800 mb-1 text-sm md:text-base dark:text-white">
                  {store.name}
                </h4>
                <p className="text-xs text-gray-600 leading-snug dark:text-white">{store.address}</p>
                <p className="text-xs text-gray-500 mt-1 dark:text-white">{store.time}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </TooltipProvider>
    </div>
  );
}
