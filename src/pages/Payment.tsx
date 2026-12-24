import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCartStore } from "@/stores/cartStore";
import { useBillStore } from "@/stores/billStore";
import { STORE_CONFIG } from "@/constants/config";
import { generateHMAC } from "@/constants/mockData";
import { formatCurrency, formatWeight, generateBillId } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { CreditCard, Smartphone, CheckCircle2, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type PaymentStep = "review" | "processing" | "done";

export default function Payment() {
  const [step, setStep] = useState<PaymentStep>("review");
  const { items, totalAmount, totalWeight, clearCart } = useCartStore();
  const { addBill } = useBillStore();
  const navigate = useNavigate();
  const { toast } = useToast();

  const amount = totalAmount();
  const weight = totalWeight();

  const upiLink = `upi://pay?pa=${STORE_CONFIG.upiId}&pn=${encodeURIComponent(
    STORE_CONFIG.name
  )}&am=${amount}&cu=INR&tn=SmartCart-Purchase`;

  const handlePay = () => {
    setStep("processing");
    // Simulate payment processing
    setTimeout(() => {
      const billId = generateBillId();
      const hmac = generateHMAC(billId, weight, amount);

      const bill = {
        id: billId,
        items: [...items],
        totalAmount: amount,
        totalDeclaredWeight: weight,
        storeUpiId: STORE_CONFIG.upiId,
        storeName: STORE_CONFIG.name,
        paymentStatus: "paid" as const,
        createdAt: new Date().toISOString(),
        hmacSignature: hmac,
        customerName: "You",
        customerPhone: "+91 99999 00000",
      };

      addBill(bill);
      clearCart();
      setStep("done");
      toast({ title: "Payment successful!", description: `Bill ${billId} generated` });

      setTimeout(() => {
        navigate(`/bill/${billId}`);
      }, 1500);
    }, 2500);
  };

  if (items.length === 0 && step !== "done") {
    navigate("/cart");
    return null;
  }

  return (
    <div className="px-4 py-6 max-w-lg mx-auto space-y-6">
      {/* Step: Review */}
      {step === "review" && (
        <>
          <div className="text-center space-y-2">
            <div className="size-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mx-auto">
              <CreditCard className="size-7 text-blue-400" />
            </div>
            <h1 className="font-display text-xl font-bold">Pay via UPI</h1>
            <p className="text-sm text-muted-foreground">
              Complete payment to generate your Bill QR
            </p>
          </div>

          {/* Amount card */}
          <div className="rounded-xl border border-primary/30 bg-primary/5 p-6 text-center scanner-glow space-y-1">
            <p className="text-xs font-display text-primary/70">TOTAL AMOUNT</p>
            <p className="text-4xl font-display font-bold text-primary tabular-nums">
              {formatCurrency(amount)}
            </p>
            <p className="text-xs text-muted-foreground">
              {items.length} items · {formatWeight(weight)} total weight
            </p>
          </div>

          {/* UPI Details */}
          <div className="rounded-xl border border-border bg-card p-4 space-y-3">
            <h3 className="text-sm font-display font-bold">Payment Details</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Store</span>
                <span className="font-medium">{STORE_CONFIG.name}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">UPI ID</span>
                <span className="font-display text-xs bg-muted px-2 py-0.5 rounded">
                  {STORE_CONFIG.upiId}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Declared Weight</span>
                <span className="tabular-nums font-display">{formatWeight(weight)}</span>
              </div>
            </div>
          </div>

          {/* Pay button */}
          <div className="space-y-3">
            <Button size="lg" className="w-full gap-2 font-display text-base" onClick={handlePay}>
              <Smartphone className="size-5" />
              Pay {formatCurrency(amount)} via UPI
            </Button>
            <p className="text-center text-[10px] text-muted-foreground">
              This will simulate a UPI payment. In production, it opens your UPI app.
            </p>
          </div>
        </>
      )}

      {/* Step: Processing */}
      {step === "processing" && (
        <div className="flex flex-col items-center justify-center py-20 space-y-6">
          <div className="relative size-20">
            <div className="absolute inset-0 rounded-full border-2 border-primary/20" />
            <div className="absolute inset-0 rounded-full border-2 border-primary border-t-transparent animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Loader2 className="size-8 text-primary animate-spin" />
            </div>
          </div>
          <div className="text-center space-y-1">
            <p className="font-display text-base font-bold">Processing Payment</p>
            <p className="text-sm text-muted-foreground">Waiting for UPI confirmation...</p>
          </div>
          <p className="text-3xl font-display font-bold text-primary tabular-nums">
            {formatCurrency(amount)}
          </p>
        </div>
      )}

      {/* Step: Done */}
      {step === "done" && (
        <div className="flex flex-col items-center justify-center py-20 space-y-6">
          <div className="size-20 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
            <CheckCircle2 className="size-10 text-emerald-400" />
          </div>
          <div className="text-center space-y-1">
            <p className="font-display text-lg font-bold">Payment Successful!</p>
            <p className="text-sm text-muted-foreground">Generating your Bill QR code...</p>
          </div>
        </div>
      )}
    </div>
  );
}
