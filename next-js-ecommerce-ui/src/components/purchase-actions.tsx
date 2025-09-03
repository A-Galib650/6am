"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type PurchaseActionsProps = {
  unitPrice: number;
  currency?: string;
  defaultQuantity?: number;
  min?: number;
  max?: number;
  onAddToCart?: (qty: number) => Promise<void> | void;
  onBuyNow?: (qty: number) => Promise<void> | void;
  disabled?: boolean;
  loading?: boolean;

  className?: string;
  stepperClassName?: string;
  totalClassName?: string;
  buttonsClassName?: string;
};

export function PurchaseActions({
  unitPrice,
  currency = "USD",
  defaultQuantity = 1,
  min = 1,
  max,
  onAddToCart,
  onBuyNow,
  disabled,
  loading,
  className,
  stepperClassName,
  totalClassName,
  buttonsClassName,
}: PurchaseActionsProps) {
  const [qty, setQty] = React.useState<number>(clamp(defaultQuantity, min, max));

  const nf = React.useMemo(
    () =>
      new Intl.NumberFormat(undefined, {
        style: "currency",
        currency,
        minimumFractionDigits: 2,
      }),
    [currency]
  );

  const total = unitPrice * qty;

  const isDecDisabled = disabled || qty <= min;
  const isIncDisabled = disabled || (typeof max === "number" && qty >= max);

  function dec() {
    setQty((q) => clamp(q - 1, min, max));
  }
  function inc() {
    setQty((q) => clamp(q + 1, min, max));
  }
  function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = Number(e.target.value.replace(/[^\d]/g, ""));
    if (!Number.isFinite(val)) return;
    setQty(clamp(val, min, max));
  }

  async function handleAddToCart() {
    if (onAddToCart) await onAddToCart(qty);
  }

  async function handleBuyNow() {
    if (onBuyNow) await onBuyNow(qty);
  }

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      
      <div className="flex flex-wrap items-center gap-3">
        <div
          className={cn(
            "flex border rounded-md overflow-hidden bg-white dark:border-white",
            stepperClassName
          )}
        >
          <button
            onClick={dec}
            disabled={isDecDisabled}
            aria-label="Decrease quantity"
            className="px-3 py-1 text-lg font-bold text-gray-700 bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            -
          </button>
         <input
  aria-label="Quantity"
  type="number"
  inputMode="numeric"
  value={qty.toString().padStart(2, "0")}
  onChange={onChange}
  min={min}
  max={max}
  className="w-12 text-center py-1 bg-white text-gray-900 outline-none no-spinner"
/>

          <button
            onClick={inc}
            disabled={isIncDisabled}
            aria-label="Increase quantity"
            className="px-3 py-1 text-lg font-bold text-gray-700 bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            +
          </button>
        </div>

        <div className={cn("text-gray-700 text-lg dark:text-white", totalClassName)}>
          Total price:{" "}
          <span className="font-semibold text-green-600">{nf.format(total)}</span>
        </div>
      </div>

     
      <div className={cn("flex flex-wrap gap-3", buttonsClassName)}>
        <Button
          type="button"
          onClick={handleBuyNow}
          disabled={disabled || loading}
          className="flex-1 min-w-[90px] bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1.5 rounded-md font-medium text-sm disabled:opacity-50 disabled:pointer-events-none"
        >
          {loading ? "Processing..." : "Buy Now"}
        </Button>
        <Button
          type="button"
          onClick={handleAddToCart}
          disabled={disabled || loading}
          className="flex-1 min-w-[90px] bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-md font-medium text-sm disabled:opacity-50 disabled:pointer-events-none"
        >
          {loading ? "Adding..." : "Add to Cart"}
        </Button>
      </div>
    </div>
  );
}

function clamp(value: number, min: number, max?: number) {
  if (typeof max === "number") return Math.min(Math.max(value, min), max);
  return Math.max(value, min);
}
