import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Types "../types/payments";
import ReferralTypes "../types/referrals";
import CommonTypes "../types/common";
import PaymentsLib "../lib/payments";
import ReferralsLib "../lib/referrals";

mixin (
  accessControlState : AccessControl.AccessControlState,
  profiles : Map.Map<CommonTypes.UserId, Types.UserProfile>,
  transactions : List.List<Types.Transaction>,
  tasks : List.List<Types.NewbieTask>,
  taskProgress : List.List<Types.UserTaskProgress>,
  nextTransactionId : { var value : Nat },
  referralRelationships : List.List<ReferralTypes.ReferralRelationship>,
  referrerEarnings : Map.Map<CommonTypes.UserId, Nat>,
) {
  // --- Initialize default newbie tasks once ---
  // Seed tasks into the list if empty
  do {
    if (tasks.size() == 0) {
      tasks.add({ id = 0; title = "Complete Your Profile"; description = "Set up your display name and profile information."; reward = #bonusPoints(100) });
      tasks.add({ id = 1; title = "Send First Payment"; description = "Make your first money order payment."; reward = #bonusPoints(200) });
      tasks.add({ id = 2; title = "View Transaction History"; description = "Check your transaction history to see past payments."; reward = #bonusPoints(50) });
      tasks.add({ id = 3; title = "Check Your Earnings"; description = "View your commission earnings summary."; reward = #bonusPoints(50) });
      tasks.add({ id = 4; title = "Claim First Reward"; description = "Claim a reward from a completed newbie task."; reward = #commissionBoost(1.5) });
    };
  };

  // --- Profile ---

  public shared ({ caller }) func saveCallerUserProfile(displayName : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    if (displayName.size() == 0) {
      Runtime.trap("Display name cannot be empty");
    };
    switch (profiles.get(caller)) {
      case null {
        ignore PaymentsLib.createProfile(profiles, caller, displayName);
        // Auto-complete "complete profile" task (id=0)
        PaymentsLib.completeTask(taskProgress, tasks, profiles, caller, 0);
      };
      case (?_) {
        PaymentsLib.updateProfileName(profiles, caller, displayName);
      };
    };
  };

  public query ({ caller }) func getCallerUserProfile() : async ?Types.UserProfilePublic {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    PaymentsLib.getProfile(profiles, caller);
  };

  public query ({ caller }) func getUserProfile(userId : CommonTypes.UserId) : async ?Types.UserProfilePublic {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    PaymentsLib.getProfile(profiles, userId);
  };

  // --- Payments ---

  public shared ({ caller }) func initiatePayment(request : Types.PaymentRequest) : async Types.Transaction {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    if (request.amount == 0) {
      Runtime.trap("Payment amount must be greater than zero");
    };
    let tx = PaymentsLib.initiatePayment(transactions, profiles, nextTransactionId.value, caller, request);
    nextTransactionId.value += 1;
    tx;
  };

  public shared ({ caller }) func completePayment(transactionId : CommonTypes.TransactionId) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    PaymentsLib.completePayment(transactions, profiles, transactionId, caller);

    // Credit referral commission to referrer if the paying user was referred
    let tx = switch (transactions.find(func(t : Types.Transaction) : Bool { t.id == transactionId })) {
      case null Runtime.trap("Transaction not found after complete");
      case (?t) t;
    };
    ReferralsLib.creditReferralCommission(referralRelationships, referrerEarnings, caller, tx.amount);

    // Auto-complete "send first payment" task (id=1) if not already done
    let alreadyDone = taskProgress.find(func(p : Types.UserTaskProgress) : Bool {
        Principal.equal(p.userId, caller) and p.taskId == 1 and p.completedAt != null
      });
    if (alreadyDone == null) {
      PaymentsLib.completeTask(taskProgress, tasks, profiles, caller, 1);
    };
  };

  public query ({ caller }) func getMyTransactions() : async [Types.Transaction] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    // Auto-complete "view transaction history" task tracked on frontend trigger
    PaymentsLib.getUserTransactions(transactions, caller);
  };

  public query ({ caller }) func getTransaction(transactionId : CommonTypes.TransactionId) : async ?Types.Transaction {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    PaymentsLib.getTransaction(transactions, transactionId, caller);
  };

  // --- Earnings ---

  public query ({ caller }) func getMyEarningsSummary() : async Types.EarningsSummary {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    let base = PaymentsLib.getEarningsSummary(transactions, caller);
    let referralEarnings = switch (referrerEarnings.get(caller)) {
      case null 0;
      case (?e) e;
    };
    { base with referralEarnings };
  };

  // --- Newbie Tasks ---

  public query func getAllTasks() : async [Types.NewbieTask] {
    PaymentsLib.getAllTasks(tasks);
  };

  public query ({ caller }) func getMyTaskProgress() : async [Types.UserTaskProgress] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    PaymentsLib.getUserTaskProgress(taskProgress, caller);
  };

  public shared ({ caller }) func markTaskViewed(taskId : CommonTypes.TaskId) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    // Allow completing view-based tasks (id=2 view history, id=3 check earnings)
    if (taskId == 2 or taskId == 3) {
      let alreadyDone = taskProgress.find(func(p : Types.UserTaskProgress) : Bool {
        Principal.equal(p.userId, caller) and p.taskId == taskId and p.completedAt != null
      });
      if (alreadyDone == null) {
        PaymentsLib.completeTask(taskProgress, tasks, profiles, caller, taskId);
      };
    };
  };

  public shared ({ caller }) func claimTaskReward(taskId : CommonTypes.TaskId) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    PaymentsLib.claimTaskReward(taskProgress, tasks, profiles, caller, taskId);

    // Auto-complete "claim first reward" task (id=4) when any reward is claimed
    if (taskId != 4) {
      let alreadyDone = taskProgress.find(func(p : Types.UserTaskProgress) : Bool {
        Principal.equal(p.userId, caller) and p.taskId == 4 and p.completedAt != null
      });
      if (alreadyDone == null) {
        PaymentsLib.completeTask(taskProgress, tasks, profiles, caller, 4);
      };
    };
  };
};
