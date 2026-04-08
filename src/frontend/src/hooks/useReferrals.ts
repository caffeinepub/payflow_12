import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { ReferralFriendSummary, ReferralStats } from "../backend";

export function useReferralCode() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<string>({
    queryKey: ["referralCode"],
    queryFn: async () => {
      if (!actor) return "";
      return actor.getMyReferralCode();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useReferralStats() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<ReferralStats>({
    queryKey: ["referralStats"],
    queryFn: async () => {
      if (!actor)
        return { totalReferredFriends: 0n, totalReferralEarnings: 0n };
      return actor.getMyReferralStats();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useReferrals() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<ReferralFriendSummary[]>({
    queryKey: ["referrals"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyReferrals();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useApplyReferralCode() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<void, Error, string>({
    mutationFn: async (code: string) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.applyReferralCode(code);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["referralStats"] });
      queryClient.invalidateQueries({ queryKey: ["referrals"] });
    },
  });
}
