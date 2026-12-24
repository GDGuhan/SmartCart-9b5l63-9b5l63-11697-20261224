import { Link } from "react-router-dom";
import { useCartStore } from "@/stores/cartStore";
import CartItemRow from "@/components/features/CartItemRow";
import { formatCurrency, formatWeight } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ShoppingCart, ArrowRight, QrCode, Trash2 } from "lucide-react";
import emptyCartImg from "@/assets/empty-cart.jpg";

export default function Cart() {
  const { items, clearCart, totalAmount, totalWeight, itemCount } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center px-4 py-16 space-y-4">
        <img src={emptyCartImg} alt="Empty cart" className="size-40 rounded-2xl object-cover opacity-80" />
        <div className="text-center space-y-1">
          <h2 className="font-display text-lg font-bold">Your cart is empty</h2>
          <p className="text-sm text-muted-foreground">Scan product QR codes to start building your cart</p>
        </div>
        <Button asChild className="gap-2 font-display">
          <Link to="/scan">
            <QrCode className="size-4" />
            Start Scanning
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="px-4 py-4 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-lg font-bold">Your Cart</h1>
          <p className="text-xs text-muted-foreground">
            {itemCount()} items · {formatWeight(totalWeight())}
          </p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="text-xs text-muted-foreground hover:text-red-400 gap-1"
          onClick={clearCart}
        >
          <Trash2 className="size-3" />
          Clear
        </Button>
      </div>

      {/* Items */}
      <div className="space-y-2">
        {items.map((item) => (
          <CartItemRow key={item.product.id} item={item} />
        ))}
      </div>

      {/* Summary */}
      <div className="rounded-xl border border-border bg-card p-4 space-y-3">
        <h3 className="font-display text-sm font-bold">Order Summary</h3>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Items ({itemCount()})</span>
            <span className="tabular-nums">{formatCurrency(totalAmount())}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Total Weight</span>
            <span className="tabular-nums font-display">{formatWeight(totalWeight())}</span>
          </div>
          <div className="border-t border-border my-2" />
          <div className="flex justify-between text-base font-bold">
            <span>Total</span>
            <span className="text-primary font-display tabular-nums">
              {formatCurrency(totalAmount())}
            </span>
          </div>
        </div>
      </div>

      {/* Pay button */}
      <Button asChild size="lg" className="w-full gap-2 font-display text-base">
        <Link to="/payment">
          Proceed to Pay
          <ArrowRight className="size-4" />
        </Link>
      </Button>
    </div>
  );
}
