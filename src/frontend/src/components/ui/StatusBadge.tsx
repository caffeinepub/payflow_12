import { Badge } from "@/components/ui/badge";
import type { TransactionStatus } from "../../types";

interface StatusBadgeProps {
  status: TransactionStatus;
}

type BadgeVariant = "default" | "secondary" | "destructive" | "outline";

const STATUS_CONFIG: Record<
  string,
  { label: string; variant: BadgeVariant; className: string }
> = {
  Completed: {
    label: "Completed",
    variant: "outline",
    className:
      "text-[oklch(0.45_0.14_250)] border-[oklch(0.75_0.10_250/0.5)] bg-[oklch(0.96_0.04_250/0.6)]",
  },
  Pending: {
    label: "Pending",
    variant: "outline",
    className:
      "text-[oklch(0.50_0.14_75)] border-[oklch(0.75_0.10_75/0.5)] bg-[oklch(0.97_0.04_75/0.6)]",
  },
  Processing: { label: "Processing", variant: "default", className: "" },
  Failed: {
    label: "Failed",
    variant: "outline",
    className:
      "text-[oklch(0.48_0.20_25)] border-[oklch(0.70_0.15_25/0.5)] bg-[oklch(0.97_0.04_25/0.6)]",
  },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status.__kind__] ?? {
    label: status.__kind__,
    variant: "secondary" as BadgeVariant,
    className: "",
  };
  return (
    <Badge variant={config.variant} className={config.className}>
      {config.label}
    </Badge>
  );
}
