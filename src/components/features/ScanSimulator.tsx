import { useState } from "react";
import { Search, QrCode } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/cartStore";
import { PRODUCTS } from "@/constants/mockData";
import { CATEGORIES } from "@/constants/config";
import { formatCurrency, formatWeight } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

export default function ScanSimulator() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const { addItem } = useCartStore();
  const { toast } = useToast();

  const filtered = PRODUCTS.filter((p) => {
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase()) ||
      p.qrCode.toLowerCase().includes(search.toLowerCase());
    const matchCategory = selectedCategory === "All" || p.category === selectedCategory;
    return matchSearch && matchCategory;
  });

  const handleScan = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    addItem(product, 1);
    toast({
      title: "Item scanned",
      description: `${product.name} added to cart`,
    });
  };

  return (
    <div className="space-y-4">
      {/* Scanner frame header */}
      <div className="relative rounded-xl border-2 border-primary/30 bg-primary/5 p-4 scanner-glow">
        <div className="absolute top-2 left-2 size-4 border-t-2 border-l-2 border-primary rounded-tl-sm" />
        <div className="absolute top-2 right-2 size-4 border-t-2 border-r-2 border-primary rounded-tr-sm" />
        <div className="absolute bottom-2 left-2 size-4 border-b-2 border-l-2 border-primary rounded-bl-sm" />
        <div className="absolute bottom-2 right-2 size-4 border-b-2 border-r-2 border-primary rounded-br-sm" />

        <div className="text-center space-y-2">
          <QrCode className="size-8 text-primary mx-auto animate-pulse-glow" />
          <p className="text-sm font-display text-primary">QR SCANNER SIMULATOR</p>
          <p className="text-xs text-muted-foreground">
            Search or tap a product below to simulate scanning
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        <Input
          placeholder="Search product or enter QR code..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 bg-card border-border"
        />
      </div>

      {/* Category filter */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
        {["All", ...CATEGORIES].map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`flex-shrink-0 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
              selectedCategory === cat
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:text-foreground"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {filtered.map((product) => (
          <button
            key={product.id}
            onClick={() => handleScan(product.id)}
            className="flex items-center gap-3 rounded-lg border border-border/50 bg-card p-3 text-left transition-all hover:border-primary/40 hover:bg-primary/5 active:scale-[0.98]"
          >
            <img
              src={product.image}
              alt={product.name}
              className="size-12 rounded-md object-cover flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">{product.name}</p>
              <p className="text-xs text-muted-foreground truncate">{product.description}</p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-sm font-bold font-display text-primary tabular-nums">
                  {formatCurrency(product.price)}
                </span>
                <span className="text-[10px] text-muted-foreground">
                  {formatWeight(product.weight)}
                </span>
              </div>
            </div>
            <QrCode className="size-5 text-muted-foreground/50 flex-shrink-0" />
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-8">
          <p className="text-sm text-muted-foreground">No products found</p>
        </div>
      )}
    </div>
  );
}
