import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  Circle,
  SendHorizontal,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { StatusBadge } from "../components/ui/StatusBadge";
import { useProfile } from "../hooks/useProfile";
import { useTasks, useUserTaskProgress } from "../hooks/useTasks";
import {
  useCommissionStats,
  useTransactionHistory,
} from "../hooks/useTransactions";
import type { TransactionStatus } from "../types";
import { formatDate, formatRupees } from "../types";

// ─── Skeleton helpers ──────────────────────────────────────────────────────────
function StatCardSkeleton() {
  return (
    <Card>
      <CardContent className="p-6">
        <Skeleton className="h-4 w-28 mb-3" />
        <Skeleton className="h-8 w-40 mb-1" />
        <Skeleton className="h-3 w-20" />
      </CardContent>
    </Card>
  );
}

function TransactionRowSkeleton() {
  return (
    <div className="flex items-center gap-4 py-3">
      <Skeleton className="w-9 h-9 rounded-full shrink-0" />
      <div className="flex-1 min-w-0 space-y-1.5">
        <Skeleton className="h-4 w-36" />
        <Skeleton className="h-3 w-24" />
      </div>
      <div className="text-right space-y-1.5">
        <Skeleton className="h-4 w-20 ml-auto" />
        <Skeleton className="h-5 w-16 ml-auto" />
      </div>
    </div>
  );
}

// ─── Balance Card ──────────────────────────────────────────────────────────────
function BalanceCard({ balance }: { balance: bigint }) {
  return (
    <Card className="relative overflow-hidden border-0 shadow-elevated bg-primary text-primary-foreground">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 85% 15%, oklch(1 0 0 / 0.12) 0%, transparent 55%)",
        }}
      />
      <CardContent className="p-6 relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2 opacity-75">
            <Wallet className="w-4 h-4" />
            <span className="text-sm font-body">Account Balance</span>
          </div>
          <span className="text-xs px-2 py-0.5 rounded-full bg-primary-foreground/10 border border-primary-foreground/20 font-body">
            Active
          </span>
        </div>
        <p
          className="text-3xl font-display font-bold tracking-tight mb-1"
          data-ocid="balance-amount"
        >
          {formatRupees(balance)}
        </p>
        <p className="text-xs opacity-60 font-body">Available for transfers</p>
      </CardContent>
    </Card>
  );
}

// ─── Commission Card ──────────────────────────────────────────────────────────
function CommissionCard({
  totalCommission,
  transactionCount,
}: {
  totalCommission: bigint;
  transactionCount: bigint;
}) {
  return (
    <Card className="border border-accent/30 bg-accent/5 shadow-subtle">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-accent-foreground" />
            <span className="text-sm font-body text-muted-foreground">
              Commission Earned
            </span>
          </div>
          <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-accent/15 border border-accent/30 text-accent-foreground">
            Money Orders
          </span>
        </div>
        <p
          className="text-2xl font-display font-bold text-accent-foreground tracking-tight mb-1"
          data-ocid="commission-amount"
        >
          {formatRupees(totalCommission)}
        </p>
        <p className="text-xs text-muted-foreground font-body">
          Across {transactionCount.toString()} transaction
          {transactionCount !== 1n ? "s" : ""}
        </p>
      </CardContent>
    </Card>
  );
}

// ─── Stat Card ─────────────────────────────────────────────────────────────────
function StatCard({
  label,
  value,
  sub,
  icon: Icon,
}: {
  label: string;
  value: string;
  sub?: string;
  icon: React.ElementType;
}) {
  return (
    <Card className="shadow-subtle">
      <CardContent className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <Icon className="w-4 h-4 text-muted-foreground" />
          <span className="text-xs text-muted-foreground font-body">
            {label}
          </span>
        </div>
        <p className="text-xl font-display font-semibold text-foreground">
          {value}
        </p>
        {sub && (
          <p className="text-xs text-muted-foreground font-body mt-0.5">
            {sub}
          </p>
        )}
      </CardContent>
    </Card>
  );
}

// ─── Newbie Banner ─────────────────────────────────────────────────────────────
function NewbieBanner({
  completedCount,
  totalCount,
}: {
  completedCount: number;
  totalCount: number;
}) {
  const pct =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  if (completedCount === totalCount && totalCount > 0) return null;

  return (
    <Card className="border-primary/20 bg-primary/5" data-ocid="newbie-banner">
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
            <Award className="w-4 h-4 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2 mb-1">
              <p className="text-sm font-display font-semibold text-foreground">
                Complete onboarding tasks
              </p>
              <span className="text-xs font-mono text-muted-foreground shrink-0">
                {completedCount}/{totalCount}
              </span>
            </div>
            <p className="text-xs text-muted-foreground font-body mb-2">
              Earn ₹200 bonus when you complete ₹2,000 in transactions.
            </p>
            <Progress value={pct} className="h-1.5 mb-2" />
            <Link
              to="/rewards"
              className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
              data-ocid="newbie-banner-cta"
            >
              View all tasks
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ─── Transaction Item ──────────────────────────────────────────────────────────
function TransactionItem({
  recipientName,
  amount,
  commission,
  date,
  status,
}: {
  recipientName: string;
  amount: bigint;
  commission: bigint;
  date: bigint;
  status: TransactionStatus;
}) {
  const navigate = useNavigate();
  const initial = recipientName.charAt(0).toUpperCase();
  return (
    <button
      type="button"
      onClick={() => navigate({ to: "/history" })}
      className="flex items-center gap-3 py-3 hover:bg-muted/30 -mx-1 px-1 rounded-md transition-smooth cursor-pointer w-full text-left"
      data-ocid="tx-row"
    >
      <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
        <span className="text-xs font-display font-semibold text-primary">
          {initial}
        </span>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">
          {recipientName}
        </p>
        <p className="text-xs text-muted-foreground font-body">
          {formatDate(date)}
        </p>
      </div>
      <div className="text-right shrink-0">
        <p className="text-sm font-display font-semibold text-foreground">
          {formatRupees(amount)}
        </p>
        <div className="flex items-center justify-end gap-1.5 mt-0.5">
          <span className="text-xs text-accent-foreground font-body">
            +{formatRupees(commission)}
          </span>
          <StatusBadge status={status} />
        </div>
      </div>
    </button>
  );
}

// ─── Dashboard Page ─────────────────────────────────────────────────────────────
export function DashboardPage() {
  const { data: profile, isLoading: profileLoading } = useProfile();
  const { data: transactions, isLoading: txLoading } = useTransactionHistory();
  const { data: commissionStats, isLoading: statsLoading } =
    useCommissionStats();
  const { data: tasks } = useTasks();
  const { data: taskProgress } = useUserTaskProgress();

  const greeting = profile?.displayName
    ? `Welcome back, ${profile.displayName.split(" ")[0]} 👋`
    : "Welcome back 👋";

  const recentTxns = (transactions ?? []).slice(0, 3);

  const completedTaskIds = new Set(
    (taskProgress ?? [])
      .filter((p) => p.completedAt !== undefined)
      .map((p) => p.taskId.toString()),
  );
  const totalTasks = (tasks ?? []).length;
  const completedTasks = (tasks ?? []).filter((t) =>
    completedTaskIds.has(t.id.toString()),
  ).length;

  const now = new Date();
  const monthStartMs =
    new Date(now.getFullYear(), now.getMonth(), 1).getTime() * 1_000_000;
  const monthlyCommission = (transactions ?? [])
    .filter((t) => Number(t.timestamp) >= monthStartMs)
    .reduce((sum, t) => sum + t.commissionAmount, 0n);

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      {/* Header row */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1
            className="text-2xl font-display font-bold text-foreground"
            data-ocid="dashboard-greeting"
          >
            {profileLoading ? (
              <Skeleton className="h-8 w-64 inline-block" />
            ) : (
              greeting
            )}
          </h1>
          <p className="text-sm text-muted-foreground font-body mt-0.5">
            Here's your financial overview
          </p>
        </div>
        <div className="flex gap-2 shrink-0">
          <Link to="/send">
            <Button
              variant="default"
              size="sm"
              className="gap-2"
              data-ocid="quick-send-btn"
            >
              <SendHorizontal className="w-4 h-4" />
              Send Money
            </Button>
          </Link>
          <Link to="/history">
            <Button
              variant="outline"
              size="sm"
              className="gap-2"
              data-ocid="quick-history-btn"
            >
              <ArrowUpRight className="w-4 h-4" />
              View History
            </Button>
          </Link>
        </div>
      </div>

      {/* Newbie banner */}
      {totalTasks > 0 && (
        <NewbieBanner completedCount={completedTasks} totalCount={totalTasks} />
      )}

      {/* Primary balance + commission cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {profileLoading ? (
          <>
            <StatCardSkeleton />
            <StatCardSkeleton />
          </>
        ) : (
          <>
            <BalanceCard balance={profile?.balance ?? 0n} />
            <CommissionCard
              totalCommission={
                commissionStats?.totalCommission ??
                profile?.totalCommissionEarned ??
                0n
              }
              transactionCount={commissionStats?.transactionCount ?? 0n}
            />
          </>
        )}
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {statsLoading ? (
          <>
            <StatCardSkeleton />
            <StatCardSkeleton />
            <StatCardSkeleton />
          </>
        ) : (
          <>
            <StatCard
              label="Total Payments Sent"
              value={
                commissionStats?.transactionCount.toString() ??
                transactions?.length.toString() ??
                "0"
              }
              sub="All time"
              icon={SendHorizontal}
            />
            <StatCard
              label="Commission This Month"
              value={formatRupees(monthlyCommission)}
              sub={now.toLocaleString("en-IN", {
                month: "long",
                year: "numeric",
              })}
              icon={TrendingUp}
            />
            <StatCard
              label="Newbie Tasks"
              value={totalTasks > 0 ? `${completedTasks}/${totalTasks}` : "—"}
              sub={
                completedTasks === totalTasks && totalTasks > 0
                  ? "All complete!"
                  : "In progress"
              }
              icon={Award}
            />
          </>
        )}
      </div>

      {/* Main 2-col layout: transactions + tasks */}
      <div className="grid lg:grid-cols-3 gap-4">
        {/* Recent Transactions (left, wider) */}
        <Card
          className="lg:col-span-2 shadow-subtle"
          data-ocid="recent-transactions"
        >
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-display">
                Recent Transactions
              </CardTitle>
              <Link to="/history">
                <Button
                  variant="ghost"
                  size="sm"
                  className="gap-1 text-xs text-muted-foreground h-7"
                  data-ocid="view-all-transactions"
                >
                  View all
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            {txLoading ? (
              <div className="divide-y divide-border">
                {[1, 2, 3].map((i) => (
                  <TransactionRowSkeleton key={i} />
                ))}
              </div>
            ) : recentTxns.length === 0 ? (
              <div
                className="flex flex-col items-center justify-center py-10 gap-3"
                data-ocid="no-transactions"
              >
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                  <AlertCircle className="w-5 h-5 text-muted-foreground" />
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium text-foreground">
                    No transactions yet
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Send your first payment to start earning commissions
                  </p>
                </div>
                <Link to="/send">
                  <Button
                    size="sm"
                    variant="outline"
                    data-ocid="empty-send-cta"
                  >
                    Send Money
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-border">
                {recentTxns.map((tx) => (
                  <TransactionItem
                    key={tx.id.toString()}
                    recipientName={tx.recipientBankDetails.accountHolderName}
                    amount={tx.amount}
                    commission={tx.commissionAmount}
                    date={tx.timestamp}
                    status={tx.status}
                  />
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Newbie Tasks (right column) */}
        {tasks && tasks.length > 0 && (
          <Card className="shadow-subtle" data-ocid="task-checklist-preview">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base font-display">
                  Onboarding Tasks
                </CardTitle>
                <Link to="/rewards">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="gap-1 text-xs text-muted-foreground h-7"
                    data-ocid="view-rewards-link"
                  >
                    Rewards
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent className="pt-0 space-y-3">
              <div>
                <div className="flex justify-between text-xs text-muted-foreground mb-1.5 font-body">
                  <span>Progress</span>
                  <span>
                    {completedTasks}/{totalTasks}
                  </span>
                </div>
                <Progress
                  value={
                    totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0
                  }
                  className="h-1.5"
                />
              </div>
              <div className="space-y-0">
                {tasks.slice(0, 5).map((task, idx) => {
                  const isDone = completedTaskIds.has(task.id.toString());
                  return (
                    <div key={task.id.toString()}>
                      {idx > 0 && <Separator className="my-2" />}
                      <div className="flex items-center gap-2.5 py-0.5">
                        {isDone ? (
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                        ) : (
                          <Circle className="w-4 h-4 text-muted-foreground shrink-0" />
                        )}
                        <span
                          className={`text-sm font-body leading-snug ${isDone ? "line-through text-muted-foreground" : "text-foreground"}`}
                        >
                          {task.title}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="pt-1 text-xs text-muted-foreground font-body text-center border-t border-border">
                Complete ₹2,000 in transactions → earn{" "}
                <span className="text-accent-foreground font-semibold">
                  ₹200 bonus
                </span>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
