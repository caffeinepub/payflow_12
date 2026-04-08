import { c as createLucideIcon, j as jsxRuntimeExports, n as LoadingState, C as Card, e as CardContent, G as Gift, T as TrendingUp, B as Button, Z as Zap } from "./index-D2k6_Fq_.js";
import { f as formatRupees, B as Badge } from "./types-CtUzKDXX.js";
import { u as ue } from "./index-BbW-G-lR.js";
import { E as EmptyState } from "./EmptyState-9vbKAhI0.js";
import { u as useTasks, a as useUserTaskProgress, b as useClaimTaskReward, C as Circle } from "./useTasks-DE2ltzkQ.js";
import { a as useCommissionStats } from "./useTransactions-CL70kFp4.js";
import { m as motion } from "./proxy-CHsJV0Dt.js";
import { A as AnimatePresence } from "./index-B-9NS_ol.js";
import { M as Mail } from "./mail-DLhJYnQZ.js";
import { W as Wallet } from "./wallet-CThjrN0-.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const CircleCheckBig = createLucideIcon("circle-check-big", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M5.8 11.3 2 22l10.7-3.79", key: "gwxi1d" }],
  ["path", { d: "M4 3h.01", key: "1vcuye" }],
  ["path", { d: "M22 8h.01", key: "1mrtc2" }],
  ["path", { d: "M15 2h.01", key: "1cjtqr" }],
  ["path", { d: "M22 20h.01", key: "1mrys2" }],
  [
    "path",
    {
      d: "m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10",
      key: "hbicv8"
    }
  ],
  [
    "path",
    { d: "m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17", key: "1i94pl" }
  ],
  ["path", { d: "m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7", key: "1cofks" }],
  [
    "path",
    {
      d: "M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z",
      key: "4kbmks"
    }
  ]
];
const PartyPopper = createLucideIcon("party-popper", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
];
const Star = createLucideIcon("star", __iconNode);
const MILESTONE_TARGET_PAISE = 200000n;
const MILESTONE_BONUS_PAISE = 20000n;
function rewardLabel(reward) {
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
function rewardIcon(reward) {
  if (reward.__kind__ === "BonusPoints") return Star;
  if (reward.__kind__ === "CommissionBoost") return Zap;
  return Wallet;
}
function TaskCard({
  task,
  progress,
  index,
  onClaim,
  isClaiming
}) {
  const isDone = (progress == null ? void 0 : progress.completedAt) != null;
  const isClaimed = (progress == null ? void 0 : progress.rewardClaimed) ?? false;
  const RewardIcon = rewardIcon(task.reward);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: {
        duration: 0.35,
        delay: index * 0.07,
        ease: [0.4, 0, 0.2, 1]
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Card,
        {
          className: [
            "shadow-subtle overflow-hidden transition-smooth flex flex-col gap-0 py-0",
            isDone ? "border-[oklch(0.68_0.16_80/0.4)] bg-[oklch(0.68_0.16_80/0.05)]" : "bg-card"
          ].join(" "),
          "data-ocid": "task-card",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-5 pb-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: [
                    "w-11 h-11 rounded-full flex items-center justify-center shrink-0 transition-smooth",
                    isDone ? "bg-[oklch(0.68_0.16_80/0.18)]" : "bg-muted"
                  ].join(" "),
                  children: isDone ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-5 h-5 text-accent-foreground" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Circle, { className: "w-5 h-5 text-muted-foreground" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 flex-wrap", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "h3",
                    {
                      className: [
                        "font-display font-semibold text-sm",
                        isDone ? "text-foreground" : "text-foreground"
                      ].join(" "),
                      children: task.title
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: isDone ? "default" : "secondary",
                      className: isDone ? "bg-[oklch(0.68_0.16_80/0.18)] text-accent-foreground border-[oklch(0.68_0.16_80/0.3)] hover:bg-[oklch(0.68_0.16_80/0.25)]" : "",
                      children: isDone ? "✓ Done" : "Pending"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: task.description }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 pt-0.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    RewardIcon,
                    {
                      className: [
                        "w-3.5 h-3.5 shrink-0",
                        isDone ? "text-accent-foreground" : "text-muted-foreground"
                      ].join(" ")
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: [
                        "text-xs font-semibold",
                        isDone ? "text-accent-foreground" : "text-muted-foreground"
                      ].join(" "),
                      children: rewardLabel(task.reward)
                    }
                  )
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatePresence, { children: [
              isDone && !isClaimed && /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { opacity: 0, height: 0 },
                  animate: { opacity: 1, height: "auto" },
                  exit: { opacity: 0, height: 0 },
                  transition: { duration: 0.25 },
                  className: "mt-4 pt-4 border-t border-border/50",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      size: "sm",
                      className: "w-full gap-2 bg-[oklch(0.68_0.16_80/0.15)] text-accent-foreground hover:bg-[oklch(0.68_0.16_80/0.28)] border border-[oklch(0.68_0.16_80/0.3)]",
                      variant: "ghost",
                      onClick: () => onClaim(task.id),
                      disabled: isClaiming,
                      "data-ocid": "claim-reward-btn",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Gift, { className: "w-3.5 h-3.5" }),
                        isClaiming ? "Claiming…" : "Claim Reward"
                      ]
                    }
                  )
                }
              ),
              isDone && isClaimed && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0 },
                  animate: { opacity: 1 },
                  className: "mt-4 pt-4 border-t border-border/50 flex items-center justify-center gap-1.5",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-3.5 h-3.5 text-accent-foreground" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-accent-foreground", children: "Reward claimed" })
                  ]
                }
              )
            ] })
          ] })
        }
      )
    }
  );
}
function MilestoneBonus({ totalTransactionPaise }) {
  const reached = totalTransactionPaise >= MILESTONE_TARGET_PAISE;
  const progressPaise = reached ? MILESTONE_TARGET_PAISE : totalTransactionPaise;
  const pct = Math.min(
    100,
    Math.round(Number(progressPaise) / Number(MILESTONE_TARGET_PAISE) * 100)
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Card,
    {
      className: "shadow-elevated overflow-hidden flex flex-col gap-0 py-0",
      "data-ocid": "milestone-bonus-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 bg-gradient-to-r from-[oklch(0.68_0.16_80)] via-[oklch(0.78_0.18_75)] to-[oklch(0.68_0.16_80)]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-5 pb-5 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-4 h-4 text-accent-foreground" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-sm text-foreground", children: "Transaction Milestone" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Complete ₹2,000 in total transactions to earn a ₹200 bonus" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0 text-right", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-xl text-accent-foreground", children: formatRupees(MILESTONE_BONUS_PAISE) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: "bonus" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center text-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-medium", children: "Progress" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-accent-foreground", children: [
                formatRupees(progressPaise),
                " /",
                " ",
                formatRupees(MILESTONE_TARGET_PAISE)
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                className: "h-full rounded-full bg-gradient-to-r from-[oklch(0.68_0.16_80)] to-[oklch(0.78_0.18_75)]",
                initial: { width: 0 },
                animate: { width: `${pct}%` },
                transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] }
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              pct,
              "% of milestone reached"
            ] })
          ] }),
          reached && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 bg-[oklch(0.68_0.16_80/0.12)] border border-[oklch(0.68_0.16_80/0.3)] rounded-lg px-4 py-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(PartyPopper, { className: "w-4 h-4 text-accent-foreground shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-accent-foreground", children: "Milestone reached! Your ₹200 bonus has been credited." })
          ] })
        ] })
      ]
    }
  );
}
function CongratsBanner() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.96 },
      animate: { opacity: 1, scale: 1 },
      transition: { duration: 0.45, ease: [0.4, 0, 0.2, 1] },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Card,
        {
          className: "shadow-elevated overflow-hidden flex flex-col gap-0 py-0 border-[oklch(0.68_0.16_80/0.5)]",
          "data-ocid": "congrats-banner",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 bg-gradient-to-r from-[oklch(0.42_0.14_240)] via-[oklch(0.68_0.16_80)] to-[oklch(0.42_0.14_240)]" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-6 pb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-[oklch(0.68_0.16_80/0.18)] flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PartyPopper, { className: "w-7 h-7 text-accent-foreground" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg text-foreground", children: "🎉 Congratulations! All tasks complete!" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: "You've mastered the PayFlow onboarding. All your rewards have been unlocked — keep transacting to earn more!" })
              ] })
            ] }) })
          ]
        }
      )
    }
  );
}
function SupportCard() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Card,
    {
      className: "shadow-subtle bg-muted/40 flex flex-col gap-0 py-0",
      "data-ocid": "support-card",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-5 pb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-4 h-4 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground", children: "Need help with a transaction?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 mb-3 leading-relaxed", children: "If you made a wrong transaction or have questions about your rewards, contact our support team." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: "mailto:charangoud271@gmail.com",
              className: "inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline transition-smooth",
              "data-ocid": "contact-support-link",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-3 h-3" }),
                "charangoud271@gmail.com"
              ]
            }
          )
        ] })
      ] }) })
    }
  );
}
function RewardsPage() {
  var _a;
  const { data: tasks, isLoading: tasksLoading } = useTasks();
  const { data: taskProgress, isLoading: progressLoading } = useUserTaskProgress();
  const { data: commissionStats, isLoading: statsLoading } = useCommissionStats();
  const claimReward = useClaimTaskReward();
  const isLoading = tasksLoading || progressLoading || statsLoading;
  const taskList = tasks ?? [];
  const progressList = taskProgress ?? [];
  const completed = taskList.filter(
    (t) => {
      var _a2;
      return ((_a2 = progressList.find((p) => p.taskId === t.id)) == null ? void 0 : _a2.completedAt) != null;
    }
  ).length;
  const total = taskList.length;
  const progressPct = total > 0 ? Math.round(completed / total * 100) : 0;
  const allDone = total > 0 && completed === total;
  const unclaimedCount = progressList.filter(
    (p) => p.completedAt != null && !p.rewardClaimed
  ).length;
  const totalTransactionPaise = ((_a = commissionStats == null ? void 0 : commissionStats.transactions) == null ? void 0 : _a.reduce((sum, t) => sum + t.amount, 0n)) ?? 0n;
  async function handleClaim(taskId) {
    try {
      await claimReward.mutateAsync(taskId);
      ue.success("Reward claimed!", {
        description: "Your reward has been added to your account."
      });
    } catch {
      ue.error("Couldn't claim reward", {
        description: "Please try again in a moment."
      });
    }
  }
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingState, { message: "Loading your rewards…" });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 max-w-2xl mx-auto space-y-6", "data-ocid": "rewards-page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -8 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.3 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Newbie Rewards" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Complete tasks to unlock bonuses and commission boosts" })
        ]
      }
    ),
    allDone && /* @__PURE__ */ jsxRuntimeExports.jsx(CongratsBanner, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.35, delay: 0.05 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Card,
          {
            className: "shadow-elevated flex flex-col gap-0 py-0",
            "data-ocid": "progress-card",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-5 pb-5 space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Gift, { className: "w-4 h-4 text-primary" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-sm text-foreground", children: "Overall Progress" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-lg text-primary", children: [
                  completed,
                  "/",
                  total
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2.5 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    className: "h-full rounded-full bg-primary",
                    initial: { width: 0 },
                    animate: { width: `${progressPct}%` },
                    transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] }
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  completed,
                  " of ",
                  total,
                  " tasks completed"
                ] })
              ] }),
              unclaimedCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, height: 0 },
                  animate: { opacity: 1, height: "auto" },
                  className: "flex items-center gap-2 bg-[oklch(0.68_0.16_80/0.1)] border border-[oklch(0.68_0.16_80/0.25)] rounded-lg px-3 py-2.5",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Gift, { className: "w-4 h-4 text-accent-foreground shrink-0" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-accent-foreground font-medium", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: unclaimedCount }),
                      " unclaimed reward",
                      unclaimedCount !== 1 ? "s" : "",
                      " waiting for you!"
                    ] })
                  ]
                }
              )
            ] })
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.35, delay: 0.1 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(MilestoneBonus, { totalTransactionPaise })
      }
    ),
    taskList.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        icon: Gift,
        title: "No tasks available",
        description: "Check back soon — new onboarding tasks will be added."
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-sm text-foreground px-0.5", children: "Onboarding Tasks" }),
      taskList.map((task, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        TaskCard,
        {
          task,
          progress: progressList.find((p) => p.taskId === task.id),
          index: i,
          onClaim: handleClaim,
          isClaiming: claimReward.isPending
        },
        task.id.toString()
      ))
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SupportCard, {})
  ] });
}
export {
  RewardsPage
};
