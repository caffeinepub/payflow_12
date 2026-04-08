import CommonTypes "common";

module {
  public type UserId = CommonTypes.UserId;
  public type Timestamp = CommonTypes.Timestamp;

  // Referral code is a unique Text token per user
  public type ReferralCode = Text;

  // Relationship record: referred user -> referrer
  public type ReferralRelationship = {
    referredUserId : UserId;
    referrerUserId : UserId;
    createdAt : Timestamp;
  };

  // Per-referred-friend summary for the referrer
  public type ReferralFriendSummary = {
    friendId : UserId;
    totalPaymentsCount : Nat;
    referralEarningsGenerated : Nat; // 0.5% of friend's total payment amounts
  };

  // Aggregate referral stats for a user
  public type ReferralStats = {
    totalReferredFriends : Nat;
    totalReferralEarnings : Nat; // separate from transaction commission earnings
  };
};
