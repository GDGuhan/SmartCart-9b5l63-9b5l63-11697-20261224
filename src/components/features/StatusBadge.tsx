import type { Bill } from "@/types";

interface StatusConfig {
  label: string;
  className: string;
  dotClass: string;
}

const STATUS_MAP: Record<Bill["paymentStatus"], StatusConfig> = {
  pending: {
    label: "Pending",
    className: "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20",
    dotClass: "bg-yellow-400",
  },
  paid: {
    label: "Paid",
    className: "bg-blue-500/10 text-blue-400 border border-blue-500/20",
    dotClass: "bg-blue-400",
  },
  verified: {
    label: "Verified",
    className: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
    dotClass: "bg-emerald-400",
  },
  flagged: {
    label: "Flagged",
    className: "bg-red-500/10 text-red-400 border border-red-500/20",
    dotClass: "bg-red-400",
  },
};

interface StatusBadgeProps {
  status: Bill["paymentStatus"];
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const config = STATUS_MAP[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium font-display ${config.className}`}
    >
      <span className={`size-1.5 rounded-full ${config.dotClass}`} />
      {config.label}
    </span>
  );
}
