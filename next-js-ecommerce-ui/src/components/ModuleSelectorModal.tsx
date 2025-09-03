'use client';

import Image from 'next/image';
import { FaTimes } from 'react-icons/fa';

const modules = [
  { name: 'Grocery', src: '/images/grocery.png' },
  { name: 'Pharmacy', src: '/images/pharmacy.png' },
  { name: 'Shop', src: '/images/shop.png' },
  { name: 'Food', src: '/images/food.png' },
  { name: 'Parcel', src: '/images/parcel.png' },
  { name: 'Rental', src: '/images/rental.png' },
];

export default function ModuleSelectorModal({
  visible,
  setVisible,
  active,
  setActive,
}: {
  visible: boolean;
  setVisible: (v: boolean) => void;
  active: string;
  setActive: (v: string) => void;
}) {
  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 lg:hidden ">
      <div className="bg-white w-11/12 max-w-sm rounded-2xl p-5 relative shadow-xl animate-fadeIn dark:bg-gray-900  ">
        <button
          className="absolute top-3 right-3 text-gray-500 hover:text-red-600 text-xl"
          onClick={() => setVisible(false)}
        >
          <FaTimes />
        </button>
        <h2 className="text-center text-lg font-semibold mb-5">Select a type of module for your orders</h2>

        <div className="grid grid-cols-3 gap-4 dark:text-black">
          {modules.map((mod) => (
            <div
              key={mod.name}
              onClick={() => setActive(mod.name)}
              className={`flex flex-col items-center p-3 rounded-xl border cursor-pointer transition-all ${
                active === mod.name
                  ? 'border-green-500 shadow-md bg-green-50 '
                  : 'border-gray-200 hover:border-green-400 '
              }`}
            >
              <Image src={mod.src} alt={mod.name} width={40} height={40} />
              <span className="text-sm mt-2">{mod.name}</span>
            </div>
          ))}
        </div>

        <div className="mt-5 text-center text-sm text-blue-600 bg-blue-50 py-2 rounded-md dark:bg-gray-900 dark:text-white">
          A module must be selected to continue.
        </div>
      </div>
    </div>
  );
}
