import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  CheckCircle,
  Circle,
  Gift,
  Mail,
  PartyPopper,
  Star,
  TrendingUp,
  Wallet,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { toast } from "sonner";
import { EmptyState } from "../components/ui/EmptyState";
import { LoadingState } from "../components/ui/LoadingSpinner";
import {
  useClaimTaskReward,
  useTasks,
  useUserTaskProgress,
} from "../hooks/useTasks";
import { useCommissionStats } from "../hooks/useTransactions";
import type { NewbieTask, TaskReward, UserTaskProgress } from "../types";
import { formatRupees } from "../types";

// ── Constants ─────────────────────────────────────────────────────────────────
const MILESTONE_TARGET_PAISE = 200_000n; // ₹2000 in paise
const MILESTONE_BONUS_PAISE = 20_000n; // ₹200 bonus

// ── Helpers ───────────────────────────────────────────────────────────────────
function rewardLabel(reward: TaskReward): string {
  if (reward.__kind__ === "BonusPoints")
    return `+${Number(reward.amount)} bonus points`;
  if (reward.__kind__ === "CommissionBoost")
    return `+${Number(reward.percentage)}% commission boost`;
  if (reward.__kind__ === "BalanceCredit") {
    const amt = Number(reward.amount) / 100;
    return `+₹${amt.toFixed(2)} balance credit`;
  }
  return "Reward";
}

function rewardIcon(reward: TaskReward) {
  if (reward.__kind__ === "BonusPoints") return Star;
  if (reward.__kind__ === "CommissionBoost") return Zap;
  return Wallet;
}

// ── Task Card ─────────────────────────────────────────────────────────────────
interface TaskCardProps {
  task: NewbieTask;
  progress?: UserTaskProgress;
  index: number;
  onClaim: (taskId: bigint) => void;
  isClaiming: boolean;
}

function TaskCard({
  task,
  progress,
  index,
  onClaim,
  isClaiming,
}: TaskCardProps) {
  const isDone = progress?.completedAt != null;
  const isClaimed = progress?.rewardClaimed ?? false;
  const RewardIcon = rewardIcon(task.reward);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.35,
        delay: index * 0.07,
        ease: [0.4, 0, 0.2, 1],
      }}
    >
      <Card
        className={[
          "shadow-subtle overflow-hidden transition-smooth flex flex-col gap-0 py-0",
          isDone
            ? "border-[oklch(0.68_0.16_80/0.4)] bg-[oklch(0.68_0.16_80/0.05)]"
            : "bg-card",
        ].join(" ")}
        data-ocid="task-card"
      >
        <CardContent className="pt-5 pb-5">
          <div className="flex items-start gap-4">
            {/* Status Icon */}
            <div
              className={[
                "w-11 h-11 rounded-full flex items-center justify-center shrink-0 transition-smooth",
                isDone ? "bg-[oklch(0.68_0.16_80/0.18)]" : "bg-muted",
              ].join(" ")}
            >
              {isDone ? (
                <CheckCircle className="w-5 h-5 text-accent-foreground" />
              ) : (
                <Circle className="w-5 h-5 text-muted-foreground" />
              )}
            </div>

            <div className="flex-1 min-w-0 space-y-1.5">
              {/* Title + Badge */}
              <div className="flex items-start justify-between gap-2 flex-wrap">
                <h3
                  className={[
                    "font-display font-semibold text-sm",
                    isDone ? "text-foreground" : "text-foreground",
                  ].join(" ")}
                >
                  {task.title}
                </h3>
                <Badge
                  variant={isDone ? "default" : "secondary"}
                  className={
                    isDone
                      ? "bg-[oklch(0.68_0.16_80/0.18)] text-accent-foreground border-[oklch(0.68_0.16_80/0.3)] hover:bg-[oklch(0.68_0.16_80/0.25)]"
                      : ""
                  }
                >
                  {isDone ? "✓ Done" : "Pending"}
                </Badge>
              </div>

              {/* Description */}
              <p className="text-xs text-muted-foreground leading-relaxed">
                {task.description}
              </p>

              {/* Reward pill */}
              <div className="flex items-center gap-1.5 pt-0.5">
                <RewardIcon
                  className={[
                    "w-3.5 h-3.5 shrink-0",
                    isDone ? "text-accent-foreground" : "text-muted-foreground",
                  ].join(" ")}
                />
                <span
                  className={[
                    "text-xs font-semibold",
                    isDone ? "text-accent-foreground" : "text-muted-foreground",
                  ].join(" ")}
                >
                  {rewardLabel(task.reward)}
                </span>
              </div>
            </div>
          </div>

          {/* Claim / Claimed footer */}
          <AnimatePresence>
            {isDone && !isClaimed && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="mt-4 pt-4 border-t border-border/50"
              >
                <Button
                  size="sm"
                  className="w-full gap-2 bg-[oklch(0.68_0.16_80/0.15)] text-accent-foreground hover:bg-[oklch(0.68_0.16_80/0.28)] border border-[oklch(0.68_0.16_80/0.3)]"
                  variant="ghost"
                  onClick={() => onClaim(task.id)}
                  disabled={isClaiming}
                  data-ocid="claim-reward-btn"
                >
                  <Gift className="w-3.5 h-3.5" />
                  {isClaiming ? "Claiming…" : "Claim Reward"}
                </Button>
              </motion.div>
            )}
            {isDone && isClaimed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-4 pt-4 border-t border-border/50 flex items-center justify-center gap-1.5"
              >
                <CheckCircle className="w-3.5 h-3.5 text-accent-foreground" />
                <p className="text-xs font-medium text-accent-foreground">
                  Reward claimed
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// ── Milestone Bonus Card ──────────────────────────────────────────────────────
interface MilestoneBonusProps {
  totalTransactionPaise: bigint;
}

function MilestoneBonus({ totalTransactionPaise }: MilestoneBonusProps) {
  const reached = totalTransactionPaise >= MILESTONE_TARGET_PAISE;
  const progressPaise = reached
    ? MILESTONE_TARGET_PAISE
    : totalTransactionPaise;
  const pct = Math.min(
    100,
    Math.round((Number(progressPaise) / Number(MILESTONE_TARGET_PAISE)) * 100),
  );

  return (
    <Card
      className="shadow-elevated overflow-hidden flex flex-col gap-0 py-0"
      data-ocid="milestone-bonus-card"
    >
      {/* Gold gradient header strip */}
      <div className="h-1.5 bg-gradient-to-r from-[oklch(0.68_0.16_80)] via-[oklch(0.78_0.18_75)] to-[oklch(0.68_0.16_80)]" />
      <CardContent className="pt-5 pb-5 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-accent-foreground" />
              <h2 className="font-display font-semibold text-sm text-foreground">
                Transaction Milestone
              </h2>
            </div>
            <p className="text-xs text-muted-foreground">
              Complete ₹2,000 in total transactions to earn a ₹200 bonus
            </p>
          </div>
          <div className="shrink-0 text-right">
            <span className="font-display font-bold text-xl text-accent-foreground">
              {formatRupees(MILESTONE_BONUS_PAISE)}
            </span>
            <p className="text-[10px] text-muted-foreground">bonus</p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="text-muted-foreground font-medium">Progress</span>
            <span className="font-semibold text-accent-foreground">
              {formatRupees(progressPaise)} /{" "}
              {formatRupees(MILESTONE_TARGET_PAISE)}
            </span>
          </div>
          <div className="h-3 bg-muted rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[oklch(0.68_0.16_80)] to-[oklch(0.78_0.18_75)]"
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            />
          </div>
          <p className="text-xs text-muted-foreground">
            {pct}% of milestone reached
          </p>
        </div>

        {reached && (
          <div className="flex items-center gap-2 bg-[oklch(0.68_0.16_80/0.12)] border border-[oklch(0.68_0.16_80/0.3)] rounded-lg px-4 py-3">
            <PartyPopper className="w-4 h-4 text-accent-foreground shrink-0" />
            <p className="text-sm font-semibold text-accent-foreground">
              Milestone reached! Your ₹200 bonus has been credited.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// ── Congrats Banner ───────────────────────────────────────────────────────────
function CongratsBanner() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
    >
      <Card
        className="shadow-elevated overflow-hidden flex flex-col gap-0 py-0 border-[oklch(0.68_0.16_80/0.5)]"
        data-ocid="congrats-banner"
      >
        <div className="h-1.5 bg-gradient-to-r from-[oklch(0.42_0.14_240)] via-[oklch(0.68_0.16_80)] to-[oklch(0.42_0.14_240)]" />
        <CardContent className="pt-6 pb-6">
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <div className="w-14 h-14 rounded-full bg-[oklch(0.68_0.16_80/0.18)] flex items-center justify-center shrink-0">
              <PartyPopper className="w-7 h-7 text-accent-foreground" />
            </div>
            <div className="space-y-1">
              <h2 className="font-display font-bold text-lg text-foreground">
                🎉 Congratulations! All tasks complete!
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                You've mastered the PayFlow onboarding. All your rewards have
                been unlocked — keep transacting to earn more!
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// ── Contact Support Card ──────────────────────────────────────────────────────
function SupportCard() {
  return (
    <Card
      className="shadow-subtle bg-muted/40 flex flex-col gap-0 py-0"
      data-ocid="support-card"
    >
      <CardContent className="pt-5 pb-5">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
            <Mail className="w-4 h-4 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-display font-semibold text-sm text-foreground">
              Need help with a transaction?
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5 mb-3 leading-relaxed">
              If you made a wrong transaction or have questions about your
              rewards, contact our support team.
            </p>
            <a
              href="mailto:charangoud271@gmail.com"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline transition-smooth"
              data-ocid="contact-support-link"
            >
              <Mail className="w-3 h-3" />
              charangoud271@gmail.com
            </a>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export function RewardsPage() {
  const { data: tasks, isLoading: tasksLoading } = useTasks();
  const { data: taskProgress, isLoading: progressLoading } =
    useUserTaskProgress();
  const { data: commissionStats, isLoading: statsLoading } =
    useCommissionStats();
  const claimReward = useClaimTaskReward();

  const isLoading = tasksLoading || progressLoading || statsLoading;

  const taskList = tasks ?? [];
  const progressList = taskProgress ?? [];

  const completed = taskList.filter(
    (t) => progressList.find((p) => p.taskId === t.id)?.completedAt != null,
  ).length;
  const total = taskList.length;
  const progressPct = total > 0 ? Math.round((completed / total) * 100) : 0;
  const allDone = total > 0 && completed === total;

  const unclaimedCount = progressList.filter(
    (p) => p.completedAt != null && !p.rewardClaimed,
  ).length;

  // Total transaction volume in paise
  const totalTransactionPaise: bigint =
    commissionStats?.transactions?.reduce((sum, t) => sum + t.amount, 0n) ?? 0n;

  async function handleClaim(taskId: bigint) {
    try {
      await claimReward.mutateAsync(taskId);
      toast.success("Reward claimed!", {
        description: "Your reward has been added to your account.",
      });
    } catch {
      toast.error("Couldn't claim reward", {
        description: "Please try again in a moment.",
      });
    }
  }

  if (isLoading) return <LoadingState message="Loading your rewards…" />;

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6" data-ocid="rewards-page">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="font-display font-bold text-2xl text-foreground">
          Newbie Rewards
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Complete tasks to unlock bonuses and commission boosts
        </p>
      </motion.div>

      {/* Congrats banner (all done) */}
      {allDone && <CongratsBanner />}

      {/* Overall Progress */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.05 }}
      >
        <Card
          className="shadow-elevated flex flex-col gap-0 py-0"
          data-ocid="progress-card"
        >
          <CardContent className="pt-5 pb-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Gift className="w-4 h-4 text-primary" />
                <h2 className="font-display font-semibold text-sm text-foreground">
                  Overall Progress
                </h2>
              </div>
              <span className="font-display font-bold text-lg text-primary">
                {completed}/{total}
              </span>
            </div>

            <div className="space-y-1.5">
              <div className="h-2.5 bg-muted rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-primary"
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
                />
              </div>
              <p className="text-xs text-muted-foreground">
                {completed} of {total} tasks completed
              </p>
            </div>

            {unclaimedCount > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="flex items-center gap-2 bg-[oklch(0.68_0.16_80/0.1)] border border-[oklch(0.68_0.16_80/0.25)] rounded-lg px-3 py-2.5"
              >
                <Gift className="w-4 h-4 text-accent-foreground shrink-0" />
                <p className="text-sm text-accent-foreground font-medium">
                  <strong>{unclaimedCount}</strong> unclaimed reward
                  {unclaimedCount !== 1 ? "s" : ""} waiting for you!
                </p>
              </motion.div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Milestone Bonus */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.1 }}
      >
        <MilestoneBonus totalTransactionPaise={totalTransactionPaise} />
      </motion.div>

      {/* Task List */}
      {taskList.length === 0 ? (
        <EmptyState
          icon={Gift}
          title="No tasks available"
          description="Check back soon — new onboarding tasks will be added."
        />
      ) : (
        <div className="space-y-3">
          <h2 className="font-display font-semibold text-sm text-foreground px-0.5">
            Onboarding Tasks
          </h2>
          {taskList.map((task, i) => (
            <TaskCard
              key={task.id.toString()}
              task={task}
              progress={progressList.find((p) => p.taskId === task.id)}
              index={i}
              onClaim={handleClaim}
              isClaiming={claimReward.isPending}
            />
          ))}
        </div>
      )}

      {/* Support */}
      <SupportCard />
    </div>
  );
}
