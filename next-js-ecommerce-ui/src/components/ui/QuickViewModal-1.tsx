"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { FiX, FiHeart } from "react-icons/fi";
import { PurchaseActions } from "@/components/purchase-actions";
import { useCart } from "@/components/shopping_cart/CartContext";
import toast from "react-hot-toast";

export interface Product {
  id: number;
  name: string;
  image: string;
  gallery?: string[];
  title?: string; // made optional since some products only have name
  shop?: string;
  unit?: string;
  price: number | string;
  originalPrice?: number | string;
  sale?: string;
  description?: string;
  category?: string;
}

export default function QuickViewModal({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const [selectedImage, setSelectedImage] = useState(product.image);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
  const [showZoom, setShowZoom] = useState(false);
  const imgRef = useRef<HTMLDivElement>(null);

  const { addToCart } = useCart();

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = imgRef.current?.getBoundingClientRect();
    if (!rect) return;
    const { left, top, width, height } = rect;
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPosition({ x, y });
  };

  const formatPrice = (val: number | string | undefined): string => {
    if (typeof val === "number") return `$${val.toFixed(2)}`;
    if (typeof val === "string") {
      const cleaned = val.replace(/[^0-9.]/g, "");
      const parsed = parseFloat(cleaned);
      return isNaN(parsed) ? "N/A" : `$${parsed.toFixed(2)}`;
    }
    return "N/A";
  };

  const getNumericPrice = (): number => {
    if (typeof product.price === "number") return product.price;
    if (typeof product.price === "string") {
      const cleaned = product.price.replace(/[^0-9.]/g, "");
      const parsed = parseFloat(cleaned);
      return isNaN(parsed) ? 0 : parsed;
    }
    return 0;
  };

  const handleAddToCart = (qty: number) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: getNumericPrice(),
      quantity: qty,
      image: product.image,
    });

    toast.custom(
      (t) => (
        <div
          className={`bg-white text-black py-1 rounded-lg shadow-lg w-72 relative overflow-hidden transition-all ${
            t.visible ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="flex items-center justify-center">
            <Image src="/images/Success.gif" alt="Success" width={40} height={40} />
            <span>Added to cart successfully!</span>
          </div>
          <div className="absolute bottom-0 left-0 h-1 bg-green-600 animate-progress" />
        </div>
      ),
      { duration: 1450 }
    );

    setTimeout(() => {
      onClose();
    }, 300);
  };

  const handleBuyNow = (qty: number) => {
    alert(`Buying ${qty} ${product.name} now!`);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex justify-center items-center p-2 sm:p-4 overflow-y-auto">
      {/* Main container with white border in dark mode */}
      <div className="bg-white dark:bg-gray-900 w-full max-w-3xl max-h-[90vh] rounded-xl shadow-xl p-2 sm:p-4 relative overflow-y-auto border border-gray-200 dark:border-white">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 z-50 rounded-xl p-1 bg-white/80 backdrop-blur hover:bg-gray-300 text-gray-600 hover:text-red-500"
          aria-label="Close modal"
        >
          <FiX size={22} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {/* Left column: Images */}
          <div className="relative flex flex-col items-center">
            <div
              ref={imgRef}
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setShowZoom(true)}
              onMouseLeave={() => setShowZoom(false)}
              className="relative w-64 h-64 border rounded-lg overflow-hidden bg-white flex items-center justify-center"
            >
              <Image
                src={selectedImage}
                alt={product.title || product.name}
                width={256}
                height={256}
                className="object-contain w-full h-full"
              />
              <button className="absolute top-3 right-3 bg-white rounded-xl shadow">
                <FiHeart className="text-gray-500 p-1 hover:text-white hover:bg-green-600 w-7 h-7 rounded" />
              </button>
            </div>

            {showZoom && (
              <>
                <div className="hidden lg:block absolute top-0 left-full ml-4 w-72 h-64 border rounded-lg overflow-hidden shadow-lg bg-white z-50">
                  <div
                    className="w-full h-full bg-no-repeat bg-center bg-contain"
                    style={{
                      backgroundImage: `url('${encodeURI(selectedImage)}')`,
                      backgroundPosition: `${zoomPosition.x}% ${zoomPosition.y}%`,
                      backgroundSize: "300%",
                    }}
                  />
                </div>

                <div className="block lg:hidden mt-4 w-full h-64 border rounded-lg overflow-hidden shadow bg-white z-40">
                  <div
                    className="w-full h-full bg-no-repeat bg-center bg-contain"
                    style={{
                      backgroundImage: `url('${encodeURI(selectedImage)}')`,
                      backgroundPosition: `${zoomPosition.x}% ${zoomPosition.y}%`,
                      backgroundSize: "300%",
                    }}
                  />
                </div>
              </>
            )}

            <div className="flex gap-2 mt-3 flex-wrap justify-center dark:border-white">
              {[product.image, ...(product.gallery || [])].map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`border rounded-lg p-1 ${
                    selectedImage === img ? "border-green-600" : "border-gray-300"
                  }`}
                >
                  <Image src={img} alt="thumb" width={40} height={40} className="object-contain" />
                </button>
              ))}
            </div>
          </div>

          {/* Right column: Details */}
          <div className="space-y-2 text-sm sm:text-base">
            <p className="text-gray-500">{product.shop}</p>
            
            {/* ✅ Show both name and title */}
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">
              {product.name}
            </h2>
            {product.title && (
              <p className="text-sm text-gray-600 dark:text-gray-300">{product.title}</p>
            )}

            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="text-yellow-500">★★★★☆</span>
              <span className="text-gray-500">(4.0)</span>
              <span className="text-blue-600">In Stock</span>
              <span className="text-gray-400 hidden xs:inline">|</span>
              <span className="underline text-gray-500 cursor-pointer">1 Review</span>
            </div>

            <div className="text-2xl font-bold text-green-600">
              {formatPrice(product.price)}
            </div>

            <p className="text-sm text-gray-500 leading-snug">
              {product.description ||
                "Experience the rich, aromatic flavor of this product. A grocery staple."}
              <span className="text-green-600 ml-1 cursor-pointer">Read more</span>
            </p>

            {product.unit && (
              <p className="text-gray-500">
                Unit: <span className="font-medium">{product.unit}</span>
              </p>
            )}

            <PurchaseActions
              unitPrice={getNumericPrice()}
              currency="USD"
              min={1}
              onAddToCart={handleAddToCart}
              onBuyNow={handleBuyNow}
            />

            <div className="text-xs text-gray-500 pt-2">
              {product.category || "Groceries"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
