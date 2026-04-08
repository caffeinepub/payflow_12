import { j as jsxRuntimeExports, E as Slot, a as cn, F as cva } from "./index-D2k6_Fq_.js";
const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
        secondary: "border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
        destructive: "border-transparent bg-destructive text-destructive-foreground [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline: "text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
function Badge({
  className,
  variant,
  asChild = false,
  ...props
}) {
  const Comp = asChild ? Slot : "span";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Comp,
    {
      "data-slot": "badge",
      className: cn(badgeVariants({ variant }), className),
      ...props
    }
  );
}
function getStatusKind(status) {
  return status.__kind__;
}
const MONEY_ORDER_TIERS = [
  [100, 9],
  [200, 12.5],
  [299, 15],
  [349, 17],
  [400, 19],
  [500, 20],
  [601, 23],
  [702, 25],
  [800, 28],
  [901, 29],
  [967, 30],
  [1e3, 41]
];
function calculateMoneyOrderCommission(amount) {
  const exact = MONEY_ORDER_TIERS.find(([tier]) => tier === Math.round(amount));
  if (exact) return exact[1];
  const sorted = [...MONEY_ORDER_TIERS].sort((a, b) => a[0] - b[0]);
  for (let i = sorted.length - 1; i >= 0; i--) {
    if (amount >= sorted[i][0]) {
      if (i < sorted.length - 1) {
        const [lowerAmt, lowerComm] = sorted[i];
        const [upperAmt, upperComm] = sorted[i + 1];
        const ratio = (amount - lowerAmt) / (upperAmt - lowerAmt);
        return lowerComm + ratio * (upperComm - lowerComm);
      }
      return sorted[i][1];
    }
  }
  return amount / 100 * 9;
}
function formatRupees(paise) {
  const amount = Number(paise) / 100;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2
  }).format(amount);
}
function formatDate(timestamp) {
  const ms = Number(timestamp) / 1e6;
  return new Date(ms).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}
export {
  Badge as B,
  formatDate as a,
  calculateMoneyOrderCommission as c,
  formatRupees as f,
  getStatusKind as g
};
