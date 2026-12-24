import { Link, useLocation } from "react-router-dom";
import { ShoppingCart, QrCode, Home, Receipt } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";
import { NAV_ITEMS_CUSTOMER } from "@/constants/config";

const ICONS: Record<string, React.ReactNode> = {
  "/": <Home className="size-5" />,
  "/scan": <QrCode className="size-5" />,
  "/cart": <ShoppingCart className="size-5" />,
  "/bills": <Receipt className="size-5" />,
};

export default function CustomerNav() {
  const location = useLocation();
  const itemCount = useCartStore((s) => s.itemCount());

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-nav border-t border-border bg-background/95 backdrop-blur-sm safe-area-bottom">
      <div className="flex items-center justify-around py-2">
        {NAV_ITEMS_CUSTOMER.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`relative flex flex-col items-center gap-0.5 px-4 py-1 rounded-lg transition-colors ${
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {ICONS[item.path]}
              {item.path === "/cart" && itemCount > 0 && (
                <span className="absolute -top-0.5 right-2 size-4 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {itemCount > 9 ? "9+" : itemCount}
                </span>
              )}
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
