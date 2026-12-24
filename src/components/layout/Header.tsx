import { Link } from "react-router-dom";
import { ShoppingCart, Shield } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";
import { formatCurrency } from "@/lib/utils";

export default function Header() {
  const totalAmount = useCartStore((s) => s.totalAmount());
  const itemCount = useCartStore((s) => s.itemCount());

  return (
    <header className="sticky top-0 z-header border-b border-border bg-background/90 backdrop-blur-md">
      <div className="flex items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2">
          <div className="size-8 rounded-lg bg-primary/20 flex items-center justify-center scanner-border">
            <span className="text-primary font-display text-sm font-bold">SC</span>
          </div>
          <span className="font-display text-base font-bold">SmartCart</span>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            to="/store/verify"
            className="flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <Shield className="size-3.5" />
            <span className="hidden sm:inline">Store Mode</span>
          </Link>
          <Link
            to="/cart"
            className="relative flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-xs text-primary font-medium"
          >
            <ShoppingCart className="size-3.5" />
            {itemCount > 0 && (
              <>
                <span className="tabular-nums">{itemCount} items</span>
                <span className="hidden sm:inline text-primary/60">·</span>
                <span className="hidden sm:inline tabular-nums font-display font-bold">
                  {formatCurrency(totalAmount)}
                </span>
              </>
            )}
            {itemCount === 0 && <span>Empty</span>}
          </Link>
        </div>
      </div>
    </header>
  );
}
