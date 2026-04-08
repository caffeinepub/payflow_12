import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface UserTaskProgress {
    completedAt?: Timestamp;
    rewardClaimed: boolean;
    userId: UserId;
    taskId: TaskId;
}
export type Timestamp = bigint;
export interface ReferralFriendSummary {
    referralEarningsGenerated: bigint;
    friendId: UserId;
    totalPaymentsCount: bigint;
}
export interface NewbieTask {
    id: TaskId;
    reward: RewardType;
    title: string;
    description: string;
}
export interface ReferralStats {
    totalReferredFriends: bigint;
    totalReferralEarnings: bigint;
}
export interface EarningsSummary {
    totalCommission: bigint;
    userId: UserId;
    referralEarnings: bigint;
    transactions: Array<TransactionBreakdown>;
    transactionCount: bigint;
}
export interface TransactionBreakdown {
    status: PaymentStatus;
    timestamp: Timestamp;
    commissionAmount: bigint;
    paymentType: PaymentType;
    amount: bigint;
    transactionId: TransactionId;
}
export interface UserProfilePublic {
    id: UserId;
    balance: bigint;
    displayName: string;
    totalCommissionEarned: bigint;
}
export interface Transaction {
    id: TransactionId;
    status: PaymentStatus;
    note?: string;
    recipientBankDetails: BankDetails;
    sender: UserId;
    timestamp: Timestamp;
    commissionAmount: bigint;
    paymentType: PaymentType;
    amount: bigint;
}
export interface BankDetails {
    routingNumber: string;
    accountHolderName: string;
    bankName: string;
    accountNumber: string;
}
export type UserId = Principal;
export type TransactionId = bigint;
export type TaskId = bigint;
export interface PaymentRequest {
    note?: string;
    recipientBankDetails: BankDetails;
    paymentType?: PaymentType;
    amount: bigint;
}
export type RewardType = {
    __kind__: "bonusPoints";
    bonusPoints: bigint;
} | {
    __kind__: "commissionBoost";
    commissionBoost: number;
};
export enum PaymentStatus {
    pending = "pending",
    completed = "completed",
    failed = "failed"
}
export enum PaymentType {
    MoneyOrder = "MoneyOrder"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    applyReferralCode(code: string): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    claimTaskReward(taskId: TaskId): Promise<void>;
    completePayment(transactionId: TransactionId): Promise<void>;
    getAllTasks(): Promise<Array<NewbieTask>>;
    getCallerUserProfile(): Promise<UserProfilePublic | null>;
    getCallerUserRole(): Promise<UserRole>;
    getMyEarningsSummary(): Promise<EarningsSummary>;
    getMyReferralCode(): Promise<string>;
    getMyReferralStats(): Promise<ReferralStats>;
    getMyReferrals(): Promise<Array<ReferralFriendSummary>>;
    getMyTaskProgress(): Promise<Array<UserTaskProgress>>;
    getMyTransactions(): Promise<Array<Transaction>>;
    getTransaction(transactionId: TransactionId): Promise<Transaction | null>;
    getUserProfile(userId: UserId): Promise<UserProfilePublic | null>;
    initiatePayment(request: PaymentRequest): Promise<Transaction>;
    isCallerAdmin(): Promise<boolean>;
    markTaskViewed(taskId: TaskId): Promise<void>;
    saveCallerUserProfile(displayName: string): Promise<void>;
}
