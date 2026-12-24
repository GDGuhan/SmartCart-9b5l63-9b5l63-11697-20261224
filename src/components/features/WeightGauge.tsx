import { formatWeight } from "@/lib/utils";

interface WeightGaugeProps {
  declared: number;
  actual: number;
  tolerancePercent: number;
}

export default function WeightGauge({ declared, actual, tolerancePercent }: WeightGaugeProps) {
  const diff = ((actual - declared) / declared) * 100;
  const absDiff = Math.abs(diff);
  const isPass = absDiff <= tolerancePercent;

  const barMin = declared * (1 - tolerancePercent * 2 / 100);
  const barMax = declared * (1 + tolerancePercent * 2 / 100);
  const range = barMax - barMin;

  const toleranceLow = ((declared * (1 - tolerancePercent / 100) - barMin) / range) * 100;
  const toleranceHigh = ((declared * (1 + tolerancePercent / 100) - barMin) / range) * 100;
  const actualPos = Math.min(100, Math.max(0, ((actual - barMin) / range) * 100));
  const declaredPos = ((declared - barMin) / range) * 100;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <p className="text-xs text-muted-foreground font-body">Declared</p>
          <p className="text-lg font-bold font-display tabular-nums">{formatWeight(declared)}</p>
        </div>
        <div
          className={`rounded-lg px-4 py-2 text-center ${isPass ? "weight-pass" : "weight-fail"}`}
        >
          <p className="text-xs text-muted-foreground font-body">Difference</p>
          <p
            className={`text-xl font-bold font-display tabular-nums ${
              isPass ? "text-emerald-400" : "text-red-400"
            }`}
          >
            {diff > 0 ? "+" : ""}
            {diff.toFixed(1)}%
          </p>
        </div>
        <div className="space-y-0.5 text-right">
          <p className="text-xs text-muted-foreground font-body">Actual</p>
          <p className="text-lg font-bold font-display tabular-nums">{formatWeight(actual)}</p>
        </div>
      </div>

      {/* Visual bar */}
      <div className="relative h-8 rounded-md bg-muted overflow-hidden">
        {/* Tolerance zone */}
        <div
          className="absolute top-0 h-full bg-emerald-500/15 border-x border-emerald-500/30"
          style={{ left: `${toleranceLow}%`, width: `${toleranceHigh - toleranceLow}%` }}
        />
        {/* Declared marker */}
        <div
          className="absolute top-0 h-full w-0.5 bg-foreground/40"
          style={{ left: `${declaredPos}%` }}
        />
        {/* Actual marker */}
        <div
          className={`absolute top-1 bottom-1 w-2 rounded-full ${
            isPass ? "bg-emerald-400 shadow-[0_0_8px_hsl(152,69%,45%,0.5)]" : "bg-red-400 shadow-[0_0_8px_hsl(0,72%,55%,0.5)]"
          }`}
          style={{ left: `${actualPos}%`, transform: "translateX(-50%)" }}
        />
      </div>

      <div className="flex justify-between text-[10px] font-display text-muted-foreground">
        <span>-{tolerancePercent}% zone</span>
        <span className={`font-semibold ${isPass ? "text-emerald-400" : "text-red-400"}`}>
          {isPass ? "✓ WITHIN TOLERANCE" : "✗ EXCEEDS TOLERANCE"}
        </span>
        <span>+{tolerancePercent}% zone</span>
      </div>
    </div>
  );
}
