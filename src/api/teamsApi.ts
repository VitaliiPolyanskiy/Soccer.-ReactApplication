import { apiClient } from './axiosInstance';
import type { TeamDto } from '../types/models.ts';

export const teamsApi = {
  getAll: async (): Promise<TeamDto[]> => {
    const { data } = await apiClient.get<TeamDto[]>('/teams');
    return data;
  },

  getById: async (id: number): Promise<TeamDto> => {
    const { data } = await apiClient.get<TeamDto>(`/teams/${id}`);
    return data;
  },

  create: async (team: TeamDto): Promise<TeamDto> => {
    const { data } = await apiClient.post<TeamDto>('/teams', team);
    return data;
  },

  update: async (id: number, team: TeamDto): Promise<void> => {
    await apiClient.put(`/teams/${id}`, team);
  },

  delete: async (id: number): Promise<void> => {
    await apiClient.delete(`/teams/${id}`);
  },
};