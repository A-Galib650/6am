"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { IconType } from "react-icons";
import {
  IoIosHome,
  IoMdHeart,
  IoMdCart,
} from "react-icons/io";
import { IoChatboxEllipses } from "react-icons/io5";
import { IoFileTrayFullSharp } from "react-icons/io5";




type TabItem = {
  href: string;
  label: string;
  icon: IconType; // <-- critical for react-icons
  badge?: number;
  matchOn?: "equals" | "startsWith";
};

interface BottomTabBarProps {
  cartCount?: number;
  unreadMessages?: number;
}

export function BottomTabBar({
  cartCount = 0,
  unreadMessages = 0,
}: BottomTabBarProps) {
  const pathname = usePathname();

  const items: TabItem[] = [
    { href: "/", label: "Home", icon: IoIosHome, matchOn: "equals" },
    { href: "/orders", label: "My Orders", icon: IoFileTrayFullSharp, matchOn: "startsWith" },
    { href: "/cart", label: "Cart", icon: IoMdCart, badge: cartCount, matchOn: "startsWith" },
    { href: "/chat", label: "Chat", icon: IoChatboxEllipses, badge: unreadMessages, matchOn: "startsWith" },
    { href: "/wishlist", label: "Wishlist", icon: IoMdHeart, matchOn: "startsWith" },
  ];

  const isActive = (href: string, matchOn: TabItem["matchOn"] = "equals") => {
    if (matchOn === "equals") return pathname === href;
    return pathname.startsWith(href);
  };

  return (
    <nav
      role="navigation"
      aria-label="Bottom navigation"
      className={cn(
        "fixed inset-x-0 bottom-0 z-50 lg:hidden border-t bg-white safe-area-b shadow-sm rounded-t-xl"
      )}
    >
      {/* add md gap if you still want spacing there */}
      <ul className="mx-auto flex  items-center justify-between px-2 gap-0 md:gap-4 pt-2">
        {items.map((item) => {
          const active = isActive(item.href, item.matchOn);
          return (
            <li key={item.href} className="flex-1">
              <Link
                href={item.href}
                className={cn(
                  
                  "flex flex-col items-center justify-center gap-1 py-2 text-xs transition-colors  hover:text-green-600",
                  
                  active && "text-green-600"
                )}
              >
                <div className="relative flex items-center justify-center">
                  {/* react-icons inherit currentColor from the Link above */}
                  <item.icon size={24} aria-hidden="true" />
                  {!!item.badge && item.badge > 0 && (
                    <Badge
                      variant="secondary"
                      className="absolute -right-2 -top-1 h-5 min-w-[20px] justify-center rounded-full px-1 text-[10px] leading-none"
                    >
                      {item.badge > 99 ? "99+" : item.badge}
                    </Badge>
                  )}
                </div>
                <span>{item.label}</span>
                {/* <span
                  aria-hidden="true"
                  className={cn(
                    "mt-1 h-0.5 w-6 rounded-full bg-green-600 transition-opacity",
                    active ? "opacity-100" : "opacity-0"
                  )}
                /> */}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
