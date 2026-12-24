import { useCartStore } from "@/stores/cartStore";
import ScanSimulator from "@/components/features/ScanSimulator";
import { formatCurrency, formatWeight } from "@/lib/utils";
import { Link } from "react-router-dom";
import { ShoppingCart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Scan() {
  const itemCount = useCartStore((s) => s.itemCount());
  const totalAmount = useCartStore((s) => s.totalAmount());
  const totalWeight = useCartStore((s) => s.totalWeight());

  return (
    <div className="px-4 py-4 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-lg font-bold">Scan Products</h1>
          <p className="text-xs text-muted-foreground">Tap a product to simulate QR scan</p>
        </div>
      </div>

      <ScanSimulator />

      {/* Floating cart summary */}
      {itemCount > 0 && (
        <div className="fixed bottom-16 left-4 right-4 z-nav">
          <div className="rounded-xl bg-card border border-primary/30 p-3 scanner-glow">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <ShoppingCart className="size-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold tabular-nums">
                  {itemCount} item{itemCount > 1 ? "s" : ""} · {formatWeight(totalWeight)}
                </p>
                <p className="text-xs text-muted-foreground">
                  Total: <span className="text-primary font-display font-bold">{formatCurrency(totalAmount)}</span>
                </p>
              </div>
              <Button asChild size="sm" className="gap-1 font-display">
                <Link to="/cart">
                  Cart
                  <ArrowRight className="size-3.5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
