"use client";

import "keen-slider/keen-slider.min.css";
import { useKeenSlider } from "keen-slider/react";
import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { FaShoppingBag } from "react-icons/fa";
import { FiChevronLeft, FiChevronRight, FiEye, FiHeart } from "react-icons/fi";
import { useCart } from "@/components/shopping_cart/CartContext";
import toast from "react-hot-toast";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import QuickViewModal, { Product } from "@/components/ui/QuickViewModal-1";

const products: Product[] = [
 {
    id: 1,
    name: "Chicken Tender Vegan",
    price: 300,
    unit: "Kg",
    image: "/images/chicken tender.webp",
    title: "Chicken Tender Vegan",
    shop: "Fresh Farm",
    description: "Delicious vegan chicken tender.",
    category: "Meat",
  },
  {
    id: 2,
    name: "Fresh Watermelon",
    price: 300,
    unit: "Kg",
    image: "/images/water melon.webp",
    title: "Fresh Watermelon",
    shop: "Fruit Shop",
    description: "Juicy and fresh watermelon.",
    category: "Fruit",
  },
  {
    id: 3,
    name: "Organic bananas",
    price: 300,
    unit: "Kg",
    image: "/images/organic banana.webp",
    title: "Organic Bananas",
    shop: "Organic Store",
    description: "Fresh organic bananas.",
    category: "Fruit",
  },
  {
    id: 4,
    name: "Pillsbury Best Whole Wheat Flour",
    price: 300,
    unit: "Kg",
    image: "/images/pillsbury.webp",
    title: "Whole Wheat Flour",
    shop: "Pillsbury",
    description: "High quality whole wheat flour.",
    category: "Grocery",
  },
  {
    id: 5,
    name: "Lotus Biscoff Cookies",
    price: 45,
    unit: "Kg",
   
    image: "/images/lotus.webp",
    title: "Lotus Biscoff Cookies",
    shop: "Cookie Factory",
    description: "Crunchy and delicious cookies.",
    category: "Snacks",
  },
   { id: 6, 
    name: "Desi Cow Ghee", 
    price: 40, 
    unit: "Kg",
     image: "/images/desi cow.webp",
    title: "Whole Wheat Flour",
    shop: "Pillsbury",
    description: "High quality whole wheat flour.",
    category: "Grocery", },

  { id: 7, name: "Fresh Green Peas", price: 1000, unit: "Kg", image: "/images/fresh green.webp",title: "Whole Wheat Flour",
    shop: "Pillsbury",
    description: "High quality whole wheat flour.",
    category: "Grocery", },
  { id: 8, name: "Orbit Fresh Mint", price: 300, unit: "Pack", image: "/images/orbit.webp",title: "Whole Wheat Flour",
    shop: "Pillsbury",
    description: "High quality whole wheat flour.",
    category: "Grocery", },
  { id: 9, name: "Big Cantaloupe", price: 3, unit: "Kg", image: "/images/big panta.webp",title: "Whole Wheat Flour",
    shop: "Pillsbury",
    description: "High quality whole wheat flour.",
    category: "Grocery", },
  { id: 10, name: "Barilla Protein Pasta", price: 3, unit: "Kg", image: "/images/barilla protein.webp",  title: "Whole Wheat Flour",
    shop: "Pillsbury",
    description: "High quality whole wheat flour.",
    category: "Grocery", },
];

function chunkArray<T>(arr: T[], size: number): T[][] {
  return Array.from({ length: Math.ceil(arr.length / size) }, (_, i) =>
    arr.slice(i * size, i * size + size)
  );
}

interface ProductCardProps {
  product: Product;
  wished: boolean;
  onToggleWish: (id: number) => void;
  onQuickView: (id: number) => void;
}

function ProductCard({ product, wished, onToggleWish, onQuickView }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: Number(product.price),
      quantity: 1,
      image: product.image,
    });

    toast.custom(
      (t) => (
        <div
          className={`bg-white text-black py-2 px-4 rounded-lg shadow-lg w-72 flex items-center gap-2 relative overflow-hidden transition-all ${
            t.visible ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src="/images/Success.gif"
            alt="Success"
            width={40}
            height={40}
          />
          <span>Added to cart successfully!</span>
          <div className="absolute bottom-0 left-0 h-1 bg-green-600 animate-progress" />
        </div>
      ),
      { duration: 1450 }
    );
  };

  return (
    <div className="relative flex bg-[#FCFCFD] rounded-xl shadow-lg items-center p-2 group dark:bg-gray-900 dark:text-white">
      <div className="relative w-40 h-40 flex-shrink-0 overflow-hidden rounded-lg">
        <Image
          src={product.image}
          alt={product.name}
          width={160}
          height={160}
          className="object-contain w-full h-full transition-transform duration-300 group-hover:scale-105"
        />

        <div className="absolute inset-0 hidden group-hover:flex items-center justify-center gap-2 bg-black/50 transition-opacity">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  onClick={() => onQuickView(product.id)}
                  className="flex items-center justify-center text-white bg-white/50 p-1 w-9 h-9 rounded-sm cursor-pointer hover:bg-green-700"
                >
                  <FiEye />
                </button>
              </TooltipTrigger>
              <TooltipContent side="top">
                <p>Quick View</p>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  onClick={() => onToggleWish(product.id)}
                  aria-pressed={wished}
                  className="flex items-center justify-center text-white bg-white/50 p-1 w-9 h-9 rounded-sm cursor-pointer hover:bg-green-700"
                >
                  <FiHeart className={wished ? "text-red-500" : ""} />
                </button>
              </TooltipTrigger>
              <TooltipContent side="top">
                <p>{wished ? "Remove from Wishlist" : "Add to Wishlist"}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </div>

      <div className="ml-4 flex-1">
        <h3 className="text-sm font-semibold text-gray-800 mb-1 dark:text-white">
          {product.name}
        </h3>
        <p className="text-xs text-gray-400 dark:text-white">start from</p>
        <p className="text-green-600 font-bold text-sm dark:text-white">
          ${typeof product.price === "number" ? product.price.toFixed(2) : product.price}
        </p>
        <p className="text-xs text-gray-400 dark:text-white">{product.unit}</p>
      </div>

      <button
        type="button"
        className="bg-green-500 text-white rounded-full p-2 mr-2 hover:bg-green-600 mt-20"
        onClick={handleAddToCart}
      >
        <FaShoppingBag size={16} className="cursor-pointer" />
      </button>
    </div>
  );
}

export default function ProductGridSlider() {
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const toggleWish = useCallback((id: number) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  }, []);

  const handleQuickView = useCallback(
    (id: number) => {
      const product = products.find((p) => p.id === id) ?? null;
      setQuickViewProduct(product);
    },
    [setQuickViewProduct]
  );

  const closeQuickView = () => {
    setQuickViewProduct(null);
  };

  const [chunkSize, setChunkSize] = useState<number>(9);
  useEffect(() => {
    const update = () => {
      setChunkSize(window.innerWidth < 1024 ? 2 : 9);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const slides = chunkArray(products, chunkSize);

  const [sliderRef, instanceRef] = useKeenSlider<HTMLDivElement>({
    slides: { perView: 1 },
  });

  const goPrev = () => instanceRef.current?.prev();
  const goNext = () => instanceRef.current?.next();

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-1 dark:text-white">
        Most Popular Items
      </h2>
      <p className="text-center text-gray-500 mb-8 dark:text-white">
        We provide best quality & fresh grocery items near your location
      </p>

      <div className="relative">
        <div ref={sliderRef} className="keen-slider">
          {slides.map((group, index) => (
            <div key={index} className="keen-slider__slide">
              <div
                className={
                  chunkSize === 2
                    ? "grid grid-cols-1 sm:grid-cols-2 gap-4"
                    : "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
                }
              >
                {group.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    wished={wishlist.includes(product.id)}
                    onToggleWish={toggleWish}
                    onQuickView={handleQuickView}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous"
          className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-green-600 text-white hover:bg-green-700 transition"
        >
          <FiChevronLeft size={20} />
        </button>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next"
          className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-green-600 text-white hover:bg-green-700 transition"
        >
          <FiChevronRight size={20} />
        </button>
      </div>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <QuickViewModal product={quickViewProduct} onClose={closeQuickView} />
      )}
    </div>
  );
}
