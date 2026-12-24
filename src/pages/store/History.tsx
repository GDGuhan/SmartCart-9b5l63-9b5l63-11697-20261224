import { useBillStore } from "@/stores/billStore";
import { formatWeight, formatDateTime } from "@/lib/utils";
import { CheckCircle2, XCircle, History as HistoryIcon } from "lucide-react";

export default function StoreHistory() {
  const verifications = useBillStore((s) => s.verifications);

  const passCount = verifications.filter((v) => v.status === "pass").length;
  const failCount = verifications.filter((v) => v.status === "fail").length;

  return (
    <div className="px-4 py-4 space-y-4">
      <div>
        <h1 className="font-display text-lg font-bold">Verification History</h1>
        <p className="text-xs text-muted-foreground">{verifications.length} verifications</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-border bg-card p-3 text-center">
          <p className="text-2xl font-display font-bold tabular-nums">{verifications.length}</p>
          <p className="text-xs text-muted-foreground">Total</p>
        </div>
        <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3 text-center">
          <p className="text-2xl font-display font-bold tabular-nums text-emerald-400">{passCount}</p>
          <p className="text-xs text-muted-foreground">Passed</p>
        </div>
        <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-3 text-center">
          <p className="text-2xl font-display font-bold tabular-nums text-red-400">{failCount}</p>
          <p className="text-xs text-muted-foreground">Flagged</p>
        </div>
      </div>

      {/* Verification list */}
      {verifications.length === 0 ? (
        <div className="text-center py-12 space-y-2">
          <HistoryIcon className="size-10 text-muted-foreground mx-auto" />
          <p className="font-display text-sm font-bold">No verifications yet</p>
          <p className="text-xs text-muted-foreground">Verified bills will appear here</p>
        </div>
      ) : (
        <div className="space-y-2">
          {verifications.map((v, i) => (
            <div
              key={i}
              className={`rounded-xl border bg-card p-4 ${
                v.status === "pass" ? "border-border" : "border-red-500/20"
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`size-9 rounded-full flex items-center justify-center flex-shrink-0 ${
                    v.status === "pass"
                      ? "bg-emerald-500/10"
                      : "bg-red-500/10"
                  }`}
                >
                  {v.status === "pass" ? (
                    <CheckCircle2 className="size-5 text-emerald-400" />
                  ) : (
                    <XCircle className="size-5 text-red-400" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-display font-bold">{v.billId}</p>
                  <p className="text-xs text-muted-foreground">{v.verifiedBy}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p
                    className={`text-sm font-display font-bold tabular-nums ${
                      v.status === "pass" ? "text-emerald-400" : "text-red-400"
                    }`}
                  >
                    {v.status === "pass" ? "PASS" : "FAIL"}
                  </p>
                  <p className="text-[10px] text-muted-foreground tabular-nums">
                    {v.percentDiff.toFixed(1)}% diff
                  </p>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="rounded-lg bg-muted/30 p-2 text-center">
                  <p className="text-[10px] text-muted-foreground">Declared</p>
                  <p className="text-xs font-display font-bold tabular-nums">
                    {formatWeight(v.declaredWeight)}
                  </p>
                </div>
                <div className="rounded-lg bg-muted/30 p-2 text-center">
                  <p className="text-[10px] text-muted-foreground">Actual</p>
                  <p
                    className={`text-xs font-display font-bold tabular-nums ${
                      v.status === "fail" ? "text-red-400" : ""
                    }`}
                  >
                    {formatWeight(v.actualWeight)}
                  </p>
                </div>
              </div>

              <p className="mt-2 text-[10px] text-muted-foreground text-right">
                {formatDateTime(v.verifiedAt)}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
