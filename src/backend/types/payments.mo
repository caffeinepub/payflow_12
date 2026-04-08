import CommonTypes "common";

module {
  public type UserId = CommonTypes.UserId;
  public type Timestamp = CommonTypes.Timestamp;
  public type TransactionId = CommonTypes.TransactionId;
  public type TaskId = CommonTypes.TaskId;

  // Payment status
  public type PaymentStatus = {
    #pending;
    #completed;
    #failed;
  };

  // Payment type: money order only
  public type PaymentType = {
    #MoneyOrder;
  };

  // Reward type for newbie tasks
  public type RewardType = {
    #bonusPoints : Nat;
    #commissionBoost : Float; // multiplier, e.g. 1.5 for 50% boost
  };

  // Bank details for recipient
  public type BankDetails = {
    accountNumber : Text;
    routingNumber : Text;
    accountHolderName : Text;
    bankName : Text;
  };

  // A payment transaction record
  public type Transaction = {
    id : TransactionId;
    sender : UserId;
    recipientBankDetails : BankDetails;
    amount : Nat; // in minor units (e.g. cents)
    status : PaymentStatus;
    commissionAmount : Nat;
    paymentType : PaymentType; // #BankTransfer or #MoneyOrder
    timestamp : Timestamp;
    note : ?Text;
  };

  // User profile with balance and earnings
  public type UserProfile = {
    id : UserId;
    displayName : Text;
    var balance : Nat;
    var totalCommissionEarned : Nat;
  };

  // Public (shared) version of UserProfile (no var fields)
  public type UserProfilePublic = {
    id : UserId;
    displayName : Text;
    balance : Nat;
    totalCommissionEarned : Nat;
  };

  // A newbie onboarding task definition
  public type NewbieTask = {
    id : TaskId;
    title : Text;
    description : Text;
    reward : RewardType;
  };

  // User's progress on a specific task
  public type UserTaskProgress = {
    taskId : TaskId;
    userId : UserId;
    completedAt : ?Timestamp;
    rewardClaimed : Bool;
  };

  // Earnings summary for a user
  public type EarningsSummary = {
    userId : UserId;
    totalCommission : Nat;
    transactionCount : Nat;
    transactions : [TransactionBreakdown];
    referralEarnings : Nat; // earnings from referral commissions (separate from transaction commission)
  };

  // Per-transaction commission breakdown
  public type TransactionBreakdown = {
    transactionId : TransactionId;
    amount : Nat;
    commissionAmount : Nat;
    paymentType : PaymentType;
    timestamp : Timestamp;
    status : PaymentStatus;
  };

  // Input type for initiating a payment
  public type PaymentRequest = {
    recipientBankDetails : BankDetails;
    amount : Nat;
    note : ?Text;
    paymentType : ?PaymentType; // always resolves to #MoneyOrder
  };
};
