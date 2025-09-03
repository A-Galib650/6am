'use client';
import { createContext, useContext, useState, ReactNode } from "react";

interface Coupon {
  code: string;
  discountPercent: number;
}

interface CouponContextType {
  appliedCoupon: Coupon | null;
  setAppliedCoupon: (coupon: Coupon | null) => void;
  availableCoupons: Coupon[];
}

const CouponContext = createContext<CouponContextType | undefined>(undefined);

export const CouponProvider = ({ children }: { children: ReactNode }) => {
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);

  const availableCoupons: Coupon[] = [
    { code: "BABY10", discountPercent: 10 },
    { code: "BABY20", discountPercent: 20 },
  ];

  return (
    <CouponContext.Provider value={{ appliedCoupon, setAppliedCoupon, availableCoupons }}>
      {children}
    </CouponContext.Provider>
  );
};

export const useCoupon = () => {
  const context = useContext(CouponContext);
  if (!context) throw new Error("useCoupon must be used within CouponProvider");
  return context;
};
