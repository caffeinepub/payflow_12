import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { PaymentType } from "../backend";
import type { BankDetails, EarningsSummary, Transaction } from "../types";

type ActorFn = Record<string, (...args: unknown[]) => Promise<unknown>>;

export function useTransactionHistory() {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<Transaction[]>({
    queryKey: ["transactions"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await (actor as unknown as ActorFn).getMyTransactions();
      return (result as Transaction[]) ?? [];
    },
    enabled: !!actor && !isFetching,
  });
}

export function useTransaction(id: bigint | null) {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<Transaction | null>({
    queryKey: ["transaction", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      const result = await (actor as unknown as ActorFn).getTransaction(id);
      const r = result as { __kind__: string; value?: Transaction };
      return r.__kind__ === "Some" ? (r.value ?? null) : null;
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

export function useCommissionStats() {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<EarningsSummary | null>({
    queryKey: ["commissionStats"],
    queryFn: async () => {
      if (!actor) return null;
      const result = await (actor as unknown as ActorFn).getMyEarningsSummary();
      const r = result as { __kind__: string; value?: EarningsSummary };
      return r.__kind__ === "Some" ? (r.value ?? null) : null;
    },
    enabled: !!actor && !isFetching,
  });
}

export interface SendPaymentArgs {
  recipientBankDetails: BankDetails;
  amount: bigint;
  note?: string;
  paymentType?: PaymentType;
}

export function useSendPayment() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (args: SendPaymentArgs) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as unknown as ActorFn).initiatePayment({
        recipientBankDetails: args.recipientBankDetails,
        amount: args.amount,
        note: args.note,
        paymentType: args.paymentType,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
      queryClient.invalidateQueries({ queryKey: ["commissionStats"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
  });
}
