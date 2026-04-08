import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Types "../types/payments";
import CommonTypes "../types/common";

module {
  // --- User Profile ---

  public func createProfile(
    profiles : Map.Map<CommonTypes.UserId, Types.UserProfile>,
    userId : CommonTypes.UserId,
    displayName : Text,
  ) : Types.UserProfile {
    let profile : Types.UserProfile = {
      id = userId;
      displayName = displayName;
      var balance = 10_000; // Starting balance: 10,000 minor units
      var totalCommissionEarned = 0;
    };
    profiles.add(userId, profile);
    profile;
  };

  public func getProfile(
    profiles : Map.Map<CommonTypes.UserId, Types.UserProfile>,
    userId : CommonTypes.UserId,
  ) : ?Types.UserProfilePublic {
    switch (profiles.get(userId)) {
      case null null;
      case (?p) ?{
        id = p.id;
        displayName = p.displayName;
        balance = p.balance;
        totalCommissionEarned = p.totalCommissionEarned;
      };
    };
  };

  public func updateProfileName(
    profiles : Map.Map<CommonTypes.UserId, Types.UserProfile>,
    userId : CommonTypes.UserId,
    displayName : Text,
  ) {
    switch (profiles.get(userId)) {
      case null Runtime.trap("Profile not found");
      case (?p) {
        // Replace the profile with updated displayName using record spread
        let updated : Types.UserProfile = {
          id = p.id;
          displayName = displayName;
          var balance = p.balance;
          var totalCommissionEarned = p.totalCommissionEarned;
        };
        profiles.add(userId, updated);
      };
    };
  };

  // --- Commission ---

  // Custom money order commission tiers (in minor units):
  // ₹100=₹9, ₹200=₹12.5, ₹299=₹15, ₹349=₹17, ₹400=₹19, ₹500=₹20,
  // ₹601=₹23, ₹702=₹25, ₹800=₹28, ₹901=₹29, ₹967=₹30, ₹1000=₹41
  public func calculateMoneyOrderCommission(amount : Nat) : Nat {
    if (amount <= 100) { 9 }
    else if (amount <= 200) { 12 } // 12.5 rounded down to 12
    else if (amount <= 299) { 15 }
    else if (amount <= 349) { 17 }
    else if (amount <= 400) { 19 }
    else if (amount <= 500) { 20 }
    else if (amount <= 601) { 23 }
    else if (amount <= 702) { 25 }
    else if (amount <= 800) { 28 }
    else if (amount <= 901) { 29 }
    else if (amount <= 967) { 30 }
    else { 41 };
  };

  // --- Payments & Transactions ---

  public func initiatePayment(
    transactions : List.List<Types.Transaction>,
    profiles : Map.Map<CommonTypes.UserId, Types.UserProfile>,
    nextId : Nat,
    sender : CommonTypes.UserId,
    request : Types.PaymentRequest,
  ) : Types.Transaction {
    let senderProfile = switch (profiles.get(sender)) {
      case null Runtime.trap("Sender profile not found. Please create a profile first.");
      case (?p) p;
    };

    let paymentType : Types.PaymentType = #MoneyOrder;

    let commission = calculateMoneyOrderCommission(request.amount);
    let totalDeduction = request.amount + commission;

    if (senderProfile.balance < totalDeduction) {
      Runtime.trap("Insufficient balance");
    };

    let tx : Types.Transaction = {
      id = nextId;
      sender = sender;
      recipientBankDetails = request.recipientBankDetails;
      amount = request.amount;
      status = #pending;
      commissionAmount = commission;
      paymentType = paymentType;
      timestamp = Time.now();
      note = request.note;
    };

    transactions.add(tx);
    tx;
  };

  public func completePayment(
    transactions : List.List<Types.Transaction>,
    profiles : Map.Map<CommonTypes.UserId, Types.UserProfile>,
    transactionId : CommonTypes.TransactionId,
    caller : CommonTypes.UserId,
  ) {
    let idx = transactions.findIndex(func(tx) { tx.id == transactionId });
    let i = switch (idx) {
      case null Runtime.trap("Transaction not found");
      case (?i) i;
    };
    let tx = transactions.at(i);

    if (not Principal.equal(tx.sender, caller)) {
      Runtime.trap("Unauthorized: Only the sender can complete this payment");
    };

    switch (tx.status) {
      case (#completed) Runtime.trap("Transaction already completed");
      case (#failed) Runtime.trap("Cannot complete a failed transaction");
      case (#pending) {};
    };

    // Mark transaction as completed
    let completed : Types.Transaction = {
      id = tx.id;
      sender = tx.sender;
      recipientBankDetails = tx.recipientBankDetails;
      amount = tx.amount;
      status = #completed;
      commissionAmount = tx.commissionAmount;
      paymentType = tx.paymentType;
      timestamp = tx.timestamp;
      note = tx.note;
    };
    transactions.put(i, completed);

    // Deduct from sender balance and credit commission earned
    switch (profiles.get(caller)) {
      case null Runtime.trap("Sender profile not found");
      case (?p) {
        let totalDeduction = tx.amount + tx.commissionAmount;
        if (p.balance < totalDeduction) {
          Runtime.trap("Insufficient balance");
        };
        p.balance -= totalDeduction;
        p.totalCommissionEarned += tx.commissionAmount;
      };
    };
  };

  public func getUserTransactions(
    transactions : List.List<Types.Transaction>,
    userId : CommonTypes.UserId,
  ) : [Types.Transaction] {
    transactions.filter(func(tx) { Principal.equal(tx.sender, userId) }).toArray();
  };

  public func getTransaction(
    transactions : List.List<Types.Transaction>,
    transactionId : CommonTypes.TransactionId,
    caller : CommonTypes.UserId,
  ) : ?Types.Transaction {
    let found = transactions.find(func(tx) { tx.id == transactionId });
    switch (found) {
      case null null;
      case (?tx) {
        if (not Principal.equal(tx.sender, caller)) {
          Runtime.trap("Unauthorized: Can only view your own transactions");
        };
        ?tx;
      };
    };
  };

  public func getEarningsSummary(
    transactions : List.List<Types.Transaction>,
    userId : CommonTypes.UserId,
  ) : Types.EarningsSummary {
    let userTxs = transactions.filter(func(tx) {
      Principal.equal(tx.sender, userId)
    });

    let breakdowns = userTxs.map<Types.Transaction, Types.TransactionBreakdown>(func(tx) {
      {
        transactionId = tx.id;
        amount = tx.amount;
        commissionAmount = tx.commissionAmount;
        paymentType = tx.paymentType;
        timestamp = tx.timestamp;
        status = tx.status;
      };
    }).toArray();

    let totalCommission = userTxs.foldLeft(
      0,
      func(acc, tx) {
        if (tx.status == #completed) { acc + tx.commissionAmount } else { acc };
      },
    );

    {
      userId = userId;
      totalCommission = totalCommission;
      transactionCount = userTxs.size();
      transactions = breakdowns;
      referralEarnings = 0; // populated by referrals domain
    };
  };

  // --- Newbie Tasks ---

  public func getAllTasks(
    tasks : List.List<Types.NewbieTask>,
  ) : [Types.NewbieTask] {
    tasks.toArray();
  };

  public func getUserTaskProgress(
    taskProgress : List.List<Types.UserTaskProgress>,
    userId : CommonTypes.UserId,
  ) : [Types.UserTaskProgress] {
    taskProgress.filter(func(p) { Principal.equal(p.userId, userId) }).toArray();
  };

  public func completeTask(
    taskProgress : List.List<Types.UserTaskProgress>,
    tasks : List.List<Types.NewbieTask>,
    _profiles : Map.Map<CommonTypes.UserId, Types.UserProfile>,
    userId : CommonTypes.UserId,
    taskId : CommonTypes.TaskId,
  ) {
    // Verify task exists
    let taskExists = tasks.find(func(t) { t.id == taskId });
    switch (taskExists) {
      case null Runtime.trap("Task not found");
      case (?_) {};
    };

    // Check if already completed
    let existing = taskProgress.find(func(p) {
      Principal.equal(p.userId, userId) and p.taskId == taskId
    });

    switch (existing) {
      case (?p) {
        if (p.completedAt != null) {
          Runtime.trap("Task already completed");
        };
      };
      case null {};
    };

    // Find and update or insert progress entry
    let idx = taskProgress.findIndex(func(p) {
      Principal.equal(p.userId, userId) and p.taskId == taskId
    });

    switch (idx) {
      case (?i) {
        let entry = taskProgress.at(i);
        let updated : Types.UserTaskProgress = {
          taskId = entry.taskId;
          userId = entry.userId;
          completedAt = ?Time.now();
          rewardClaimed = entry.rewardClaimed;
        };
        taskProgress.put(i, updated);
      };
      case null {
        let newEntry : Types.UserTaskProgress = {
          taskId = taskId;
          userId = userId;
          completedAt = ?Time.now();
          rewardClaimed = false;
        };
        taskProgress.add(newEntry);
      };
    };
  };

  public func claimTaskReward(
    taskProgress : List.List<Types.UserTaskProgress>,
    tasks : List.List<Types.NewbieTask>,
    profiles : Map.Map<CommonTypes.UserId, Types.UserProfile>,
    userId : CommonTypes.UserId,
    taskId : CommonTypes.TaskId,
  ) {
    // Verify task exists and get reward
    let task = switch (tasks.find(func(t) { t.id == taskId })) {
      case null Runtime.trap("Task not found");
      case (?t) t;
    };

    // Get progress entry
    let progressIdx = taskProgress.findIndex(func(p) {
      Principal.equal(p.userId, userId) and p.taskId == taskId
    });

    let i = switch (progressIdx) {
      case null Runtime.trap("Task not completed yet");
      case (?i) i;
    };

    let progress = taskProgress.at(i);

    if (progress.completedAt == null) {
      Runtime.trap("Task not completed yet");
    };

    if (progress.rewardClaimed) {
      Runtime.trap("Reward already claimed");
    };

    // Apply reward to user profile
    switch (profiles.get(userId)) {
      case null Runtime.trap("Profile not found");
      case (?profile) {
        switch (task.reward) {
          case (#bonusPoints(pts)) {
            // Award bonus points as balance units
            profile.balance += pts;
          };
          case (#commissionBoost(_)) {
            // Commission boosts are noted; no immediate balance change
          };
        };
      };
    };

    // Mark reward as claimed
    let updated : Types.UserTaskProgress = {
      taskId = progress.taskId;
      userId = progress.userId;
      completedAt = progress.completedAt;
      rewardClaimed = true;
    };
    taskProgress.put(i, updated);
  };
};
