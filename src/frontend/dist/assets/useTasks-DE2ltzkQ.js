import { c as createLucideIcon, o as useActor, p as useQuery, q as useQueryClient, s as useMutation, t as createActor } from "./index-D2k6_Fq_.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]];
const Circle = createLucideIcon("circle", __iconNode);
function useTasks() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["tasks"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.getTasks();
      return result ?? [];
    },
    enabled: !!actor && !isFetching
  });
}
function useUserTaskProgress() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["taskProgress"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.getUserTaskProgress();
      return result ?? [];
    },
    enabled: !!actor && !isFetching
  });
}
function useClaimTaskReward() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (taskId) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.claimTaskReward(taskId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["taskProgress"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    }
  });
}
export {
  Circle as C,
  useUserTaskProgress as a,
  useClaimTaskReward as b,
  useTasks as u
};
