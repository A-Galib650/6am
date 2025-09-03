'use client'

import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'

const slides = [
  {
    id: 1,
    image: '/images/nourish.webp',
    width: 614,
    height: 400,
  },
  {
    id: 2,
    image: '/images/fresh_grocaries.webp',
    width: 614,
    height: 400,
  },
  {
    id: 3,
    image: '/images/clean_home.webp',
    width: 614,
    height: 400,
  },
  {
    id: 4,
    image: '/images/more_grains.webp',
    width: 614,
    height: 400,
  },
]

export default function FourPromoBanner() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-7">
      {/* Small devices: 1 image per slide */}
      <div className="md:hidden">
        <Swiper
          modules={[Autoplay]}
          slidesPerView={1}
          spaceBetween={16}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop={true}
        >
          {slides.map((item) => (
            <SwiperSlide key={item.id}>
              <ImageCard
                image={item.image}
                width={item.width}
                height={item.height}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Medium and larger: 2 images per slide */}
      <div className="hidden md:block">
        <Swiper
          modules={[Autoplay]}
          slidesPerView={2}
          spaceBetween={20}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop={true}
        >
          {slides.map((item) => (
            <SwiperSlide key={item.id}>
              <ImageCard
                image={item.image}
                width={item.width}
                height={item.height}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  )
}

function ImageCard({
  image,
  width,
  height,
}: {
  image: string
  width: number
  height: number
}) {
  return (
    <div className="rounded-xl overflow-hidden bg-white shadow-md group transition-transform duration-500">
      <div className="flex justify-center items-center">
        <Image
          src={image}
          alt="Promo Image"
          width={width}
          height={height}
          className="rounded-xl object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    </div>
  )
}
