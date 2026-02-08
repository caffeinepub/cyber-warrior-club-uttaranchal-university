import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from '../useActor';
import type { Doubt } from '../../backend';

export function useListDoubts(resolved?: boolean, queryText?: string) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Doubt[]>({
    queryKey: ['doubts', resolved, queryText],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listDoubts(resolved ?? null, queryText || null);
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useGetDoubt(id: string) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Doubt | null>({
    queryKey: ['doubt', id],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getDoubt(id);
    },
    enabled: !!actor && !actorFetching && !!id,
  });
}

export function useSubmitDoubt() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (question: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.submitDoubt(question);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['doubts'] });
    },
  });
}

export function useResolveDoubt() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { id: string; resolutionNote: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.resolveDoubt(data.id, data.resolutionNote);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['doubts'] });
    },
  });
}
