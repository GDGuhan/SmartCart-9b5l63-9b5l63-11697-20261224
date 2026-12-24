import { useParams, Link } from "react-router-dom";
import { useBillStore } from "@/stores/billStore";
import { formatCurrency, formatWeight, formatDateTime } from "@/lib/utils";
import { STORE_CONFIG } from "@/constants/config";
import StatusBadge from "@/components/features/StatusBadge";
import { QrCode, ArrowLeft, Download, Weight, Receipt } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function BillQR() {
  const { billId } = useParams<{ billId: string }>();
  const bills = useBillStore((s) => s.bills);
  const bill = bills.find((b) => b.id === billId);

  if (!bill) {
    return (
      <div className="flex flex-col items-center justify-center px-4 py-20 space-y-4">
        <p className="font-display text-base font-bold">Bill not found</p>
        <Button asChild variant="outline">
          <Link to="/bills">
            <ArrowLeft className="size-4 mr-2" />
            Back to Bills
          </Link>
        </Button>
      </div>
    );
  }

  // Simulated QR data
  const qrData = JSON.stringify({
    billId: bill.id,
    totalWeight: bill.totalDeclaredWeight,
    amount: bill.totalAmount,
    hmac: bill.hmacSignature,
  });

  return (
    <div className="px-4 py-6 max-w-lg mx-auto space-y-6">
      {/* Back nav */}
      <Link to="/bills" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" />
        All Bills
      </Link>

      {/* QR Code Display */}
      <div className="rounded-xl border-2 border-primary/30 bg-card p-6 text-center scanner-glow space-y-4">
        <p className="text-xs font-display text-primary">BILL QR CODE</p>

        {/* Simulated QR */}
        <div className="relative mx-auto size-48 rounded-xl bg-white p-4 flex items-center justify-center">
          <div className="absolute top-1 left-1 size-4 border-t-2 border-l-2 border-primary/50 rounded-tl-sm" />
          <div className="absolute top-1 right-1 size-4 border-t-2 border-r-2 border-primary/50 rounded-tr-sm" />
          <div className="absolute bottom-1 left-1 size-4 border-b-2 border-l-2 border-primary/50 rounded-bl-sm" />
          <div className="absolute bottom-1 right-1 size-4 border-b-2 border-r-2 border-primary/50 rounded-br-sm" />

          {/* QR pattern simulation */}
          <div className="grid grid-cols-8 gap-[2px] size-32">
            {Array.from({ length: 64 }).map((_, i) => (
              <div
                key={i}
                className={`rounded-[1px] ${
                  Math.random() > 0.4 ? "bg-gray-900" : "bg-transparent"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="space-y-1">
          <p className="font-display text-sm font-bold">{bill.id}</p>
          <p className="text-xs text-muted-foreground">Show this at the exit gate</p>
        </div>
      </div>

      {/* Bill Summary */}
      <div className="rounded-xl border border-border bg-card p-4 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Receipt className="size-4 text-muted-foreground" />
            <h3 className="text-sm font-display font-bold">Bill Summary</h3>
          </div>
          <StatusBadge status={bill.paymentStatus} />
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Store</span>
            <span className="font-medium">{bill.storeName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Date</span>
            <span className="tabular-nums">{formatDateTime(bill.createdAt)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Items</span>
            <span className="tabular-nums">{bill.items.length} items</span>
          </div>
          <div className="border-t border-border my-1" />
          <div className="flex justify-between">
            <span className="text-muted-foreground flex items-center gap-1">
              <Weight className="size-3" />
              Declared Weight
            </span>
            <span className="font-display font-bold tabular-nums">
              {formatWeight(bill.totalDeclaredWeight)}
            </span>
          </div>
          <div className="flex justify-between text-base font-bold">
            <span>Total Paid</span>
            <span className="text-primary font-display tabular-nums">
              {formatCurrency(bill.totalAmount)}
            </span>
          </div>
        </div>
      </div>

      {/* Items list */}
      <div className="rounded-xl border border-border bg-card p-4 space-y-3">
        <h3 className="text-sm font-display font-bold">Items ({bill.items.length})</h3>
        <div className="space-y-2">
          {bill.items.map((item, i) => (
            <div key={i} className="flex items-center gap-3 text-sm">
              <img
                src={item.product.image}
                alt={item.product.name}
                className="size-8 rounded object-cover"
              />
              <div className="flex-1 min-w-0">
                <p className="truncate font-medium">{item.product.name}</p>
                <p className="text-xs text-muted-foreground">
                  ×{item.quantity} · {formatWeight(item.totalWeight)}
                </p>
              </div>
              <p className="tabular-nums font-display text-xs">{formatCurrency(item.totalPrice)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* HMAC signature */}
      <div className="rounded-lg bg-muted/50 border border-border p-3 space-y-1">
        <p className="text-[10px] font-display text-muted-foreground">HMAC SIGNATURE</p>
        <p className="font-display text-xs text-foreground/70 break-all">{bill.hmacSignature}</p>
      </div>
    </div>
  );
}
