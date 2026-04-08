import { o as useActor, p as useQuery, q as useQueryClient, s as useMutation, t as createActor } from "./index-D2k6_Fq_.js";
function useTransactionHistory() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["transactions"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.getMyTransactions();
      return result ?? [];
    },
    enabled: !!actor && !isFetching
  });
}
function useTransaction(id) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["transaction", id == null ? void 0 : id.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      const result = await actor.getTransaction(id);
      const r = result;
      return r.__kind__ === "Some" ? r.value ?? null : null;
    },
    enabled: !!actor && !isFetching && id !== null
  });
}
function useCommissionStats() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["commissionStats"],
    queryFn: async () => {
      if (!actor) return null;
      const result = await actor.getMyEarningsSummary();
      const r = result;
      return r.__kind__ === "Some" ? r.value ?? null : null;
    },
    enabled: !!actor && !isFetching
  });
}
function useSendPayment() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (args) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.initiatePayment({
        recipientBankDetails: args.recipientBankDetails,
        amount: args.amount,
        note: args.note,
        paymentType: args.paymentType
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
      queryClient.invalidateQueries({ queryKey: ["commissionStats"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    }
  });
}
export {
  useCommissionStats as a,
  useSendPayment as b,
  useTransaction as c,
  useTransactionHistory as u
};
