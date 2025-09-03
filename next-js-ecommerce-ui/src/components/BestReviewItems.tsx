'use client';

import Image from 'next/image';
import { FiEye, FiHeart, FiShoppingBag, FiMenu } from 'react-icons/fi';
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';
import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import QuickViewModal from '@/components/ui/QuickViewModal-1';
import useAddToCartWithToast from "@/components/hooks/useAddToCartWithToast";

const categories = ['All', 'Health', 'Vegan', 'Cooking', 'Ghee', 'Fresh Product', 'Vegetables'];

const products = [
  {
    id: 1,
    image: '/images/chicken_tender_vegan.webp',
    gallery: [
      '/images/chicken_tender_vegan_1.png',
      '/images/chicken_tender_vegan_2.png',
    ],
    name: 'Chicken Tender Vegan',
    shop: 'Organic Shop',
    unit: 'Pack',
    price: 22.31,
    originalPrice: 23.0,
    sale: '3%',
    description: 'Delicious vegan chicken tender made from soy protein...',
    category: 'Vegan',
  },
  {
    id: 2,
    image: '/images/desi_cow_ghee.webp',
    gallery: [
      '/images/desi_ghee_image_back.png',
    ],
    name: 'Desi Cow Ghee',
    shop: 'Organic Store',
    unit: '1kg',
    price: 40,
    category: 'Cooking Ghee',
    description: 'Pure organic desi ghee made from cow milk...',
  },
  {
    id: 3,
    image: '/images/mini_pumpkins.webp',
    gallery: [
      '/images/mini_pumpkins_1.png',
      '/images/mini_pumpkins_2.png',
    ],
    name: 'Mini Pumpkins',
    shop: 'Organic Shop',
    unit: 'Kg',
    price: 6.0,
    description: 'Fresh organic mini pumpkins perfect for decoration or cooking.',
    category: 'Vegetables',
  },
];

export default function BestReviewedItems() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const handleAddToCart = useAddToCartWithToast();

  const handleQuickView = (product: any) => {
    setSelectedProduct(product);
  };

  const closeQuickView = () => {
    setSelectedProduct(null);
  };

  return (
    <TooltipProvider>
      <section className="bg-gray-50 px-4 py-10 relative dark:bg-gray-900">
        <div className="max-w-7xl mx-auto dark:bg-[#16292A]">
          <div className="flex justify-between items-start gap-4 mb-6">
            <h2 className="text-xl font-semibold">Best Reviewed Items</h2>

            <div className="relative lg:hidden">
              <button
                className="text-gray-700 z-50"
                onClick={() => setIsDrawerOpen(!isDrawerOpen)}
              >
                <FiMenu className="w-6 h-6 border-1 border-green-600 text-green-600 dark:text-green-600" />
              </button>

              {isDrawerOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white border rounded-md shadow-lg p-4 z-40 dark:bg-gray-900">
                  <h3 className="text-sm font-semibold mb-2">Categories</h3>
                  <div className="flex flex-col gap-2 text-sm">
                    {categories.map((cat, idx) => (
                      <button
                        key={idx}
                        className={`text-left px-3 py-2 rounded ${cat === 'All' ? 'bg-green-100 text-green-700' : 'hover:text-green-700'}`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="hidden lg:flex flex-wrap gap-4 text-sm font-medium text-gray-600 dark:text-white">
              {categories.map((cat, idx) => (
                <button
                  key={idx}
                  className={`px-3 py-1 rounded-full ${cat === 'All' ? 'bg-green-100 text-green-700' : 'hover:text-green-700'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Desktop grid */}
          <div className="hidden lg:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
            <div className="hidden md:block bg-orange-50 rounded-xl p-2 flex flex-col justify-between shadow-2xl">
              <Image
                src="/images/organic_fresh_vegetable.png"
                alt="Vegetables"
                width={300}
                height={100}
                className="w-full h-100 object-contain"
              />
            </div>

            {products.map((product) => (
              <div
                key={product.id}
                className="bg-gray rounded-xl shadow-sm p-4 relative group hover:shadow-md transition text-center shadow-2xl"
              >
                {product.sale && (
                  <div className="absolute top-3 left-3 bg-red-100 text-red-600 text-xs px-2 py-0.5 rounded font-semibold z-10">
                    {product.sale}
                  </div>
                )}

                <div className="relative overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={300}
                    height={300}
                    className="w-full h-48 object-contain transform transition-transform duration-300 group-hover:scale-105 mx-auto"
                  />

                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-3 transition-opacity rounded-xl">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <FiEye
                          onClick={() => handleQuickView(product)}
                          className="text-white bg-white/50 p-1 w-9 h-9 rounded-sm cursor-pointer hover:bg-green-700"
                        />
                      </TooltipTrigger>
                      <TooltipContent side="top">Quick View</TooltipContent>
                    </Tooltip>

                    <Tooltip>
                      <TooltipTrigger asChild>
                        <FiHeart className="text-white bg-white/50 p-1 w-9 h-9 rounded-sm cursor-pointer hover:bg-green-700" />
                      </TooltipTrigger>
                      <TooltipContent side="top">Add to Wishlist</TooltipContent>
                    </Tooltip>

                    <Tooltip>
                      <TooltipTrigger asChild>
                        <FiShoppingBag
                          className="text-white bg-white/50 p-1 w-9 h-9 rounded-sm cursor-pointer hover:bg-green-700"
                          onClick={() =>
                            handleAddToCart({
                              id: product.id,
                              name: product.name, 
                              price: product.price,
                              image: product.image,
                            })
                          }
                        />
                      </TooltipTrigger>
                      <TooltipContent side="top">Add to Cart</TooltipContent>
                    </Tooltip>
                  </div>
                </div>

                <div className="mt-4 space-y-1 text-sm">
                  <p className="text-gray-500">{product.shop}</p>
                  <h4 className="font-medium text-base">{product.name}</h4>
                  <p className="text-gray-500">{product.unit}</p>
                  <div className="text-green-600 font-bold">
                    ${product.price.toFixed(2)}{' '}
                    {product.originalPrice && (
                      <span className="text-gray-400 font-normal line-through ml-1">
                        ${product.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Swiper */}
          <div className="lg:hidden mt-6">
            <Swiper
              spaceBetween={16}
              slidesPerView={1.2}
              breakpoints={{
                640: { slidesPerView: 1.5 },
                768: { slidesPerView: 2 },
              }}
            >
              {products.map((product) => (
                <SwiperSlide key={product.id}>
                  <div className="bg-gray rounded-xl shadow-sm p-4 relative group hover:shadow-md transition text-center">
                    {product.sale && (
                      <div className="absolute top-3 left-3 bg-red-100 text-red-600 text-xs px-2 py-0.5 rounded font-semibold z-10">
                        {product.sale}
                      </div>
                    )}

                    <div className="relative overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.name}
                        width={300}
                        height={300}
                        className="w-full h-48 object-contain transform transition-transform duration-300 group-hover:scale-105 mx-auto"
                      />

                      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-3 transition-opacity rounded-xl">
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <FiEye
                              onClick={() => handleQuickView(product)}
                              className="text-white bg-white/50 p-1 w-9 h-9 rounded-sm cursor-pointer hover:bg-green-700"
                            />
                          </TooltipTrigger>
                          <TooltipContent side="top">Quick View</TooltipContent>
                        </Tooltip>

                        <Tooltip>
                          <TooltipTrigger asChild>
                            <FiHeart className="text-white bg-white/50 p-1 w-9 h-9 rounded-sm cursor-pointer hover:bg-green-700" />
                          </TooltipTrigger>
                          <TooltipContent side="top">Add to Wishlist</TooltipContent>
                        </Tooltip>

                        <Tooltip>
                          <TooltipTrigger asChild>
                            <FiShoppingBag
                              className="text-white bg-white/50 p-1 w-9 h-9 rounded-sm cursor-pointer hover:bg-green-700"
                             onClick={() => handleAddToCart(product)}

                            />
                          </TooltipTrigger>
                          <TooltipContent side="top">Add to Cart</TooltipContent>
                        </Tooltip>
                      </div>
                    </div>

                    <div className="mt-4 space-y-1 text-sm">
                      <p className="text-gray-500">{product.shop}</p>
                      <h4 className="font-medium text-base">{product.name}</h4>
                      <p className="text-gray-500">{product.unit}</p>
                      <div className="text-green-600 font-bold">
                        ${product.price.toFixed(2)}{' '}
                        {product.originalPrice && (
                          <span className="text-gray-400 font-normal line-through ml-1">
                            ${product.originalPrice.toFixed(2)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>

        {/* Quick View Modal */}
        {selectedProduct && (
          <QuickViewModal product={selectedProduct} onClose={closeQuickView} />
        )}
      </section>
    </TooltipProvider>
  );
}
