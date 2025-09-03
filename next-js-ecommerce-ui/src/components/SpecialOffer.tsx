'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { FiEye, FiHeart, FiShoppingBag } from 'react-icons/fi';
import 'swiper/css';
import 'swiper/css/navigation';
import useAddToCartWithToast from "@/components/hooks/useAddToCartWithToast";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from './ui/tooltip';


import QuickViewModal, {
  Product as QVProduct, 
} from '@/components/ui/QuickViewModal-1';

export interface CarouselProduct {
  id: number;
  name: string;
  subTitle?: string;
  image: string;
  price: number;
  oldPrice?: number;
  discountPercent?: number;
  rating?: number;
  gallery?: string[];
}


interface Props {
  products?: CarouselProduct[];
  className?: string;
}


const defaultProducts: CarouselProduct[] = [
  {
    id: 1,
    name: 'Chicken Drumsticks',
    subTitle: 'Fresh local',
    image: '/images/chicken drumstick.webp',
    gallery: ['/images/chicken drum stick 1.png', '/images/chicken drumstick 2.png'],
    price: 3.4,
    oldPrice: 4.0,
    discountPercent: 15,
    rating: 4.2,
  },
  {
    id: 2,
    name: 'Chicken Frozen Meal',
    subTitle: 'Online shop',
    image: '/images/chicken frozen.webp',
    gallery: ['/images/chicken frozen meal.png'],
    price: 3.4,
    oldPrice: 4.0,
    discountPercent: 15,
    rating: 4.2,
  },
  {
    id: 3,
    name: 'Chicken Tender Vegan',
    subTitle: 'Organic shop',
    image: '/images/chicken tender.webp',
    gallery: ['/images/chicken_tender_vegan_1.png', '/images/chicken_tender_vegan_2.png'],
    price: 3.4,
    oldPrice: 4.0,
    discountPercent: 15,
    rating: 4.2,
  },
  {
    id: 4,
    name: 'Dove Whitening body spray',
    subTitle: 'Fresh local',
    image: '/images/dove whitining.webp',
    price: 3.4,
    oldPrice: 4.0,
    discountPercent: 15,
    rating: 4.2,
  },
  {
    id: 5,
    name: 'Ferrero Rocher Chocolate',
    subTitle: 'Fresh local',
    image: '/images/ferrero.webp',
    price: 3.4,
    oldPrice: 4.0,
    discountPercent: 15,
    rating: 4.2,
  },
  {
    id: 6,
    name: 'Great Value Vegetable',
    subTitle: 'Fresh local',
    image: '/images/great value.webp',
    gallery: ['/images/great_value_vegetable_1.png'],
    price: 3.4,
    oldPrice: 4.0,
    discountPercent: 15,
    rating: 4.2,
  },
  {
    id: 7,
    name: 'Heinz Tomato Ketchup',
    subTitle: 'Fresh local',
    image: '/images/heinz.webp',
    price: 3.4,
    oldPrice: 4.0,
    discountPercent: 15,
    rating: 4.2,
  },
  {
    id: 8,
    name: 'Barilla Orzo Pasta',
    subTitle: 'Fresh local',
    image: '/images/barilla orzo.webp',
    gallery: ['/images/Barilla Orzo Pasta.png'],
    price: 3.4,
    oldPrice: 4.0,
    discountPercent: 15,
    rating: 4.2,
  },
  {
    id: 9,
    name: 'Barilla Protein Pasta',
    subTitle: 'Fresh local',
    image: '/images/barilla protein.webp',
    price: 3.4,
    oldPrice: 4.0,
    discountPercent: 15,
    rating: 4.2,
  },
  {
    id: 10,
    name: 'Birds Eye Frozen Meal',
    subTitle: 'Fresh local',
    image: '/images/birds eye.webp',
    price: 3.4,
    oldPrice: 4.0,
    discountPercent: 15,
    rating: 4.2,
  },
  {
    id: 11,
    name: 'Blue Graps',
    subTitle: 'Fresh local',
    image: '/images/blue graps.webp',
    price: 3.4,
    oldPrice: 4.0,
    discountPercent: 15,
    rating: 4.2,
  },
  {
    id: 12,
    name: 'Boneless Chicken',
    subTitle: 'Fresh local',
    image: '/images/boneless.webp',
    gallery: ['/images/boneless chicken.png'],
    price: 3.4,
    oldPrice: 4.0,
    discountPercent: 15,
    rating: 4.2,
  },
  {
    id: 13,
    name: 'Brown Bread',
    subTitle: 'Fresh local',
    image: '/images/brown bread.webp',
    price: 3.4,
    oldPrice: 4.0,
    discountPercent: 15,
    rating: 4.2,
  },
  {
    id: 14,
    name: 'Britania Good Day Butter',
    subTitle: 'Fresh local',
    image: '/images/britannia.webp',
    gallery: ['/images/Britannia Good Day Butter Cookies.png'],
    price: 3.4,
    oldPrice: 4.0,
    discountPercent: 15,
    rating: 4.2,
  },
  {
    id: 15,
    name: 'Cheese Ravioli',
    subTitle: 'Fresh local',
    image: '/images/cheese ravioli.webp',
    gallery: ['/images/Cheese Ravioli.png'],
    price: 3.4,
    oldPrice: 4.0,
    discountPercent: 15,
    rating: 4.2,
  },
];



export default function SpecialOfferCarousel({
  products = defaultProducts,
  className = '',
}: Props) {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

 
  const [selectedProduct, setSelectedProduct] = useState<QVProduct | null>(null);

  const handleQuickView = (product: CarouselProduct) => {
   
    const converted: QVProduct = {
      id: product.id,
      name: product.name,
      image: product.image,
      gallery: product.gallery ?? [product.image],
      title: product.name,
      shop: product.subTitle ?? '6amMart',
      unit: '1 pc',
      price: product.price,
      originalPrice: product.oldPrice,
      sale: product.discountPercent
        ? `${product.discountPercent}% OFF`
        : undefined,
      description: 'No description available',
      category: 'General',
    };

    setSelectedProduct(converted);
  };

  return (
    <div className={`relative ${className}`}>
      <div className="flex max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold text-start text-gray-800 mb-1 dark:text-white">
          Special Offer
        </h2>
      </div>

      <Swiper
        modules={[Navigation, Autoplay]}
        onBeforeInit={(swiper) => {
          // @ts-ignore
          swiper.params.navigation.prevEl = prevRef.current;
          // @ts-ignore
          swiper.params.navigation.nextEl = nextRef.current;
        }}
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        loop
        slidesPerView={1}
        spaceBetween={16}
        breakpoints={{
          640: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 5,
          },
        }}
        className="py-4 max-w-7xl mx-auto"
      >
        {products.map((product) => (
          <SwiperSlide key={product.id} className="h-auto">
         
            <ProductCard product={product} onQuickView={handleQuickView} />
          </SwiperSlide>
        ))}
      </Swiper>

      {selectedProduct && (
        <QuickViewModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
}

interface ProductCardProps {
  product: CarouselProduct;
  onQuickView?: (product: CarouselProduct) => void;
  wished?: boolean;
  onToggleWish?: () => void;
}

function ProductCard({ product, wished, onToggleWish, onQuickView }: ProductCardProps) {
  const handleAddToCart = useAddToCartWithToast();

  const handleQuickView = (e: React.MouseEvent<SVGElement>) => {
    e.preventDefault();
    onQuickView?.(product);
  };

  return (
    <div className="relative group bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden h-full dark:bg-gray-900">
      {product.discountPercent !== undefined && (
        <span className="absolute top-2 left-2 z-10 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
          {product.discountPercent}%
        </span>
      )}

      <TooltipProvider>
        <div className="relative aspect-[4/3] w-full">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
            priority
          />

          <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-3 transition-opacity rounded-xl">
            <Tooltip>
              <TooltipTrigger asChild>
                <FiEye
                  className="text-white bg-white/50 p-1 w-9 h-9 rounded-sm cursor-pointer hover:bg-green-700"
                  onClick={handleQuickView}
                />
              </TooltipTrigger>
              <TooltipContent side="top">Quick View</TooltipContent>
            </Tooltip>


            <Tooltip>
              <TooltipTrigger asChild>
                <FiShoppingBag  className="text-white bg-white/50 p-1 w-9 h-9 rounded-sm cursor-pointer hover:bg-green-700" 
                onClick={() => handleAddToCart(product)}
                />
              </TooltipTrigger>
              <TooltipContent side="top">Add to Cart</TooltipContent>
            </Tooltip>
          </div>
        </div>
      </TooltipProvider>

      <div className="p-4 space-y-1">
        <h3 className="font-medium truncate" title={product.name}>
          {product.name}
        </h3>
        {product.subTitle && (
          <p className="text-sm text-gray-500 truncate" title={product.subTitle}>
            {product.subTitle}
          </p>
        )}
        <div className="flex justify-between">
          <div className="flex items-baseline gap-2 pt-1">
            <span className="font-bold text-green-600">
              ${product.price.toFixed(2)}
            </span>
            {product.oldPrice && (
              <del className="text-xs text-gray-400">
                ${product.oldPrice.toFixed(2)}
              </del>
            )}
          </div>

          {product.rating !== undefined && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-green-700 bg-green-100 px-2 py-0.5 rounded">
              ★ {product.rating.toFixed(1)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
