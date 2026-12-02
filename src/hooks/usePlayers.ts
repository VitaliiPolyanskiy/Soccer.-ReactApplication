import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { playersApi } from '../api/playersApi';
import type { PlayerDto } from '../types/models';

export const PLAYERS_QUERY_KEY = ['players'] as const;

export const usePlayers = () => {
  return useQuery({
    queryKey: PLAYERS_QUERY_KEY,
    queryFn: playersApi.getAll,
  });
};

export const usePlayer = (id?: number) => {
  return useQuery({
    queryKey: [...PLAYERS_QUERY_KEY, id],
    queryFn: () => playersApi.getById(id!),
    enabled: Boolean(id),
  });
};

export const useSavePlayer = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (player: PlayerDto): Promise<PlayerDto> => {
      if (player.id === 0) {
        return await playersApi.create(player);
      }
      await playersApi.update(player.id, player);
      return player;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PLAYERS_QUERY_KEY });
    },
  });
};

export const useDeletePlayer = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => await playersApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PLAYERS_QUERY_KEY });
    },
  });
};