import { apiClient } from './client';
import { Player, ApiResponse, CreatePlayerRequest } from './types';

export interface PlayersQueryParams {
  search?: string;
  ageGroup?: string;
  position?: string;
  page?: number;
  limit?: number;
}

export interface PlayerStats {
  totalPlayers: number;
  ageGroupStats: Array<{ _id: string; count: number }>;
  positionStats: Array<{ _id: string; count: number }>;
}

export class PlayersService {
  async getPlayers(params?: PlayersQueryParams): Promise<ApiResponse<Player>> {
    return apiClient.get<ApiResponse<Player>>('/players', params);
  }

  async getPlayer(id: string): Promise<Player> {
    return apiClient.get<Player>(`/players/${id}`);
  }

  async createPlayer(player: CreatePlayerRequest): Promise<ApiResponse<Player>> {
    return apiClient.post<ApiResponse<Player>>('/players', player);
  }

  async updatePlayer(id: string, player: Partial<CreatePlayerRequest>): Promise<ApiResponse<Player>> {
    return apiClient.put<ApiResponse<Player>>(`/players/${id}`, player);
  }

  async deletePlayer(id: string): Promise<{ message: string }> {
    return apiClient.delete<{ message: string }>(`/players/${id}`);
  }

  async getPlayerStats(): Promise<PlayerStats> {
    return apiClient.get<PlayerStats>('/players/stats/summary');
  }
}

export const playersService = new PlayersService();