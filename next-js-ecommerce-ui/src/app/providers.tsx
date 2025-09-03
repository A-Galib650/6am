'use client';

import { CartProvider } from "@/components/shopping_cart/CartContext";
import { ThemeProvider } from "@/context/themeContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <CartProvider>
        {children}
      </CartProvider>
    </ThemeProvider>
  );
}

