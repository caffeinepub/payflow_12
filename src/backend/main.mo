import Map "mo:core/Map";
import List "mo:core/List";
import _Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import Types "types/payments";
import CommonTypes "types/common";
import ReferralTypes "types/referrals";
import PaymentsMixin "mixins/payments-api";
import ReferralsMixin "mixins/referrals-api";
import Migration "migration";

(with migration = Migration.run)
actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  let profiles = Map.empty<CommonTypes.UserId, Types.UserProfile>();
  let transactions = List.empty<Types.Transaction>();
  let tasks = List.empty<Types.NewbieTask>();
  let taskProgress = List.empty<Types.UserTaskProgress>();
  let nextTransactionId = { var value : Nat = 0 };

  // Referral state
  let referralRelationships = List.empty<ReferralTypes.ReferralRelationship>();
  let referralCodeIndex = Map.empty<ReferralTypes.ReferralCode, CommonTypes.UserId>();
  let userReferralCodes = Map.empty<CommonTypes.UserId, ReferralTypes.ReferralCode>();
  let referrerEarnings = Map.empty<CommonTypes.UserId, Nat>();

  include PaymentsMixin(accessControlState, profiles, transactions, tasks, taskProgress, nextTransactionId, referralRelationships, referrerEarnings);
  include ReferralsMixin(accessControlState, referralRelationships, referralCodeIndex, userReferralCodes, referrerEarnings, transactions);
};
