import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { teamsApi } from '../api/teamsApi';
import type { TeamDto } from '../types/models';

export const TEAMS_QUERY_KEY = ['teams'] as const;

export const useTeams = () => {
  return useQuery({
    queryKey: TEAMS_QUERY_KEY,
    queryFn: teamsApi.getAll,
  });
};

export const useTeam = (id?: number) => {
  return useQuery({
    queryKey: [...TEAMS_QUERY_KEY, id],
    queryFn: () => teamsApi.getById(id!),
    enabled: Boolean(id),
  });
};

export const useSaveTeam = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (team: TeamDto): Promise<TeamDto> => {
      if (team.id === 0) {
        return await teamsApi.create(team);
      }
      await teamsApi.update(team.id, team);
      return team;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TEAMS_QUERY_KEY });
    },
  });
};

export const useDeleteTeam = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => await teamsApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TEAMS_QUERY_KEY });
    },
  });
};