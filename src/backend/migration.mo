import List "mo:core/List";
import Map "mo:core/Map";
import NewTypes "types/payments";
import CommonTypes "types/common";
import ReferralTypes "types/referrals";
import AccessControl "mo:caffeineai-authorization/access-control";

module {
  // ── Old inline types (from .old/src/backend/types/payments.mo) ──────────

  type UserId = CommonTypes.UserId;
  type Timestamp = CommonTypes.Timestamp;
  type TransactionId = CommonTypes.TransactionId;
  type TaskId = CommonTypes.TaskId;

  type OldPaymentStatus = {
    #pending;
    #completed;
    #failed;
  };

  type OldBankDetails = {
    accountNumber : Text;
    routingNumber : Text;
    accountHolderName : Text;
    bankName : Text;
  };

  type OldPaymentType = {
    #BankTransfer;
    #MoneyOrder;
  };

  type OldTransaction = {
    id : TransactionId;
    sender : UserId;
    recipientBankDetails : OldBankDetails;
    amount : Nat;
    status : OldPaymentStatus;
    commissionAmount : Nat;
    paymentType : OldPaymentType;
    timestamp : Timestamp;
    note : ?Text;
  };

  type OldRewardType = {
    #bonusPoints : Nat;
    #commissionBoost : Float;
  };

  type OldUserProfile = {
    id : UserId;
    displayName : Text;
    var balance : Nat;
    var totalCommissionEarned : Nat;
  };

  type OldNewbieTask = {
    id : TaskId;
    title : Text;
    description : Text;
    reward : OldRewardType;
  };

  type OldUserTaskProgress = {
    taskId : TaskId;
    userId : UserId;
    completedAt : ?Timestamp;
    rewardClaimed : Bool;
  };

  // ── Actor state shapes ───────────────────────────────────────────────────

  type OldActor = {
    accessControlState : AccessControl.AccessControlState;
    profiles : Map.Map<UserId, OldUserProfile>;
    transactions : List.List<OldTransaction>;
    tasks : List.List<OldNewbieTask>;
    taskProgress : List.List<OldUserTaskProgress>;
    nextTransactionId : { var value : Nat };
    referralRelationships : List.List<ReferralTypes.ReferralRelationship>;
    referralCodeIndex : Map.Map<ReferralTypes.ReferralCode, UserId>;
    userReferralCodes : Map.Map<UserId, ReferralTypes.ReferralCode>;
    referrerEarnings : Map.Map<UserId, Nat>;
  };

  type NewActor = {
    accessControlState : AccessControl.AccessControlState;
    profiles : Map.Map<UserId, NewTypes.UserProfile>;
    transactions : List.List<NewTypes.Transaction>;
    tasks : List.List<NewTypes.NewbieTask>;
    taskProgress : List.List<NewTypes.UserTaskProgress>;
    nextTransactionId : { var value : Nat };
    referralRelationships : List.List<ReferralTypes.ReferralRelationship>;
    referralCodeIndex : Map.Map<ReferralTypes.ReferralCode, UserId>;
    userReferralCodes : Map.Map<UserId, ReferralTypes.ReferralCode>;
    referrerEarnings : Map.Map<UserId, Nat>;
  };

  // ── Migration function ────────────────────────────────────────────────────

  public func run(old : OldActor) : NewActor {
    // Migrate transactions: add paymentType = #BankTransfer to every old record
    let transactions = old.transactions.map<OldTransaction, NewTypes.Transaction>(
      func(t) {
        {
          id = t.id;
          sender = t.sender;
          recipientBankDetails = t.recipientBankDetails;
          amount = t.amount;
          status = t.status;
          commissionAmount = t.commissionAmount;
          paymentType = #MoneyOrder; // migrate #BankTransfer → #MoneyOrder
          timestamp = t.timestamp;
          note = t.note;
        }
      }
    );

    {
      accessControlState = old.accessControlState;
      profiles = old.profiles;
      transactions;
      tasks = old.tasks;
      taskProgress = old.taskProgress;
      nextTransactionId = old.nextTransactionId;
      referralRelationships = old.referralRelationships;
      referralCodeIndex = old.referralCodeIndex;
      userReferralCodes = old.userReferralCodes;
      referrerEarnings = old.referrerEarnings;
    };
  };
};
