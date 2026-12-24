import { Link } from "react-router-dom";
import { useBillStore } from "@/stores/billStore";
import { formatCurrency, formatWeight, formatDateTime } from "@/lib/utils";
import StatusBadge from "@/components/features/StatusBadge";
import { Receipt, QrCode, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import emptyCartImg from "@/assets/empty-cart.jpg";

export default function Bills() {
  const bills = useBillStore((s) => s.bills);

  if (bills.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center px-4 py-16 space-y-4">
        <img src={emptyCartImg} alt="No bills" className="size-40 rounded-2xl object-cover opacity-80" />
        <div className="text-center space-y-1">
          <h2 className="font-display text-lg font-bold">No bills yet</h2>
          <p className="text-sm text-muted-foreground">Complete a purchase to see your bills here</p>
        </div>
        <Button asChild className="gap-2 font-display">
          <Link to="/scan">
            <QrCode className="size-4" />
            Start Shopping
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="px-4 py-4 space-y-4">
      <div>
        <h1 className="font-display text-lg font-bold">My Bills</h1>
        <p className="text-xs text-muted-foreground">{bills.length} transactions</p>
      </div>

      <div className="space-y-3">
        {bills.map((bill) => (
          <Link
            key={bill.id}
            to={`/bill/${bill.id}`}
            className="block rounded-xl border border-border bg-card p-4 space-y-3 transition-colors hover:border-primary/30"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <div className="size-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Receipt className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-display font-bold">{bill.id}</p>
                  <p className="text-[10px] text-muted-foreground">
                    {formatDateTime(bill.createdAt)}
                  </p>
                </div>
              </div>
              <StatusBadge status={bill.paymentStatus} />
            </div>

            <div className="flex items-center justify-between text-sm">
              <div className="flex gap-4 text-xs text-muted-foreground">
                <span>{bill.items.length} items</span>
                <span>{formatWeight(bill.totalDeclaredWeight)}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-base font-bold font-display text-primary tabular-nums">
                  {formatCurrency(bill.totalAmount)}
                </span>
                <ArrowRight className="size-3.5 text-muted-foreground" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
