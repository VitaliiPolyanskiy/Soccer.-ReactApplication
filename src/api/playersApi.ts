import { apiClient } from './axiosInstance';
import type { PlayerDto } from '../types/models.ts';

export const playersApi = {
  getAll: async (): Promise<PlayerDto[]> => {
    const { data } = await apiClient.get<PlayerDto[]>('/players');
    return data;
  },

  getById: async (id: number): Promise<PlayerDto> => {
    const { data } = await apiClient.get<PlayerDto>(`/players/${id}`);
    return data;
  },

  create: async (player: PlayerDto): Promise<PlayerDto> => {
    const { data } = await apiClient.post<PlayerDto>('/players', player);
    return data;
  },

  update: async (id: number, player: PlayerDto): Promise<void> => {
    await apiClient.put(`/players/${id}`, player);
  },

  delete: async (id: number): Promise<void> => {
    await apiClient.delete(`/players/${id}`);
  },
};