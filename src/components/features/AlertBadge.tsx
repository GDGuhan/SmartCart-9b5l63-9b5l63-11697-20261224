import type { AlertRecord } from "@/types";

interface AlertStatusConfig {
  label: string;
  className: string;
  dotClass: string;
}

const ALERT_MAP: Record<AlertRecord["status"], AlertStatusConfig> = {
  unresolved: {
    label: "Unresolved",
    className: "bg-red-500/10 text-red-400 border border-red-500/20",
    dotClass: "bg-red-400 animate-pulse",
  },
  resolved: {
    label: "Resolved",
    className: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
    dotClass: "bg-emerald-400",
  },
  escalated: {
    label: "Escalated",
    className: "bg-orange-500/10 text-orange-400 border border-orange-500/20",
    dotClass: "bg-orange-400",
  },
};

interface AlertBadgeProps {
  status: AlertRecord["status"];
}

export default function AlertBadge({ status }: AlertBadgeProps) {
  const config = ALERT_MAP[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium font-display ${config.className}`}
    >
      <span className={`size-1.5 rounded-full ${config.dotClass}`} />
      {config.label}
    </span>
  );
}
