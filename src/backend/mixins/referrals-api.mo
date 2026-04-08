import Map "mo:core/Map";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Types "../types/referrals";
import PaymentTypes "../types/payments";
import CommonTypes "../types/common";
import ReferralsLib "../lib/referrals";

mixin (
  accessControlState : AccessControl.AccessControlState,
  relationships : List.List<Types.ReferralRelationship>,
  codeIndex : Map.Map<Types.ReferralCode, CommonTypes.UserId>,
  userCodes : Map.Map<CommonTypes.UserId, Types.ReferralCode>,
  referrerEarnings : Map.Map<CommonTypes.UserId, Nat>,
  transactions : List.List<PaymentTypes.Transaction>,
) {
  // Apply a referral code: link caller to the referrer identified by that code
  public shared ({ caller }) func applyReferralCode(code : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    if (code.size() == 0) {
      Runtime.trap("Referral code cannot be empty");
    };
    ReferralsLib.applyReferral(relationships, codeIndex, caller, code);
  };

  // Return the caller's unique referral code (auto-generated if not yet assigned)
  public shared ({ caller }) func getMyReferralCode() : async Text {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    ReferralsLib.registerCode(codeIndex, userCodes, caller);
  };

  // Return aggregate referral stats: total referred friends, total referral earnings (separate)
  public query ({ caller }) func getMyReferralStats() : async Types.ReferralStats {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    ReferralsLib.getReferralStats(relationships, transactions, referrerEarnings, caller);
  };

  // Return a list of referred friends with per-friend payment count and referral earnings
  public query ({ caller }) func getMyReferrals() : async [Types.ReferralFriendSummary] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    ReferralsLib.getMyReferrals(relationships, transactions, referrerEarnings, caller);
  };
};
