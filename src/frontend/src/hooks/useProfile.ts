import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { UserProfilePublic } from "../types";

type ActorFn = Record<string, (...args: unknown[]) => Promise<unknown>>;

export function useProfile() {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<UserProfilePublic | null>({
    queryKey: ["profile"],
    queryFn: async () => {
      if (!actor) return null;
      const result = await (actor as unknown as ActorFn).getProfile();
      if (!result) return null;
      const r = result as { __kind__: string; value?: unknown };
      if (r.__kind__ === "Some" && r.value) {
        return r.value as UserProfilePublic;
      }
      return null;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpsertProfile() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (displayName: string) => {
      if (!actor) throw new Error("Actor not ready");
      return (actor as unknown as ActorFn).upsertProfile(displayName);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
  });
}
