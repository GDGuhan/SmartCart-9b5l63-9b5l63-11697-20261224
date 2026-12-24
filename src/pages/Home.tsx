import { Link } from "react-router-dom";
import { QrCode, ShoppingCart, CreditCard, ScanLine, ArrowRight, Shield, Weight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-illustration.jpg";

const STEPS = [
  {
    icon: <QrCode className="size-6" />,
    title: "Scan QR",
    desc: "Scan product QR codes as you shop",
    color: "text-primary bg-primary/10 border-primary/20",
  },
  {
    icon: <ShoppingCart className="size-6" />,
    title: "Build Cart",
    desc: "Add quantity or weight for each item",
    color: "text-amber-400 bg-amber-400/10 border-amber-400/20",
  },
  {
    icon: <CreditCard className="size-6" />,
    title: "Pay via UPI",
    desc: "Pay using store's UPI ID directly",
    color: "text-blue-400 bg-blue-400/10 border-blue-400/20",
  },
  {
    icon: <ScanLine className="size-6" />,
    title: "Exit Gate",
    desc: "Show Bill QR — weight auto-verified",
    color: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  },
];

const STATS = [
  { value: "< 2 min", label: "Avg checkout" },
  { value: "₹0", label: "No extra charges" },
  { value: "±5%", label: "Weight tolerance" },
];

export default function Home() {
  return (
    <div className="hud-grid">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImg}
            alt="SmartCart retail"
            className="size-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background" />
        </div>

        <div className="relative px-4 pt-8 pb-12 space-y-6">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 border border-primary/20 px-3 py-1">
            <QrCode className="size-3.5 text-primary" />
            <span className="text-xs font-display text-primary">SELF-BILLING SYSTEM</span>
          </div>

          <div className="space-y-3 max-w-lg">
            <h1 className="font-display text-3xl sm:text-4xl font-bold leading-tight text-balance">
              Scan. Pay.
              <br />
              <span className="text-primary">Exit.</span>
            </h1>
            <p className="text-base text-muted-foreground text-pretty leading-relaxed max-w-md">
              Skip the billing queue. Scan product QR codes while you shop, pay via UPI, and walk
              out — all verified by weight at the exit gate.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="gap-2 font-display">
              <Link to="/scan">
                Start Shopping
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="gap-2">
              <Link to="/store/verify">
                <Shield className="size-4" />
                Store Mode
              </Link>
            </Button>
          </div>

          {/* Stats strip */}
          <div className="flex gap-6 pt-2">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <p className="text-lg font-display font-bold tabular-nums">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="px-4 py-10 space-y-6">
        <div className="space-y-1">
          <h2 className="font-display text-lg font-bold">How it works</h2>
          <p className="text-sm text-muted-foreground">Four steps to skip the queue</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {STEPS.map((step, i) => (
            <div
              key={step.title}
              className="relative rounded-xl border border-border bg-card p-4 space-y-3"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="flex items-center gap-2">
                <span className="text-xs font-display text-muted-foreground tabular-nums">
                  0{i + 1}
                </span>
                <div className={`size-10 rounded-lg border flex items-center justify-center ${step.color}`}>
                  {step.icon}
                </div>
              </div>
              <div>
                <h3 className="text-sm font-bold font-display">{step.title}</h3>
                <p className="text-xs text-muted-foreground mt-0.5 text-pretty">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Weight verification explainer */}
      <section className="px-4 pb-10 space-y-4">
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2">
            <div className="p-6 space-y-4">
              <div className="size-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                <Weight className="size-5 text-emerald-400" />
              </div>
              <h3 className="font-display text-base font-bold">Weight Verification</h3>
              <p className="text-sm text-muted-foreground text-pretty leading-relaxed">
                Every item in your cart has a known weight. At the exit gate, your bag is weighed
                against the total declared weight. A ±5% tolerance accounts for packaging
                variations.
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div className="weight-pass rounded-lg p-3 text-center">
                  <p className="text-xs text-emerald-400 font-display font-bold">PASS</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">Within ±5%</p>
                </div>
                <div className="weight-fail rounded-lg p-3 text-center">
                  <p className="text-xs text-red-400 font-display font-bold">ALERT</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">Manual check</p>
                </div>
              </div>
            </div>
            <div className="relative bg-muted/30 p-6 flex items-center justify-center">
              <div className="space-y-3 w-full max-w-xs">
                {/* Mini gauge demo */}
                <div className="rounded-lg bg-card border border-border p-4 space-y-2">
                  <div className="flex justify-between text-xs font-display">
                    <span className="text-muted-foreground">Declared</span>
                    <span className="text-muted-foreground">Actual</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold font-display tabular-nums">
                    <span>8.7 kg</span>
                    <span className="text-emerald-400">8.65 kg</span>
                  </div>
                  <div className="relative h-3 rounded bg-muted overflow-hidden">
                    <div className="absolute inset-y-0 left-[35%] right-[35%] bg-emerald-500/15 border-x border-emerald-500/30" />
                    <div className="absolute inset-y-0.5 left-[49%] w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_hsl(152,69%,45%,0.5)]" />
                  </div>
                  <p className="text-center text-[10px] font-display text-emerald-400">
                    ✓ WITHIN TOLERANCE (-0.6%)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
