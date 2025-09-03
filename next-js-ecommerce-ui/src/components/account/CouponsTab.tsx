
import { useCoupon } from "@/components/coupon/CouponContext";


const CouponsTab = () => {
  const { appliedCoupon, availableCoupons } = useCoupon();

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Coupons</h2>
      {availableCoupons.map(c => (
        <p key={c.code}>
          Code: <span className="font-bold">{c.code}</span> - Save {c.discountPercent}%
        </p>
      ))}
      {appliedCoupon && (
        <div className="mt-4 p-2 bg-green-100 rounded text-green-800">
          Applied coupon: <span className="font-bold">{appliedCoupon.code}</span> - {appliedCoupon.discountPercent}% off
        </div>
      )}
    </div>
  );
};

export default CouponsTab;
