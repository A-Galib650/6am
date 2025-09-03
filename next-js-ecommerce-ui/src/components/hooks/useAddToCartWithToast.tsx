
"use client";

import { useCart } from "@/components/shopping_cart/CartContext";
import toast from "react-hot-toast";
import Image from "next/image";

export default function useAddToCartWithToast() {
  const { addToCart } = useCart();

  const handleAddToCart = (product: { 
    id: number; 
    name: string; 
    price: number; 
    image: string 
  }) => {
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

  return handleAddToCart;
}
