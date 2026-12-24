import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/cartStore";
import { formatCurrency, formatWeight } from "@/lib/utils";
import type { CartItem } from "@/types";

interface CartItemRowProps {
  item: CartItem;
}

export default function CartItemRow({ item }: CartItemRowProps) {
  const { updateQuantity, removeItem } = useCartStore();

  return (
    <div className="flex items-center gap-3 rounded-lg bg-card p-3 border border-border/50">
      <img
        src={item.product.image}
        alt={item.product.name}
        className="size-14 rounded-md object-cover flex-shrink-0"
      />
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-semibold truncate">{item.product.name}</h4>
        <p className="text-xs text-muted-foreground">
          {formatCurrency(item.product.price)} × {item.quantity} · {formatWeight(item.totalWeight)}
        </p>
      </div>
      <div className="flex items-center gap-1.5 flex-shrink-0">
        <Button
          variant="outline"
          size="icon"
          className="size-7"
          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
          aria-label="Decrease quantity"
        >
          <Minus className="size-3" />
        </Button>
        <span className="text-sm font-display font-bold tabular-nums w-6 text-center">
          {item.quantity}
        </span>
        <Button
          variant="outline"
          size="icon"
          className="size-7"
          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
          aria-label="Increase quantity"
        >
          <Plus className="size-3" />
        </Button>
      </div>
      <div className="text-right flex-shrink-0 w-16">
        <p className="text-sm font-bold font-display text-primary tabular-nums">
          {formatCurrency(item.totalPrice)}
        </p>
      </div>
      <Button
        variant="ghost"
        size="icon"
        className="size-7 text-muted-foreground hover:text-red-400 flex-shrink-0"
        onClick={() => removeItem(item.product.id)}
        aria-label={`Remove ${item.product.name}`}
      >
        <Trash2 className="size-3.5" />
      </Button>
    </div>
  );
}
