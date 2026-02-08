import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from '../useActor';
import type { Resource } from '../../backend';

export function useListResources(category?: string, queryText?: string) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Resource[]>({
    queryKey: ['resources', category, queryText],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listResources(category || null, queryText || null);
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useGetResource(id: string) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Resource | null>({
    queryKey: ['resource', id],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getResource(id);
    },
    enabled: !!actor && !actorFetching && !!id,
  });
}

export function useCreateResource() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      title: string;
      url: string;
      description: string;
      category: string;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createResource(data.title, data.url, data.description, data.category);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['resources'] });
    },
  });
}

export function useUpdateResource() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      id: string;
      title: string;
      url: string;
      description: string;
      category: string;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateResource(data.id, data.title, data.url, data.description, data.category);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['resources'] });
      queryClient.invalidateQueries({ queryKey: ['resource', variables.id] });
    },
  });
}

export function useDeleteResource() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteResource(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['resources'] });
    },
  });
}
