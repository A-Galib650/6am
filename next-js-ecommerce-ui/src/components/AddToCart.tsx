'use client';

import { useState } from 'react';

interface AddToCartProps {
  price: number;
  onAdd: (qty: number) => void;
  initialQty?: number;
}

export default function AddToCart({ price, onAdd, initialQty = 1 }: AddToCartProps) {
  const [qty, setQty] = useState(initialQty);

  const increaseQty = () => setQty(qty + 1);
  const decreaseQty = () => qty > 1 && setQty(qty - 1);

  return (
    <div className="flex flex-col gap-2 w-full max-w-xs">
      <div className="flex border rounded-md overflow-hidden">
        <button
          onClick={decreaseQty}
          className="px-3 py-1 text-lg font-bold text-gray-700 bg-gray-200 hover:bg-gray-300 transition"
          aria-label="Decrease quantity"
        >
          -
        </button>
        <div className="px-4 py-1 bg-white text-gray-900 select-none text-center w-12">
          {qty.toString().padStart(2, '0')}
        </div>
        <button
          onClick={increaseQty}
          className="px-3 py-1 text-lg font-bold text-gray-700 bg-gray-200 hover:bg-gray-300 transition"
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>

      <div className="text-gray-700 text-sm">
        Total: <span className="font-semibold text-green-600">${(qty * price).toFixed(2)}</span>
      </div>

      <button
        onClick={() => onAdd(qty)}
        className="bg-green-600 hover:bg-green-700 text-white rounded-md px-4 py-2 font-semibold transition"
        aria-label="Add to cart"
      >
        Add to Cart
      </button>
    </div>
  );
}
