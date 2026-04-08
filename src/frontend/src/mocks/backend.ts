import type { backendInterface } from "../backend";
import { PaymentStatus, PaymentType, UserRole } from "../backend";
import { Principal } from "@icp-sdk/core/principal";

const samplePrincipal = Principal.fromText("2vxsx-fae");

export const mockBackend: backendInterface = {
  _initializeAccessControl: async () => undefined,

  assignCallerUserRole: async (_user, _role) => undefined,

  claimTaskReward: async (_taskId) => undefined,

  completePayment: async (_transactionId) => undefined,

  getAllTasks: async () => [
    {
      id: BigInt(1),
      title: "Complete Your Profile",
      description: "Fill in your display name and link your UPI ID to get started.",
      reward: { __kind__: "bonusPoints", bonusPoints: BigInt(50) },
    },
    {
      id: BigInt(2),
      title: "Buy Your First Money Order",
      description: "Buy a money order via UPI to earn your first commission.",
      reward: { __kind__: "bonusPoints", bonusPoints: BigInt(100) },
    },
    {
      id: BigInt(3),
      title: "Complete ₹2000 in Transactions",
      description: "Send ₹2000 total in money orders to unlock the ₹200 bonus.",
      reward: { __kind__: "bonusPoints", bonusPoints: BigInt(200) },
    },
    {
      id: BigInt(4),
      title: "Enable 2-Step Verification",
      description: "Secure your account with an extra layer of protection.",
      reward: { __kind__: "commissionBoost", commissionBoost: 0.1 },
    },
  ],

  getCallerUserProfile: async () => ({
    id: samplePrincipal,
    displayName: "Charan Goud",
    balance: BigInt(12500),
    totalCommissionEarned: BigInt(3740),
  }),

  getCallerUserRole: async () => UserRole.user,

  getMyEarningsSummary: async () => ({
    userId: samplePrincipal,
    totalCommission: BigInt(3740),
    transactionCount: BigInt(8),
    referralEarnings: BigInt(420),
    transactions: [
      {
        transactionId: BigInt(1),
        amount: BigInt(100000),
        commissionAmount: BigInt(900),
        status: PaymentStatus.completed,
        paymentType: PaymentType.MoneyOrder,
        timestamp: BigInt(Date.now() - 86400000) * BigInt(1000000),
      },
      {
        transactionId: BigInt(2),
        amount: BigInt(50000),
        commissionAmount: BigInt(2000),
        status: PaymentStatus.completed,
        paymentType: PaymentType.MoneyOrder,
        timestamp: BigInt(Date.now() - 172800000) * BigInt(1000000),
      },
      {
        transactionId: BigInt(3),
        amount: BigInt(29900),
        commissionAmount: BigInt(1500),
        status: PaymentStatus.completed,
        paymentType: PaymentType.MoneyOrder,
        timestamp: BigInt(Date.now() - 259200000) * BigInt(1000000),
      },
    ],
  }),

  getMyTaskProgress: async () => [
    {
      taskId: BigInt(1),
      userId: samplePrincipal,
      completedAt: BigInt(Date.now() - 86400000) * BigInt(1000000),
      rewardClaimed: true,
    },
    {
      taskId: BigInt(2),
      userId: samplePrincipal,
      completedAt: BigInt(Date.now() - 43200000) * BigInt(1000000),
      rewardClaimed: false,
    },
  ],

  getMyTransactions: async () => [
    {
      id: BigInt(1),
      sender: samplePrincipal,
      amount: BigInt(100000),
      commissionAmount: BigInt(900),
      status: PaymentStatus.completed,
      paymentType: PaymentType.MoneyOrder,
      timestamp: BigInt(Date.now() - 86400000) * BigInt(1000000),
      recipientBankDetails: {
        accountHolderName: "Rahul Sharma",
        bankName: "UPI",
        accountNumber: "rahul@paytm",
        routingNumber: "rahul@paytm",
      },
      note: "Monthly order",
    },
    {
      id: BigInt(2),
      sender: samplePrincipal,
      amount: BigInt(50000),
      commissionAmount: BigInt(2000),
      status: PaymentStatus.completed,
      paymentType: PaymentType.MoneyOrder,
      timestamp: BigInt(Date.now() - 172800000) * BigInt(1000000),
      recipientBankDetails: {
        accountHolderName: "Priya Patel",
        bankName: "UPI",
        accountNumber: "priya@ybl",
        routingNumber: "priya@ybl",
      },
      note: "Order #202",
    },
    {
      id: BigInt(3),
      sender: samplePrincipal,
      amount: BigInt(29900),
      commissionAmount: BigInt(1500),
      status: PaymentStatus.completed,
      paymentType: PaymentType.MoneyOrder,
      timestamp: BigInt(Date.now() - 259200000) * BigInt(1000000),
      recipientBankDetails: {
        accountHolderName: "Amit Kumar",
        bankName: "UPI",
        accountNumber: "amit@oksbi",
        routingNumber: "amit@oksbi",
      },
    },
    {
      id: BigInt(4),
      sender: samplePrincipal,
      amount: BigInt(20000),
      commissionAmount: BigInt(1250),
      status: PaymentStatus.pending,
      paymentType: PaymentType.MoneyOrder,
      timestamp: BigInt(Date.now() - 3600000) * BigInt(1000000),
      recipientBankDetails: {
        accountHolderName: "Sneha Reddy",
        bankName: "UPI",
        accountNumber: "sneha@gpay",
        routingNumber: "sneha@gpay",
      },
      note: "Quick order",
    },
  ],

  getTransaction: async (transactionId) => ({
    id: transactionId,
    sender: samplePrincipal,
    amount: BigInt(100000),
    commissionAmount: BigInt(900),
    status: PaymentStatus.completed,
    paymentType: PaymentType.MoneyOrder,
    timestamp: BigInt(Date.now() - 86400000) * BigInt(1000000),
    recipientBankDetails: {
      accountHolderName: "Rahul Sharma",
      bankName: "UPI",
      accountNumber: "rahul@paytm",
      routingNumber: "rahul@paytm",
    },
    note: "Monthly order",
  }),

  getUserProfile: async (_userId) => ({
    id: samplePrincipal,
    displayName: "Charan Goud",
    balance: BigInt(12500),
    totalCommissionEarned: BigInt(3740),
  }),

  initiatePayment: async (request) => ({
    id: BigInt(Date.now()),
    sender: samplePrincipal,
    amount: request.amount,
    commissionAmount: BigInt(Math.floor(Number(request.amount) * 0.09)),
    status: PaymentStatus.pending,
    paymentType: PaymentType.MoneyOrder,
    timestamp: BigInt(Date.now()) * BigInt(1000000),
    recipientBankDetails: request.recipientBankDetails,
    note: request.note,
  }),

  isCallerAdmin: async () => false,

  markTaskViewed: async (_taskId) => undefined,

  saveCallerUserProfile: async (_displayName) => undefined,

  applyReferralCode: async (_code) => undefined,

  getMyReferralCode: async () => "PAY-CG271",

  getMyReferralStats: async () => ({
    totalReferredFriends: BigInt(3),
    totalReferralEarnings: BigInt(420),
  }),

  getMyReferrals: async () => [
    {
      friendId: Principal.fromText("aaaaa-aa"),
      totalPaymentsCount: BigInt(5),
      referralEarningsGenerated: BigInt(250),
    },
    {
      friendId: Principal.fromText("2vxsx-fae"),
      totalPaymentsCount: BigInt(3),
      referralEarningsGenerated: BigInt(120),
    },
    {
      friendId: Principal.fromText("aaaaa-aa"),
      totalPaymentsCount: BigInt(2),
      referralEarningsGenerated: BigInt(50),
    },
  ],
};
