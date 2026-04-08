import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { NewbieTask, UserTaskProgress } from "../types";

type ActorFn = Record<string, (...args: unknown[]) => Promise<unknown>>;

export function useTasks() {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<NewbieTask[]>({
    queryKey: ["tasks"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await (actor as unknown as ActorFn).getTasks();
      return (result as NewbieTask[]) ?? [];
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUserTaskProgress() {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<UserTaskProgress[]>({
    queryKey: ["taskProgress"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await (actor as unknown as ActorFn).getUserTaskProgress();
      return (result as UserTaskProgress[]) ?? [];
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCompleteTask() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (taskId: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as unknown as ActorFn).completeTask(taskId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["taskProgress"] });
    },
  });
}

export function useClaimTaskReward() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (taskId: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as unknown as ActorFn).claimTaskReward(taskId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["taskProgress"] });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
  });
}
