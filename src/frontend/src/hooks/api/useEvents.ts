import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from '../useActor';
import type { Event } from '../../backend';

export function useListEvents(upcoming?: boolean, queryText?: string) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Event[]>({
    queryKey: ['events', upcoming, queryText],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listEvents(upcoming ?? null, queryText || null);
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useGetEvent(id: string) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Event | null>({
    queryKey: ['event', id],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getEvent(id);
    },
    enabled: !!actor && !actorFetching && !!id,
  });
}

export function useCreateEvent() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      title: string;
      description: string;
      date: bigint;
      registrationLink?: string;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createEvent(
        data.title,
        data.description,
        data.date,
        data.registrationLink || null
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] });
    },
  });
}

export function useUpdateEvent() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      id: string;
      title: string;
      description: string;
      date: bigint;
      registrationLink?: string;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateEvent(
        data.id,
        data.title,
        data.description,
        data.date,
        data.registrationLink || null
      );
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['events'] });
      queryClient.invalidateQueries({ queryKey: ['event', variables.id] });
    },
  });
}

export function useDeleteEvent() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteEvent(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] });
    },
  });
}
