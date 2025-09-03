'use client';
import { useCart } from "@/components/shopping_cart/CartContext";
import { useCoupon } from "@/components/coupon/CouponContext";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

import BillingForm from "@/components/checkout/BillingForm";
import ShippingForm from "@/components/checkout/ShippingForm";
import OrderSummary from "@/components/checkout/OrderSummary";

export default function CheckoutPreviewPage() {
  const { items, subtotal, loaded } = useCart();
  const { appliedCoupon, setAppliedCoupon, availableCoupons } = useCoupon();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  // ---------- CUSTOMER INFO ----------
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [customerCity, setCustomerCity] = useState("");

  // ---------- SHIPPING INFO ----------
  const [shipName, setShipName] = useState("");
  const [shipPhone, setShipPhone] = useState("");
  const [shipAddress, setShipAddress] = useState("");
  const [shipCity, setShipCity] = useState("");
  const [shipPostcode, setShipPostcode] = useState("");

  const [sameAsBilling, setSameAsBilling] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // ---------- COUPON ----------
  const [couponCode, setCouponCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [showDiscount, setShowDiscount] = useState(false);

  const shipping = 10;
  const tax = subtotal * 0.05;
  const discountAmount = (subtotal * discountPercent) / 100;
  const grandTotal = subtotal + tax + shipping - discountAmount;

  // ---------- VALIDATIONS ----------
  const validateName = (name: string) => {
    if (!name.trim()) return "Full Name is required";
    if (name.length > 30) return "Name must be up to 30 characters";
    return "";
  };
  const validateEmail = (email: string) => {
    if (!email.trim()) return "Email is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Invalid email address";
    return "";
  };
  const validatePhone = (phone: string) => {
    if (!phone.trim()) return "Phone is required";
    const bdPattern = /^(?:\+8801|01)[0-9]{9}$/; // Bangladesh
    const euPattern = /^\+[1-9][0-9]{6,14}$/; // Europe
    if (!(bdPattern.test(phone) || euPattern.test(phone))) return "Invalid phone number (BD or EU format)";
    return "";
  };
  const validateAddress = (address: string) => {
    if (!address.trim()) return "Address is required";
    if (address.length > 150) return "Address must be up to 150 characters";
    return "";
  };
  const validateCity = (city: string) => (!city.trim() ? "City is required" : "");

  // ---------- HANDLE INPUT ----------
  const handleInputChange = (key: string, value: string) => {
    const setterMap: Record<string, (v: string) => void> = {
      customerName: setCustomerName,
      customerEmail: setCustomerEmail,
      customerPhone: setCustomerPhone,
      customerAddress: setCustomerAddress,
      customerCity: setCustomerCity,
      shipName: setShipName,
      shipPhone: setShipPhone,
      shipAddress: setShipAddress,
      shipCity: setShipCity,
      shipPostcode: setShipPostcode,
    };
    setterMap[key](value);

    let error = "";
    if (key.includes("Name")) error = validateName(value);
    if (key === "customerEmail") error = validateEmail(value);
    if (key.includes("Phone")) error = validatePhone(value);
    if (key.includes("Address") && key !== "shipPostcode") error = validateAddress(value);
    if (key.includes("City")) error = validateCity(value);

    setErrors(prev => {
      const newErrors = { ...prev };
      if (error) newErrors[key] = error;
      else delete newErrors[key];
      return newErrors;
    });
  };

  // ---------- AUTO FILL SHIPPING ----------
  useEffect(() => {
    if (sameAsBilling) {
      setShipName(customerName);
      setShipAddress(customerAddress);
      setShipCity(customerCity);
      setShipPhone(customerPhone);
    }
  }, [sameAsBilling, customerName, customerAddress, customerCity, customerPhone]);

  // ---------- COUPON ----------
  const handleApplyCoupon = () => {
    const code = couponCode.toUpperCase();
    const coupon = availableCoupons.find(c => c.code === code);
    if (coupon) {
      setDiscountPercent(coupon.discountPercent);
      setShowDiscount(true);
      setAppliedCoupon(coupon);
    } else {
      setDiscountPercent(0);
      setShowDiscount(false);
      setAppliedCoupon(null);
      alert("Invalid coupon code");
    }
  };

  // ---------- CHECKOUT ----------
  const handleCheckout = async (gateway: "sslcommerz" | "comgate") => {
    const newErrors: Record<string, string> = {};
    // Billing
    ["customerName", "customerEmail", "customerPhone", "customerAddress", "customerCity"].forEach(key => {
    //   const val = { customerName, customerEmail, customerPhone, customerAddress, customerCity }[key];
    const val = { customerName, customerEmail, customerPhone, customerAddress, customerCity }[key] as string;

      const fn = key === "customerEmail" ? validateEmail : key.includes("Name") ? validateName : key.includes("Phone") ? validatePhone : key.includes("Address") ? validateAddress : validateCity;
      const err = fn(val);
      if (err) newErrors[key] = err;
    });
    // Shipping
    ["shipName", "shipPhone", "shipAddress", "shipCity"].forEach(key => {
    //   const val = { shipName, shipPhone, shipAddress, shipCity }[key];
    const val = { shipName, shipPhone, shipAddress, shipCity }[key] as string;

      const fn = key.includes("Name") ? validateName : key.includes("Phone") ? validatePhone : key.includes("Address") ? validateAddress : validateCity;
      const err = fn(val);
      if (err) newErrors[key] = err;
    });

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          gateway, items, subtotal, tax, shipping, discountAmount, grandTotal,
          customerName, customerEmail, customerPhone, customerAddress, customerCity,
          shipName, shipAddress, shipCity, shipPostcode
        }),
      });
      const data = await res.json();
      if (data?.paymentUrl) window.location.href = data.paymentUrl;
      else alert("Payment initialization failed. Your cart is safe.");
    } catch (err) {
      console.error(err);
      alert("Something went wrong! Your cart is safe.");
    } finally {
      setLoading(false);
    }
  };

  if (!loaded) {
    return (
      <div className="flex justify-center items-center h-64 text-gray-500 dark:text-gray-400">
        Loading cart...
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-gray-600 dark:text-gray-400">Your cart is empty.</p>
        <button
          onClick={() => router.push("/")}
          className="mt-4 px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700 cursor-pointer"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6 text-green-700 dark:text-green-400">Checkout Preview</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
        <BillingForm
          customerName={customerName}
          customerEmail={customerEmail}
          customerPhone={customerPhone}
          customerAddress={customerAddress}
          customerCity={customerCity}
          errors={errors}
          handleInputChange={handleInputChange}
        />
        <ShippingForm
          shipName={shipName}
          shipPhone={shipPhone}
          shipAddress={shipAddress}
          shipCity={shipCity}
          shipPostcode={shipPostcode}
          sameAsBilling={sameAsBilling}
          setSameAsBilling={setSameAsBilling}
          errors={errors}
          handleInputChange={handleInputChange}
        />
        </div>
        <div>
        <OrderSummary
          items={items}
          subtotal={subtotal}
          tax={tax}
          shipping={shipping}
          discountAmount={discountAmount}
          grandTotal={grandTotal}
          showDiscount={showDiscount}
          appliedCoupon={appliedCoupon}
          couponCode={couponCode}
          setCouponCode={setCouponCode}
          handleApplyCoupon={handleApplyCoupon}
          handleCheckout={handleCheckout}
          loading={loading}
        />
      </div>
      </div>
    </div>
  );
}
