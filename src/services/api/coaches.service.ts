import { apiClient } from './client';
import { Coach, ApiResponse, CreateCoachRequest } from './types';

export interface CoachesQueryParams {
  search?: string;
  page?: number;
  limit?: number;
}

export interface CoachStats {
  totalCoaches: number;
  headCoaches: number;
  assistantCoaches: number;
  experienceStats: {
    avgExperience: number;
    maxExperience: number;
    minExperience: number;
  };
}

export class CoachesService {
  async getCoaches(params?: CoachesQueryParams): Promise<ApiResponse<Coach>> {
    return apiClient.get<ApiResponse<Coach>>('/coaches', params);
  }

  async getCoach(id: string): Promise<Coach> {
    return apiClient.get<Coach>(`/coaches/${id}`);
  }

  async createCoach(coach: CreateCoachRequest): Promise<ApiResponse<Coach>> {
    return apiClient.post<ApiResponse<Coach>>('/coaches', coach);
  }

  async updateCoach(id: string, coach: Partial<CreateCoachRequest>): Promise<ApiResponse<Coach>> {
    return apiClient.put<ApiResponse<Coach>>(`/coaches/${id}`, coach);
  }

  async deleteCoach(id: string): Promise<{ message: string }> {
    return apiClient.delete<{ message: string }>(`/coaches/${id}`);
  }

  async getCoachStats(): Promise<CoachStats> {
    return apiClient.get<CoachStats>('/coaches/stats/summary');
  }
}

export const coachesService = new CoachesService();