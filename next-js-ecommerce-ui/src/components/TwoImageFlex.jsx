'use client'

import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

export default function TwoImageFlex() {
  
  const slides = [
    {
      src: '/images/image1.png',
      alt: 'Image 1',
      width: 1000,
      height: 1000,
    },
    {
      src: '/images/image2.png',
      alt: 'Image 2',
      width: 600,
      height: 400,
    },
   
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
     
      <div className="md:hidden">
        <Swiper
          modules={[Pagination]}
          spaceBetween={16}        
          slidesPerView={1}
          pagination={{ clickable: true }}
          className="!pb-6"       
        >
          {slides.map((img) => (
            <SwiperSlide key={img.src}>
              <div className="relative overflow-hidden rounded-xl group">
                <Image
                  {...img}
                  className="object-cover w-full h-full scale-100 group-hover:scale-105 transition-transform duration-500"
                  priority
                />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      
      <div className="hidden md:flex gap-4">
        {slides.map((img) => (
          <div
            key={img.src}
            className="relative overflow-hidden rounded-xl group flex-1"
          >
            <Image
              {...img}
              className="object-cover w-full h-full scale-100 group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>
        ))}
      </div>
    </div>
  )
}
