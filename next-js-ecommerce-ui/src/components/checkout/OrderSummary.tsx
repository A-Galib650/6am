'use client';
import React from "react";
import Image from "next/image";

interface Coupon {
  code: string;
  discountPercent: number;
}

interface OrderSummaryProps {
  items: any[];
  subtotal: number;
  tax: number;
  shipping: number;
  discountAmount: number;
  grandTotal: number;
  showDiscount: boolean;
  appliedCoupon: Coupon | null;
  couponCode: string;
  setCouponCode: (v: string) => void;
  handleApplyCoupon: () => void;
  handleCheckout: (gateway: "sslcommerz" | "comgate") => void;
  loading: boolean;
}

const OrderSummary: React.FC<OrderSummaryProps> = ({
  items, subtotal, tax, shipping, discountAmount, grandTotal,
  showDiscount, appliedCoupon, couponCode, setCouponCode,
  handleApplyCoupon, handleCheckout, loading
}) => {
  return (
    <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow border dark:border-gray-700">
      <div className="overflow-x-auto border rounded-lg mb-6 dark:border-gray-700">
        <table className="w-full border-collapse">
          <thead className="bg-green-50 dark:bg-gray-800">
            <tr>
              <th className="text-left p-3 dark:text-gray-300">Product</th>
              <th className="p-3 dark:text-gray-300">Price</th>
              <th className="p-3 dark:text-gray-300">Qty</th>
              <th className="p-3 dark:text-gray-300">Total</th>
            </tr>
          </thead>
          <tbody>
            {items.map(item => (
              <tr key={item.id} className="border-t dark:border-gray-700">
                <td className="flex items-center gap-3 p-3 dark:text-gray-200">
                  <Image src={item.image} alt={item.name} width={50} height={50} className="rounded" />
                  <span>{item.name}</span>
                </td>
                <td className="text-center p-3 dark:text-gray-200">${item.price.toFixed(2)}</td>
                <td className="text-center p-3 dark:text-gray-200">{item.quantity}</td>
                <td className="text-center p-3 dark:text-gray-200">${(item.price * item.quantity).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Coupon */}
      <div className="relative mb-4">
        {appliedCoupon ? (
          <div className="w-full border rounded px-4 py-2 bg-green-50 dark:bg-green-900 text-green-700 dark:text-green-300 font-semibold text-center animate-pulse">
            Coupon <span className="font-bold">{appliedCoupon.code}</span> applied! {appliedCoupon.discountPercent}% off
          </div>
        ) : (
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Enter coupon code"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
              className="w-full border rounded px-4 py-2 focus:ring-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:ring-green-500"
            />
            <button onClick={handleApplyCoupon} className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 cursor-pointer">
              Apply
            </button>
          </div>
        )}
      </div>

      {/* Totals */}
      <div className="space-y-2 border-t pt-4 dark:border-gray-700">
        <div className="flex justify-between dark:text-gray-200"><span>Subtotal:</span> <span>${subtotal.toFixed(2)}</span></div>
        <div className="flex justify-between dark:text-gray-200"><span>Tax (5%):</span> <span>${tax.toFixed(2)}</span></div>
        <div className="flex justify-between dark:text-gray-200"><span>Shipping:</span> <span>${shipping.toFixed(2)}</span></div>
        {showDiscount && <div className="flex justify-between text-green-700 dark:text-green-300 font-semibold"><span>Discount:</span> <span>-${discountAmount.toFixed(2)}</span></div>}
        <div className="flex justify-between font-bold text-lg mt-2 text-gray-900 dark:text-gray-100"><span>Grand Total:</span> <span>${grandTotal.toFixed(2)}</span></div>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        <button
          onClick={() => handleCheckout("sslcommerz")}
          disabled={loading}
          className="w-full px-6 py-3 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50 cursor-pointer"
        >
          {loading ? "Processing..." : "Pay with SSLCOMMERZ"}
        </button>
        <button
          onClick={() => handleCheckout("comgate")}
          disabled={loading}
          className="w-full px-6 py-3 border border-green-600 text-green-600 dark:text-green-300 rounded hover:bg-green-50 dark:hover:bg-gray-800 disabled:opacity-50 cursor-pointer"
        >
          {loading ? "Processing..." : "Pay with Comgate"}
        </button>
      </div>
    </div>
  );
};

export default OrderSummary;
