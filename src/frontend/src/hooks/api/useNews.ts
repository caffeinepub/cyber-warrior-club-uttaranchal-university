import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from '../useActor';
import type { News } from '../../backend';

export function useListNews(
  category?: string,
  queryText?: string,
  startTime?: bigint,
  endTime?: bigint
) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<News[]>({
    queryKey: ['news', category, queryText, startTime?.toString(), endTime?.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listNews(
        category || null,
        queryText || null,
        startTime || null,
        endTime || null
      );
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useGetNews(id: string) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<News | null>({
    queryKey: ['newsItem', id],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getNews(id);
    },
    enabled: !!actor && !actorFetching && !!id,
  });
}

export function useCreateNews() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      title: string;
      content: string;
      author: string;
      category: string;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createNews(data.title, data.content, data.author, data.category);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['news'] });
    },
  });
}

export function useUpdateNews() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      id: string;
      title: string;
      content: string;
      author: string;
      category: string;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateNews(data.id, data.title, data.content, data.author, data.category);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['news'] });
      queryClient.invalidateQueries({ queryKey: ['newsItem', variables.id] });
    },
  });
}

export function useDeleteNews() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteNews(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['news'] });
    },
  });
}
