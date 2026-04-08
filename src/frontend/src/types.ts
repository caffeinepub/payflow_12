import type { Principal } from "@icp-sdk/core/principal";
import { PaymentType } from "./backend";

// ── Bank Details ──────────────────────────────────────────────────────────────
export interface BankDetails {
  accountNumber: string;
  routingNumber: string;
  bankName: string;
  accountHolderName: string;
}

// ── Transaction Status ─────────────────────────────────────────────────────────
export type TransactionStatus =
  | { __kind__: "Pending" }
  | { __kind__: "Completed" }
  | { __kind__: "Failed" }
  | { __kind__: "Processing" };

// ── Transaction ────────────────────────────────────────────────────────────────
export interface Transaction {
  id: bigint;
  sender: Principal;
  recipientBankDetails: BankDetails;
  amount: bigint;
  status: TransactionStatus;
  commissionAmount: bigint;
  timestamp: bigint;
  note?: string;
  paymentType: PaymentType;
}

// ── User Profile ───────────────────────────────────────────────────────────────
export interface UserProfilePublic {
  id: Principal;
  displayName: string;
  balance: bigint;
  totalCommissionEarned: bigint;
}

// ── Newbie Task Reward ─────────────────────────────────────────────────────────
export type TaskReward =
  | { __kind__: "BonusPoints"; amount: bigint }
  | { __kind__: "CommissionBoost"; percentage: bigint }
  | { __kind__: "BalanceCredit"; amount: bigint };

// ── Newbie Task ────────────────────────────────────────────────────────────────
export interface NewbieTask {
  id: bigint;
  title: string;
  description: string;
  reward: TaskReward;
}

// ── User Task Progress ────────────────────────────────────────────────────────
export interface UserTaskProgress {
  taskId: bigint;
  userId: Principal;
  completedAt?: bigint;
  rewardClaimed: boolean;
}

// ── Transaction Breakdown ─────────────────────────────────────────────────────
export interface TransactionBreakdown {
  transactionId: bigint;
  amount: bigint;
  commissionAmount: bigint;
  timestamp: bigint;
}

// ── Earnings Summary ──────────────────────────────────────────────────────────
export interface EarningsSummary {
  userId: Principal;
  totalCommission: bigint;
  transactionCount: bigint;
  transactions: TransactionBreakdown[];
}

// ── Referral Types ─────────────────────────────────────────────────────────────
export interface ReferralStats {
  totalReferredFriends: bigint;
  totalReferralEarnings: bigint;
}

export interface ReferralFriendSummary {
  friendId: import("@icp-sdk/core/principal").Principal;
  totalPaymentsCount: bigint;
  referralEarningsGenerated: bigint;
}

// ── Helper Types ───────────────────────────────────────────────────────────────
export type TransactionStatusKind = TransactionStatus["__kind__"];

export function getStatusKind(
  status: TransactionStatus,
): TransactionStatusKind {
  return status.__kind__;
}

// ── Money Order Commission Tiers ───────────────────────────────────────────────
// Custom commission tiers: amount in rupees → commission in rupees
const MONEY_ORDER_TIERS: [number, number][] = [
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
  [1000, 41],
];

export function calculateMoneyOrderCommission(amount: number): number {
  // Find exact tier match first
  const exact = MONEY_ORDER_TIERS.find(([tier]) => tier === Math.round(amount));
  if (exact) return exact[1];

  // Find nearest lower tier (pro-rated up to next tier)
  const sorted = [...MONEY_ORDER_TIERS].sort((a, b) => a[0] - b[0]);
  for (let i = sorted.length - 1; i >= 0; i--) {
    if (amount >= sorted[i][0]) {
      // If there's a next tier, interpolate
      if (i < sorted.length - 1) {
        const [lowerAmt, lowerComm] = sorted[i];
        const [upperAmt, upperComm] = sorted[i + 1];
        const ratio = (amount - lowerAmt) / (upperAmt - lowerAmt);
        return lowerComm + ratio * (upperComm - lowerComm);
      }
      return sorted[i][1];
    }
  }
  // Below smallest tier: proportional to ₹100 = ₹9
  return (amount / 100) * 9;
}

export function getPaymentTypeLabel(_paymentType: PaymentType): string {
  return "Money Order";
}

/** Format paise (bigint) as ₹ currency string */
export function formatRupees(paise: bigint): string {
  const amount = Number(paise) / 100;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(timestamp: bigint): string {
  const ms = Number(timestamp) / 1_000_000;
  return new Date(ms).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export { PaymentType };
