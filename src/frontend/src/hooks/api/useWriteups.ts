import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from '../useActor';
import type { Writeup } from '../../backend';

export function useListWriteups(queryText?: string, tag?: string) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Writeup[]>({
    queryKey: ['writeups', queryText, tag],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listWriteups(queryText || null, tag || null);
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useGetWriteup(id: string) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Writeup | null>({
    queryKey: ['writeup', id],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getWriteup(id);
    },
    enabled: !!actor && !actorFetching && !!id,
  });
}

export function useCreateWriteup() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      title: string;
      content: string;
      author: string;
      tags: string[];
      blobId?: string;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createWriteup(
        data.title,
        data.content,
        data.author,
        data.tags,
        data.blobId || null
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['writeups'] });
    },
  });
}

export function useUpdateWriteup() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      id: string;
      title: string;
      content: string;
      author: string;
      tags: string[];
      blobId?: string;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateWriteup(
        data.id,
        data.title,
        data.content,
        data.author,
        data.tags,
        data.blobId || null
      );
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['writeups'] });
      queryClient.invalidateQueries({ queryKey: ['writeup', variables.id] });
    },
  });
}

export function useDeleteWriteup() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteWriteup(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['writeups'] });
    },
  });
}
