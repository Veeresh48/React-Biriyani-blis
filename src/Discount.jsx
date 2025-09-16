import React, { useState } from "react";

function Discount({ totalPrice }) {
  const [discount, setDiscount] = useState(0);
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);

  // ✅ Valid coupons
  const validCoupon = "veeresh10";
  const validCoupon1 = "paddhu20";

  let totalDiscount = discount;

  if (couponApplied && coupon.toLowerCase() === validCoupon) {
    totalDiscount += 10; // add 10% coupon discount
  } else if (couponApplied && coupon.toLowerCase() === validCoupon1) {
    totalDiscount += 20; // add 20% coupon discount
  }

  const discountAmount = (totalPrice * totalDiscount) / 100;
  const finalTotal = totalPrice - discountAmount;

  const handleApplyCoupon = () => {
    if (coupon.toLowerCase() === validCoupon) {
      setCouponApplied(true);
      alert("✅ Coupon applied successfully! 10% extra discount.");
    } else if (coupon.toLowerCase() === validCoupon1) {
      setCouponApplied(true);
      alert("✅ Coupon applied successfully! 20% extra discount.");
    } else {
      setCouponApplied(false);
      alert("❌ Invalid coupon code.");
    }
  };

  return (
    <div className="discount-section">
      <p>Choose Discount:</p>

      <div className="discount-buttons">
        <button className="btn-discount btn-10" onClick={() => setDiscount(10)}>
          10% OFF
        </button>
        <button className="btn-discount btn-20" onClick={() => setDiscount(20)}>
          20% OFF
        </button>
        <button className="btn-discount btn-30" onClick={() => setDiscount(30)}>
          30% OFF
        </button>
        <button
          className="btn-discount btn-clear"
          onClick={() => {
            setDiscount(0);
            setCouponApplied(false);
            setCoupon("");
          }}
        >
          Clear Discount
        </button>
      </div>

      {/* ✅ Coupon Section */}
      <div className="coupon-section">
        <input
          type="text"
          placeholder="Enter coupon code"
          value={coupon}
          onChange={(e) => setCoupon(e.target.value)}
        />
        <button className="btn-apply" onClick={handleApplyCoupon}>
          Apply Coupon
        </button>
      </div>

      {totalDiscount > 0 && (
        <p>
          Discount ({totalDiscount}%): -₹{discountAmount.toFixed(2)}
        </p>
      )}

      <h3>Final Total: ₹{finalTotal.toFixed(2)}</h3>
    </div>
  );
}

export default Discount;
