import { useRouter } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Clock,
  Copy,
  FileText,
  History,
  ReceiptText,
  TrendingUp,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";

import { EmptyState } from "../components/ui/EmptyState";
import { StatusBadge } from "../components/ui/StatusBadge";
import {
  useTransaction,
  useTransactionHistory,
} from "../hooks/useTransactions";
import {
  type Transaction,
  calculateMoneyOrderCommission,
  formatDate,
  formatRupees,
  getStatusKind,
} from "../types";

// ── Types ─────────────────────────────────────────────────────────────────────
type FilterStatus = "All" | "Completed" | "Pending" | "Processing" | "Failed";

const FILTER_OPTIONS: FilterStatus[] = [
  "All",
  "Completed",
  "Pending",
  "Processing",
  "Failed",
];

// ── Payment Type Badge ─────────────────────────────────────────────────────────
function MoneyOrderBadge() {
  return (
    <Badge
      variant="secondary"
      className="text-[10px] h-5 px-1.5 gap-1 shrink-0 bg-accent/15 text-accent-foreground border-accent/25"
    >
      <FileText className="w-2.5 h-2.5" />
      Money Order
    </Badge>
  );
}

// ── Skeleton Row ──────────────────────────────────────────────────────────────
function TransactionRowSkeleton() {
  return (
    <div className="flex items-center gap-4 px-5 py-4 border-b border-border last:border-0">
      <Skeleton className="w-10 h-10 rounded-full shrink-0" />
      <div className="flex-1 space-y-1.5 min-w-0">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-3 w-24" />
      </div>
      <div className="text-right space-y-1.5">
        <Skeleton className="h-4 w-24 ml-auto" />
        <Skeleton className="h-5 w-16 ml-auto rounded-full" />
      </div>
    </div>
  );
}

// ── Transaction Row ───────────────────────────────────────────────────────────
interface RowProps {
  tx: Transaction;
  onClick: () => void;
}

function TransactionRow({ tx, onClick }: RowProps) {
  const kind = getStatusKind(tx.status);

  return (
    <motion.button
      onClick={onClick}
      className="w-full flex items-center gap-4 px-5 py-4 border-b border-border last:border-0 hover:bg-muted/40 transition-colors duration-150 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
      whileHover={{ x: 2 }}
      transition={{ duration: 0.15 }}
      data-ocid="transaction-row"
    >
      {/* Icon circle */}
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
          kind === "Failed"
            ? "bg-destructive/10 text-destructive"
            : kind === "Pending" || kind === "Processing"
              ? "bg-amber-50 text-amber-600"
              : "bg-primary/10 text-primary"
        }`}
      >
        <ArrowUpRight className="w-4 h-4" />
      </div>

      {/* Name + date + type */}
      <div className="flex-1 min-w-0">
        <p className="font-display font-medium text-sm text-foreground truncate">
          {tx.recipientBankDetails.accountHolderName}
        </p>
        <div className="flex items-center gap-2 mt-0.5 flex-wrap">
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {formatDate(tx.timestamp)}
          </p>
          <MoneyOrderBadge />
        </div>
      </div>

      {/* Commission earned badge (desktop) */}
      <div className="hidden sm:flex items-center">
        <Badge className="bg-accent/15 text-accent-foreground border-accent/25 gap-1 text-xs">
          <TrendingUp className="w-3 h-3" />+{formatRupees(tx.commissionAmount)}
        </Badge>
      </div>

      {/* Amount + status */}
      <div className="text-right shrink-0">
        <p className="font-display font-semibold text-sm text-foreground tabular-nums">
          {formatRupees(tx.amount)}
        </p>
        <div className="mt-1">
          <StatusBadge status={tx.status} />
        </div>
      </div>
    </motion.button>
  );
}

// ── Detail Row Helper ──────────────────────────────────────────────────────────
function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 py-2.5">
      <span className="text-sm text-muted-foreground shrink-0">{label}</span>
      <span className="text-sm font-medium text-foreground text-right break-all">
        {value}
      </span>
    </div>
  );
}

// ── Receipt Detail Sheet ──────────────────────────────────────────────────────
interface DetailProps {
  txId: bigint | null;
  open: boolean;
  onClose: () => void;
}

function TransactionDetailSheet({ txId, open, onClose }: DetailProps) {
  const { data: tx, isLoading } = useTransaction(open ? txId : null);

  function copyTxId() {
    if (!tx) return;
    navigator.clipboard.writeText(tx.id.toString());
    toast.success("Transaction ID copied");
  }

  const amountRaw = tx ? Number(tx.amount) / 100 : 0;
  const commissionTotal = tx ? Number(tx.commissionAmount) / 100 : 0;
  const commissionFromTier =
    amountRaw > 0 ? calculateMoneyOrderCommission(amountRaw) : 0;

  // Detect if UPI ID is stored in routingNumber field
  const upiId = tx?.recipientBankDetails.routingNumber ?? "";
  const isUpiFormat = upiId.includes("@");

  return (
    <Sheet open={open} onOpenChange={(v) => !v && onClose()}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-md flex flex-col p-0"
        data-ocid="receipt-drawer"
      >
        {/* Header */}
        <SheetHeader className="flex flex-row items-center justify-between px-6 py-4 border-b border-border bg-card shrink-0">
          <SheetTitle className="font-display font-semibold text-base flex items-center gap-2">
            <ReceiptText className="w-4 h-4 text-primary" />
            Money Order Receipt
          </SheetTitle>
          <SheetClose asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              aria-label="Close receipt"
              data-ocid="receipt-close"
            >
              <X className="w-4 h-4" />
            </Button>
          </SheetClose>
        </SheetHeader>

        <ScrollArea className="flex-1">
          {isLoading || !tx ? (
            <div className="px-6 py-6 space-y-3">
              {["a", "b", "c", "d", "e", "f", "g", "h"].map((k) => (
                <div
                  key={`skeleton-detail-${k}`}
                  className="flex justify-between py-2"
                >
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-32" />
                </div>
              ))}
            </div>
          ) : (
            <div className="px-6 py-6 space-y-6">
              {/* Amount hero */}
              <div className="text-center py-5 bg-muted/40 rounded-xl">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                  Amount Sent
                </p>
                <p className="font-display font-bold text-3xl text-foreground tabular-nums">
                  {formatRupees(tx.amount)}
                </p>
                <div className="mt-2 flex items-center justify-center gap-2">
                  <StatusBadge status={tx.status} />
                  <MoneyOrderBadge />
                </div>
              </div>

              {/* Commission earned */}
              <div className="text-center py-4 bg-accent/8 rounded-xl border border-accent/20">
                <p className="text-xs text-accent-foreground/60 uppercase tracking-wider mb-1">
                  Commission Earned
                </p>
                <p className="font-display font-bold text-2xl text-accent-foreground">
                  +₹{commissionFromTier.toFixed(2)}
                </p>
              </div>

              {/* Recipient details */}
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                  Recipient Details
                </p>
                <div className="rounded-lg border border-border">
                  <div className="px-4 divide-y divide-border">
                    <DetailRow
                      label="Recipient Name"
                      value={tx.recipientBankDetails.accountHolderName}
                    />
                    {isUpiFormat ? (
                      <DetailRow label="UPI ID" value={upiId} />
                    ) : (
                      <>
                        <DetailRow
                          label="Bank Name"
                          value={tx.recipientBankDetails.bankName}
                        />
                        <DetailRow
                          label="Account No."
                          value={tx.recipientBankDetails.accountNumber}
                        />
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Commission breakdown */}
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                  Commission Breakdown
                </p>
                <div className="rounded-lg border border-border bg-card">
                  <div className="px-4 divide-y divide-border">
                    <DetailRow
                      label="Commission rate (tier)"
                      value={`₹${commissionFromTier.toFixed(2)}`}
                    />
                    <div className="flex justify-between gap-4 py-2.5">
                      <span className="text-sm font-semibold text-foreground">
                        Total Commission
                      </span>
                      <span className="text-sm font-semibold text-accent-foreground tabular-nums">
                        ₹{commissionTotal.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Meta */}
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                  Transaction Info
                </p>
                <div className="rounded-lg border border-border">
                  <div className="px-4 divide-y divide-border">
                    <DetailRow label="Payment Type" value="Money Order" />
                    <DetailRow
                      label="Date & Time"
                      value={formatDate(tx.timestamp)}
                    />
                    {tx.note && <DetailRow label="Note" value={tx.note} />}
                    <div className="flex justify-between items-center gap-4 py-2.5">
                      <span className="text-sm text-muted-foreground shrink-0">
                        Transaction ID
                      </span>
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="text-xs font-mono text-foreground truncate max-w-[140px]">
                          #{tx.id.toString()}
                        </span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 shrink-0"
                          onClick={copyTxId}
                          aria-label="Copy transaction ID"
                          data-ocid="copy-txid"
                        >
                          <Copy className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </ScrollArea>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-border bg-card shrink-0">
          <p className="text-xs text-center text-muted-foreground">
            Wrong transaction?{" "}
            <a
              href="mailto:charangoud271@gmail.com"
              className="text-primary underline underline-offset-2 hover:opacity-80 transition-opacity"
            >
              Contact support
            </a>
          </p>
        </div>
      </SheetContent>
    </Sheet>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export function HistoryPage() {
  const router = useRouter();
  const { data: transactions, isLoading } = useTransactionHistory();
  const [filter, setFilter] = useState<FilterStatus>("All");
  const [selectedTxId, setSelectedTxId] = useState<bigint | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const filtered = useMemo(() => {
    if (!transactions) return [];
    if (filter === "All") return transactions;
    return transactions.filter((tx) => getStatusKind(tx.status) === filter);
  }, [transactions, filter]);

  function openReceipt(id: bigint) {
    setSelectedTxId(id);
    setDrawerOpen(true);
  }

  function closeReceipt() {
    setDrawerOpen(false);
    setTimeout(() => setSelectedTxId(null), 300);
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-foreground">
            Transaction History
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            View all your money order records
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => router.navigate({ to: "/send" })}
          data-ocid="send-money-cta"
        >
          <ArrowUpRight className="w-4 h-4 mr-1.5" />
          Buy Order
        </Button>
      </div>

      {/* Filter tabs */}
      <Tabs
        value={filter}
        onValueChange={(v) => setFilter(v as FilterStatus)}
        data-ocid="history-filter-tabs"
      >
        <TabsList className="w-full sm:w-auto overflow-x-auto">
          {FILTER_OPTIONS.map((opt) => (
            <TabsTrigger
              key={opt}
              value={opt}
              className="text-xs sm:text-sm gap-1.5"
              data-ocid={`filter-${opt.toLowerCase()}`}
            >
              {opt}
              {opt !== "All" && transactions && (
                <Badge
                  variant="secondary"
                  className="text-[10px] h-4 px-1.5 min-w-0"
                >
                  {
                    transactions.filter(
                      (tx) => getStatusKind(tx.status) === opt,
                    ).length
                  }
                </Badge>
              )}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {/* Transaction list card */}
      <div className="bg-card border border-border rounded-xl shadow-subtle overflow-hidden">
        {/* Column headers (desktop) */}
        <div className="hidden sm:grid grid-cols-[1fr_auto_auto_auto] gap-4 px-5 py-3 border-b border-border bg-muted/40">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Recipient
          </span>
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider text-right">
            Commission
          </span>
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider text-right">
            Amount
          </span>
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider text-right w-20">
            Status
          </span>
        </div>

        {/* Loading skeletons */}
        {isLoading && (
          <div data-ocid="history-loading">
            {(["r1", "r2", "r3", "r4", "r5"] as const).map((k) => (
              <TransactionRowSkeleton key={k} />
            ))}
          </div>
        )}

        {/* Empty state */}
        {!isLoading && filtered.length === 0 && (
          <EmptyState
            icon={History}
            title={
              filter === "All"
                ? "No money orders yet"
                : `No ${filter.toLowerCase()} orders`
            }
            description={
              filter === "All"
                ? "Your money order history will appear here once you buy your first order."
                : `You don't have any ${filter.toLowerCase()} orders to display.`
            }
            action={
              filter === "All"
                ? {
                    label: "Buy your first money order",
                    onClick: () => router.navigate({ to: "/send" }),
                  }
                : {
                    label: "Show all orders",
                    onClick: () => setFilter("All"),
                  }
            }
          />
        )}

        {/* Transaction rows */}
        {!isLoading && filtered.length > 0 && (
          <AnimatePresence initial={false}>
            {filtered.map((tx, index) => (
              <motion.div
                key={tx.id.toString()}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, delay: index * 0.04 }}
              >
                <TransactionRow tx={tx} onClick={() => openReceipt(tx.id)} />
              </motion.div>
            ))}
          </AnimatePresence>
        )}

        {/* Summary footer */}
        {!isLoading && filtered.length > 0 && (
          <>
            <Separator />
            <div className="px-5 py-3 flex items-center justify-between text-xs text-muted-foreground bg-muted/20">
              <span>
                {filtered.length} money order{filtered.length !== 1 ? "s" : ""}
              </span>
              <span className="flex items-center gap-1">
                <FileText className="w-3 h-3" />
                Custom commission tiers apply
              </span>
            </div>
          </>
        )}
      </div>

      {/* Receipt detail drawer */}
      <TransactionDetailSheet
        txId={selectedTxId}
        open={drawerOpen}
        onClose={closeReceipt}
      />
    </div>
  );
}
