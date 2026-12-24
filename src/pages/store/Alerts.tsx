import { useBillStore } from "@/stores/billStore";
import AlertBadge from "@/components/features/AlertBadge";
import { formatWeight, formatDateTime } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { AlertTriangle, CheckCircle2, ArrowUpCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function StoreAlerts() {
  const { alerts, updateAlertStatus } = useBillStore();
  const { toast } = useToast();

  const unresolvedCount = alerts.filter((a) => a.status === "unresolved").length;

  const handleResolve = (id: string) => {
    updateAlertStatus(id, "resolved", "Resolved after manual verification.");
    toast({ title: "Alert resolved", description: "Marked as resolved" });
  };

  const handleEscalate = (id: string) => {
    updateAlertStatus(id, "escalated", "Escalated to store manager for review.");
    toast({ title: "Alert escalated", description: "Referred to store manager" });
  };

  return (
    <div className="px-4 py-4 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-lg font-bold">Alerts</h1>
          <p className="text-xs text-muted-foreground">
            {unresolvedCount} unresolved · {alerts.length} total
          </p>
        </div>
        {unresolvedCount > 0 && (
          <div className="flex items-center gap-1.5 rounded-full bg-red-500/10 border border-red-500/20 px-3 py-1">
            <AlertTriangle className="size-3 text-red-400" />
            <span className="text-xs font-display text-red-400 tabular-nums">{unresolvedCount}</span>
          </div>
        )}
      </div>

      {alerts.length === 0 ? (
        <div className="text-center py-12 space-y-2">
          <CheckCircle2 className="size-10 text-emerald-400 mx-auto" />
          <p className="font-display text-sm font-bold">All clear</p>
          <p className="text-xs text-muted-foreground">No weight mismatch alerts</p>
        </div>
      ) : (
        <div className="space-y-3">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className={`rounded-xl border bg-card p-4 space-y-3 ${
                alert.status === "unresolved"
                  ? "border-red-500/30"
                  : alert.status === "escalated"
                  ? "border-orange-500/30"
                  : "border-border"
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-display font-bold">{alert.billId}</p>
                  <p className="text-xs text-muted-foreground">{alert.customerName}</p>
                </div>
                <AlertBadge status={alert.status} />
              </div>

              {/* Weight comparison */}
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-lg bg-muted/50 p-2">
                  <p className="text-[10px] text-muted-foreground">Declared</p>
                  <p className="text-sm font-display font-bold tabular-nums">
                    {formatWeight(alert.declaredWeight)}
                  </p>
                </div>
                <div className="rounded-lg bg-red-500/10 p-2">
                  <p className="text-[10px] text-muted-foreground">Actual</p>
                  <p className="text-sm font-display font-bold tabular-nums text-red-400">
                    {formatWeight(alert.actualWeight)}
                  </p>
                </div>
                <div className="rounded-lg bg-muted/50 p-2">
                  <p className="text-[10px] text-muted-foreground">Diff</p>
                  <p className="text-sm font-display font-bold tabular-nums text-red-400">
                    +{alert.percentDiff.toFixed(1)}%
                  </p>
                </div>
              </div>

              {alert.notes && (
                <p className="text-xs text-muted-foreground bg-muted/30 rounded-lg p-2">{alert.notes}</p>
              )}

              <div className="flex items-center justify-between">
                <p className="text-[10px] text-muted-foreground">{formatDateTime(alert.createdAt)}</p>
                {alert.status === "unresolved" && (
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-xs gap-1 h-7"
                      onClick={() => handleEscalate(alert.id)}
                    >
                      <ArrowUpCircle className="size-3" />
                      Escalate
                    </Button>
                    <Button
                      size="sm"
                      className="text-xs gap-1 h-7"
                      onClick={() => handleResolve(alert.id)}
                    >
                      <CheckCircle2 className="size-3" />
                      Resolve
                    </Button>
                  </div>
                )}
                {alert.status === "resolved" && alert.resolvedAt && (
                  <p className="text-[10px] text-emerald-400">
                    Resolved {formatDateTime(alert.resolvedAt)}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
