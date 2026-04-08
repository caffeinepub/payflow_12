import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Types "../types/referrals";
import PaymentTypes "../types/payments";
import CommonTypes "../types/common";

module {
  // Charset for referral codes: 32 unambiguous alphanumeric characters
  let CHARSET : [Char] = ['A','B','C','D','E','F','G','H','J','K','L','M','N','P','Q','R','S','T','U','V','W','X','Y','Z','2','3','4','5','6','7','8','9'];

  // Generate a unique referral code for a user based on their Principal text (7 chars)
  public func generateCode(userId : CommonTypes.UserId) : Types.ReferralCode {
    let raw = userId.toText();
    // djb2-style hash
    var h : Nat = 5381;
    for (c in raw.toIter()) {
      h := (h * 33 + Nat32.toNat(Char.toNat32(c))) % 0xFFFFFFFF;
    };
    // Produce 7 characters from the hash
    let len = CHARSET.size(); // 32
    var result = "";
    var n = h;
    for (_ in List.tabulate<()>(7, func _ = ()).values()) {
      result := result # Char.toText(CHARSET[n % len]);
      n := n / len;
    };
    result;
  };

  // Resolve a referral code to the owning user
  public func resolveCode(
    codeIndex : Map.Map<Types.ReferralCode, CommonTypes.UserId>,
    code : Types.ReferralCode,
  ) : ?CommonTypes.UserId {
    codeIndex.get(code);
  };

  // Register a user's referral code (idempotent: returns existing code if already registered)
  public func registerCode(
    codeIndex : Map.Map<Types.ReferralCode, CommonTypes.UserId>,
    userCodes : Map.Map<CommonTypes.UserId, Types.ReferralCode>,
    userId : CommonTypes.UserId,
  ) : Types.ReferralCode {
    switch (userCodes.get(userId)) {
      case (?existingCode) existingCode;
      case null {
        let code = generateCode(userId);
        codeIndex.add(code, userId);
        userCodes.add(userId, code);
        code;
      };
    };
  };

  // Link a referred user to their referrer; validates code, prevents self-referral and double-referral
  public func applyReferral(
    relationships : List.List<Types.ReferralRelationship>,
    codeIndex : Map.Map<Types.ReferralCode, CommonTypes.UserId>,
    callerUserId : CommonTypes.UserId,
    code : Types.ReferralCode,
  ) {
    let referrerId = switch (codeIndex.get(code)) {
      case null Runtime.trap("Invalid referral code");
      case (?rid) rid;
    };

    if (Principal.equal(referrerId, callerUserId)) {
      Runtime.trap("Cannot use your own referral code");
    };

    let alreadyReferred = relationships.find(func(r : Types.ReferralRelationship) : Bool {
      Principal.equal(r.referredUserId, callerUserId)
    });
    switch (alreadyReferred) {
      case (?_) Runtime.trap("You have already used a referral code");
      case null {};
    };

    let rel : Types.ReferralRelationship = {
      referredUserId = callerUserId;
      referrerUserId = referrerId;
      createdAt = Time.now();
    };
    relationships.add(rel);
  };

  // Get the referral code for a specific user (must already be registered)
  public func getCodeForUser(
    userCodes : Map.Map<CommonTypes.UserId, Types.ReferralCode>,
    userId : CommonTypes.UserId,
  ) : Types.ReferralCode {
    switch (userCodes.get(userId)) {
      case null Runtime.trap("No referral code registered for user");
      case (?code) code;
    };
  };

  // Compute referral stats for a user
  public func getReferralStats(
    relationships : List.List<Types.ReferralRelationship>,
    _transactions : List.List<PaymentTypes.Transaction>,
    referrerEarnings : Map.Map<CommonTypes.UserId, Nat>,
    userId : CommonTypes.UserId,
  ) : Types.ReferralStats {
    let totalReferredFriends = relationships.filter(func(r : Types.ReferralRelationship) : Bool {
      Principal.equal(r.referrerUserId, userId)
    }).size();

    let totalReferralEarnings = switch (referrerEarnings.get(userId)) {
      case null 0;
      case (?e) e;
    };

    { totalReferredFriends; totalReferralEarnings };
  };

  // List each referred friend with per-friend payment count and generated referral earnings
  public func getMyReferrals(
    relationships : List.List<Types.ReferralRelationship>,
    transactions : List.List<PaymentTypes.Transaction>,
    referrerEarnings : Map.Map<CommonTypes.UserId, Nat>,
    referrerId : CommonTypes.UserId,
  ) : [Types.ReferralFriendSummary] {
    ignore referrerEarnings; // aggregate is on referrer; per-friend calc derived from transactions
    let myReferrals = relationships.filter(func(r : Types.ReferralRelationship) : Bool {
      Principal.equal(r.referrerUserId, referrerId)
    });

    myReferrals.map<Types.ReferralRelationship, Types.ReferralFriendSummary>(func(rel) {
      let friendId = rel.referredUserId;
      let friendPayments = transactions.filter(func(tx : PaymentTypes.Transaction) : Bool {
        Principal.equal(tx.sender, friendId) and tx.status == #completed
      });
      let totalPaymentsCount = friendPayments.size();
      let referralEarningsGenerated = friendPayments.foldLeft(
        0,
        func(acc : Nat, tx : PaymentTypes.Transaction) : Nat {
          acc + calculateReferralCommission(tx.amount);
        },
      );
      { friendId; totalPaymentsCount; referralEarningsGenerated };
    }).toArray();
  };

  // Calculate referral commission: 0.5% = 5/1000 of payment amount, rounded down
  public func calculateReferralCommission(amount : Nat) : Nat {
    (amount * 5) / 1000;
  };

  // Credit referral commission to the referrer when a referred friend completes a payment
  public func creditReferralCommission(
    relationships : List.List<Types.ReferralRelationship>,
    referrerEarnings : Map.Map<CommonTypes.UserId, Nat>,
    friendUserId : CommonTypes.UserId,
    paymentAmount : Nat,
  ) {
    let rel = relationships.find(func(r : Types.ReferralRelationship) : Bool {
      Principal.equal(r.referredUserId, friendUserId)
    });

    switch (rel) {
      case null {}; // User was not referred — no commission
      case (?r) {
        let commission = calculateReferralCommission(paymentAmount);
        if (commission > 0) {
          let current = switch (referrerEarnings.get(r.referrerUserId)) {
            case null 0;
            case (?e) e;
          };
          referrerEarnings.add(r.referrerUserId, current + commission);
        };
      };
    };
  };
};
