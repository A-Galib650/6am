"use client"

import { useRef, useEffect } from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination } from "swiper/modules"
import { FiChevronLeft, FiChevronRight, FiHeart } from "react-icons/fi"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import { Button } from "./ui/button"
import { FaArrowRight } from "react-icons/fa"
import Image from "next/image"

export default function HighlightsSlider() {
  const prevRef = useRef<HTMLButtonElement>(null)
  const nextRef = useRef<HTMLButtonElement>(null)
  const swiperRef = useRef<any>(null)

  useEffect(() => {
    if (!swiperRef.current || !prevRef.current || !nextRef.current) return

    swiperRef.current.params.navigation.prevEl = prevRef.current
    swiperRef.current.params.navigation.nextEl = nextRef.current
    swiperRef.current.navigation.init()
    swiperRef.current.navigation.update()
  }, [])

  return (
    <div className="relative max-w-7xl mx-auto py-8 px-4 md:px-8 ">
      <h2 className="text-2xl font-semibold text-gray-800 mb-2 dark:text-white">Highlights for you</h2>
      <p className="text-gray-500 mb-6 dark:text-white">See our most popular store and items</p>

      
      <button
        ref={prevRef}
        aria-label="Previous"
        className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-green-600 text-white p-2 rounded-full hover:bg-green-700 transition"
      >
        <FiChevronLeft size={20} />
      </button>

      <button
        ref={nextRef}
        aria-label="Next"
        className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-green-600 text-white p-2 rounded-full hover:bg-green-700 transition"
      >
        <FiChevronRight size={20} />
      </button>

      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={20}
        slidesPerView={1.2}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 1 },
          1024: { slidesPerView: 3 },
        }}
        pagination={{ clickable: true }}
        
      >
        
        <SwiperSlide className="hidden">
          <div className="bg-white h-80 shadow-md rounded-xl p-4 dark:bg-gray-900 dark:text-white">
            <video
              controls 
              autoPlay
              preload="auto"
              className="rounded-lg w-full mb-4"
              poster="/thumbnail.jpg"
            >
              <source src="/images/highlights.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <div className="flex">
            <div >
            <h3 className="font-bold text-lg">Half Off, Full Clean</h3>
            <p className="text-sm text-gray-500">
              Grab cleaning essentials at half the price and make your home shine!
            </p>
            </div>
            <div>
            <Button variant="outline" className="mt-7 text-green-500 border-green-500 hover:text-green-500"><FaArrowRight /></Button>
          </div>
          </div>
          </div>
        </SwiperSlide>

        
       

          <SwiperSlide>
  <div className="bg-white h-80 shadow-md rounded-xl p-4 dark:bg-gray-900 dark:text-white">
    <img
      src="/images/fresh picks.webp"
      alt="Fruits"
      className="w-full h-50 object-contain mb-4"
    />

    <div className="flex items-start justify-between gap-4">
      <div className="rounded-full border-1 border-green-500">
        <Image
          src="/images/trolly.png"
          alt="Trolley"
          width={70}
          height={80}
          className="rounded-full"
        />
      </div>
      <div className="flex-1">
        <h3 className="font-bold text-lg">Fresh Picks, Zero...</h3>
        <p className="text-sm text-gray-500 dark:text-white">
          Enjoy free delivery on all your favorite fruits and vegetables.
        </p>
      </div>
      <button
        aria-label="Add to wishlist"
        className="bg-white border border-gray-300 hover:bg-green-500 hover:text-white p-1 rounded-full transition-colors"
      >
        <FiHeart size={20} className="text-gray-600 hover:text-white" />
      </button>
    </div>
  </div>
</SwiperSlide>


        
        <SwiperSlide>
          <div className="bg-white h-80 shadow-md rounded-xl p-4 dark:bg-gray-900 dark:text-white">
    <img
      src="/images/fresh your workshop.webp"
      alt="Fruits"
      className="w-full h-50 object-contain mb-4"
    />

    <div className="flex items-start justify-between gap-4">
      <div className="rounded-full border-1 border-green-500">
        <Image
          src="/images/bag.png"
          alt="Trolley"
          width={70}
          height={80}
          className="rounded-full"
        />
      </div>
      <div className="flex-1">
        <h3 className="font-bold text-lg">Refresh Your...</h3>
        <p className="text-sm text-gray-500 dark:text-white">
          Save $50 on our best-selling air fresheners.
        </p>
      </div>
      <button
        aria-label="Add to wishlist"
        className="bg-white border border-gray-300 hover:bg-green-500 hover:text-white p-1 rounded-full transition-colors "
      >
        <FiHeart size={20} className="text-gray-600 hover:text-white " />
      </button>
    </div>
  </div>
        </SwiperSlide>
      </Swiper>
    </div>
  )
}
