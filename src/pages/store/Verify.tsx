import { useState } from "react";
import { useBillStore } from "@/stores/billStore";
import WeightGauge from "@/components/features/WeightGauge";
import StatusBadge from "@/components/features/StatusBadge";
import { STORE_CONFIG } from "@/constants/config";
import { formatCurrency, formatWeight, formatDateTime, calculateWeightDiff } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScanLine, CheckCircle2, AlertTriangle, Search, Weight, QrCode } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import scannerBg from "@/assets/scanner-bg.jpg";

type VerifyStep = "scan" | "weighing" | "result";

export default function StoreVerify() {
  const [step, setStep] = useState<VerifyStep>("scan");
  const [billIdInput, setBillIdInput] = useState("");
  const [actualWeight, setActualWeight] = useState("");
  const [selectedBillId, setSelectedBillId] = useState<string | null>(null);
  const { bills, addVerification, addAlert, updateBillStatus } = useBillStore();
  const { toast } = useToast();

  const selectedBill = bills.find((b) => b.id === selectedBillId);

  const handleScanBill = () => {
    const bill = bills.find((b) => b.id === billIdInput.trim());
    if (!bill) {
      toast({ variant: "destructive", title: "Bill not found", description: "Check the bill ID and try again" });
      return;
    }
    if (bill.paymentStatus !== "paid") {
      toast({ variant: "destructive", title: "Invalid bill", description: `Bill status is "${bill.paymentStatus}"` });
      return;
    }
    setSelectedBillId(bill.id);
    setStep("weighing");
  };

  const handleVerify = () => {
    if (!selectedBill) return;
    const actual = parseFloat(actualWeight);
    if (isNaN(actual) || actual <= 0) {
      toast({ variant: "destructive", title: "Invalid weight", description: "Enter the actual bag weight in grams" });
      return;
    }

    const diff = calculateWeightDiff(selectedBill.totalDeclaredWeight, actual);
    const tolerancePercent = STORE_CONFIG.weightTolerance * 100;
    const pass = diff <= tolerancePercent;

    addVerification({
      billId: selectedBill.id,
      declaredWeight: selectedBill.totalDeclaredWeight,
      actualWeight: actual,
      tolerance: tolerancePercent,
      percentDiff: diff,
      status: pass ? "pass" : "fail",
      verifiedAt: new Date().toISOString(),
      verifiedBy: "Gate-A Scanner",
    });

    if (pass) {
      updateBillStatus(selectedBill.id, "verified");
    } else {
      updateBillStatus(selectedBill.id, "flagged");
      addAlert({
        id: `ALERT-${Date.now()}`,
        billId: selectedBill.id,
        customerName: selectedBill.customerName,
        declaredWeight: selectedBill.totalDeclaredWeight,
        actualWeight: actual,
        percentDiff: diff,
        status: "unresolved",
        createdAt: new Date().toISOString(),
        notes: `Weight mismatch: declared ${formatWeight(selectedBill.totalDeclaredWeight)} vs actual ${formatWeight(actual)}`,
      });
    }

    setStep("result");
  };

  const resetFlow = () => {
    setStep("scan");
    setBillIdInput("");
    setActualWeight("");
    setSelectedBillId(null);
  };

  return (
    <div className="px-4 py-6 max-w-xl mx-auto space-y-6">
      {/* Step: Scan */}
      {step === "scan" && (
        <>
          <div className="text-center space-y-2">
            <div className="size-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto">
              <ScanLine className="size-7 text-primary" />
            </div>
            <h1 className="font-display text-xl font-bold">Exit Gate Verification</h1>
            <p className="text-sm text-muted-foreground">Scan or enter the customer's Bill QR code</p>
          </div>

          {/* Scanner visual */}
          <div className="relative rounded-xl overflow-hidden border border-primary/30 scanner-glow">
            <img src={scannerBg} alt="" className="w-full h-40 object-cover opacity-50" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative size-24">
                <div className="absolute top-0 left-0 size-6 border-t-2 border-l-2 border-primary" />
                <div className="absolute top-0 right-0 size-6 border-t-2 border-r-2 border-primary" />
                <div className="absolute bottom-0 left-0 size-6 border-b-2 border-l-2 border-primary" />
                <div className="absolute bottom-0 right-0 size-6 border-b-2 border-r-2 border-primary" />
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-primary animate-scan-line" />
              </div>
            </div>
          </div>

          {/* Manual entry */}
          <div className="space-y-3">
            <label className="text-sm font-medium">Or enter Bill ID manually:</label>
            <div className="flex gap-2">
              <Input
                placeholder="e.g. BILL-20250125-003"
                value={billIdInput}
                onChange={(e) => setBillIdInput(e.target.value)}
                className="bg-card font-display text-sm"
              />
              <Button onClick={handleScanBill} className="gap-1 font-display flex-shrink-0">
                <Search className="size-4" />
                Lookup
              </Button>
            </div>
          </div>

          {/* Quick select from paid bills */}
          <div className="space-y-2">
            <p className="text-xs text-muted-foreground font-medium">Paid bills awaiting verification:</p>
            <div className="space-y-2">
              {bills
                .filter((b) => b.paymentStatus === "paid")
                .map((bill) => (
                  <button
                    key={bill.id}
                    onClick={() => {
                      setBillIdInput(bill.id);
                      setSelectedBillId(bill.id);
                      setStep("weighing");
                    }}
                    className="w-full flex items-center gap-3 rounded-lg border border-border bg-card p-3 text-left hover:border-primary/40 transition-colors"
                  >
                    <div className="size-9 rounded-lg bg-blue-500/10 flex items-center justify-center">
                      <QrCode className="size-4 text-blue-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-display font-bold">{bill.id}</p>
                      <p className="text-xs text-muted-foreground">
                        {bill.customerName} · {formatCurrency(bill.totalAmount)}
                      </p>
                    </div>
                    <p className="text-xs font-display text-muted-foreground tabular-nums">
                      {formatWeight(bill.totalDeclaredWeight)}
                    </p>
                  </button>
                ))}
              {bills.filter((b) => b.paymentStatus === "paid").length === 0 && (
                <p className="text-xs text-muted-foreground text-center py-4">No bills awaiting verification</p>
              )}
            </div>
          </div>
        </>
      )}

      {/* Step: Weighing */}
      {step === "weighing" && selectedBill && (
        <>
          <div className="text-center space-y-1">
            <h1 className="font-display text-xl font-bold">Weigh the Bag</h1>
            <p className="text-sm text-muted-foreground">Place the customer's bag on the scale</p>
          </div>

          {/* Bill info */}
          <div className="rounded-xl border border-border bg-card p-4 space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-sm font-display font-bold">{selectedBill.id}</p>
              <StatusBadge status={selectedBill.paymentStatus} />
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div>
                <p className="text-xs text-muted-foreground">Customer</p>
                <p className="text-sm font-medium truncate">{selectedBill.customerName}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Amount</p>
                <p className="text-sm font-display font-bold tabular-nums text-primary">
                  {formatCurrency(selectedBill.totalAmount)}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Declared</p>
                <p className="text-sm font-display font-bold tabular-nums">
                  {formatWeight(selectedBill.totalDeclaredWeight)}
                </p>
              </div>
            </div>
          </div>

          {/* Weight input */}
          <div className="rounded-xl border-2 border-primary/30 bg-primary/5 p-6 space-y-4 scanner-glow">
            <div className="flex items-center gap-2 justify-center">
              <Weight className="size-5 text-primary" />
              <label className="font-display text-sm font-bold text-primary">ENTER ACTUAL WEIGHT</label>
            </div>
            <div className="relative">
              <Input
                type="number"
                placeholder="Weight in grams"
                value={actualWeight}
                onChange={(e) => setActualWeight(e.target.value)}
                className="bg-card text-center text-2xl font-display font-bold h-14 tabular-nums"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground font-display">
                grams
              </span>
            </div>
            <p className="text-center text-xs text-muted-foreground">
              Tolerance: ±{STORE_CONFIG.weightTolerance * 100}% (
              {formatWeight(selectedBill.totalDeclaredWeight * (1 - STORE_CONFIG.weightTolerance))} –{" "}
              {formatWeight(selectedBill.totalDeclaredWeight * (1 + STORE_CONFIG.weightTolerance))})
            </p>
          </div>

          <div className="flex gap-3">
            <Button variant="outline" className="flex-1" onClick={resetFlow}>
              Cancel
            </Button>
            <Button className="flex-1 gap-2 font-display" onClick={handleVerify}>
              <ScanLine className="size-4" />
              Verify Weight
            </Button>
          </div>
        </>
      )}

      {/* Step: Result */}
      {step === "result" && selectedBill && (
        <>
          {(() => {
            const actual = parseFloat(actualWeight);
            const diff = calculateWeightDiff(selectedBill.totalDeclaredWeight, actual);
            const pass = diff <= STORE_CONFIG.weightTolerance * 100;

            return (
              <>
                <div className="text-center space-y-3">
                  <div
                    className={`size-20 rounded-full flex items-center justify-center mx-auto ${
                      pass
                        ? "bg-emerald-500/10 border-2 border-emerald-500/30"
                        : "bg-red-500/10 border-2 border-red-500/30"
                    }`}
                  >
                    {pass ? (
                      <CheckCircle2 className="size-10 text-emerald-400" />
                    ) : (
                      <AlertTriangle className="size-10 text-red-400" />
                    )}
                  </div>
                  <h1
                    className={`font-display text-2xl font-bold ${
                      pass ? "text-emerald-400" : "text-red-400"
                    }`}
                  >
                    {pass ? "VERIFIED — PASS" : "MISMATCH — ALERT"}
                  </h1>
                  <p className="text-sm text-muted-foreground">
                    {pass
                      ? "Weight is within tolerance. Customer may exit."
                      : "Weight exceeds tolerance. Manual check required."}
                  </p>
                </div>

                {/* Weight gauge */}
                <div className="rounded-xl border border-border bg-card p-4">
                  <WeightGauge
                    declared={selectedBill.totalDeclaredWeight}
                    actual={actual}
                    tolerancePercent={STORE_CONFIG.weightTolerance * 100}
                  />
                </div>

                {/* Bill details */}
                <div className="rounded-xl border border-border bg-card p-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Bill ID</span>
                    <span className="font-display font-bold">{selectedBill.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Customer</span>
                    <span>{selectedBill.customerName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Amount Paid</span>
                    <span className="font-display font-bold text-primary tabular-nums">
                      {formatCurrency(selectedBill.totalAmount)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">HMAC</span>
                    <span className="font-display text-xs text-foreground/50">{selectedBill.hmacSignature}</span>
                  </div>
                </div>

                <Button className="w-full font-display" onClick={resetFlow}>
                  Scan Next Bill
                </Button>
              </>
            );
          })()}
        </>
      )}
    </div>
  );
}
