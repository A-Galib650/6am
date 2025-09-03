
'use client';

import { useState, useEffect, useRef } from 'react';
import { useCart } from '@/components/shopping_cart/CartContext';
import { FiX, FiPlus, FiMinus } from 'react-icons/fi';
import { IoBagCheck } from 'react-icons/io5';
import { RiDeleteBin6Line } from 'react-icons/ri';
import { MdAddShoppingCart } from 'react-icons/md';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import Image from 'next/image';

export default function CartDrawer() {
  const { items, isOpen, toggleCart, increaseQty, decreaseQty, removeFromCart, subtotal } = useCart();
  const drawerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (isOpen && drawerRef.current && !drawerRef.current.contains(event.target as Node)) {
        toggleCart();
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, toggleCart]);

  const showRemoveToast = () => {
    toast.custom(
      (t) => (
        <div className={`bg-white text-black py-1 rounded-lg shadow-2xl w-82 relative overflow-hidden transition-all b-2 ${t.visible ? "opacity-100" : "opacity-0"}`}>
          <div className="flex items-center gap-2 justify-center">
            <Image src="/images/delete success.gif" alt="Removed" width={40} height={40} />
            <span>Removed from cart successfully!</span>
          </div>
          <div className="absolute bottom-0 left-0 h-1 bg-green-600 animate-progress" />
        </div>
      ),
      { duration: 2000 }
    );
  };

  return (
    <div className={`fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white dark:bg-black shadow-lg z-50 transform transition-transform duration-300 ease-in-out dark:text-black ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
      <div ref={drawerRef} className="flex flex-col h-full">
        {/* Header */}
        <div className="p-4 border-b flex justify-between items-center bg-[#CDEBE2]">
          <div className="flex items-center space-x-2 text-green-800">
            <IoBagCheck className="w-5 h-5" />
            <h2 className="text-lg font-bold">Shopping Cart</h2>
          </div>
          <button onClick={toggleCart} className='flex items-center gap-1 cursor-pointer hover:bg-green-100 px-2 py-1 rounded'>
            <FiX className="w-5 h-5" /> Close
          </button>
        </div>

      
        <div className="p-4 space-y-4 max-h-[65vh] overflow-y-auto flex-1">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center mt-12">
              <div className="bg-green-50 p-6 rounded-full mb-4">
                <MdAddShoppingCart className="text-green-600 w-10 h-10" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-1 dark:text-white">Your cart is empty</h3>
              <p className="text-sm text-gray-500 mb-6 dark:text-white">No items added in your cart. Please add product to your cart list.</p>
              <button
                onClick={() => { toggleCart(); router.push('/'); }}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            items.map(item => (
              <div key={item.id} className="flex items-center justify-between border-b pb-2 dark:border-white">
                <div className="flex items-center space-x-2">
                  <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded" />
                  <div>
                    <p className="text-sm font-medium dark:text-white">{item.name}</p>
                    <p className="text-sm text-gray-600 dark:text-white">Unit price: ${item.price}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-1 ">
                  <button onClick={() => decreaseQty(item.id)}><FiMinus className='dark:text-white cursor-pointer'/></button>
                  <span className='dark:text-white'>{item.quantity}</span>
                  <button onClick={() => increaseQty(item.id)}><FiPlus className='dark:text-white cursor-pointer'/></button>
                  <button onClick={() => { removeFromCart(item.id); showRemoveToast(); }}>
                    <RiDeleteBin6Line className="text-red-500 cursor-pointer" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

       
        {items.length > 0 && (
          <div className="p-4 border-t mt-auto dark:border-white">
            <div className="flex justify-between text-lg dark:text-white font-semibold">
              <span>Subtotal:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

      

<button
  onClick={() => {
    toggleCart(); 
    router.push("/checkout/preview"); 
  }}
  className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white py-3 rounded cursor-pointer"
>
  Proceed To Checkout
</button>

          </div>
        )}
      </div>
    </div>
  );
}
