import { apiClient } from './client';
import { Notice, ApiResponse, CreateNoticeRequest } from './types';

export interface NoticesQueryParams {
  search?: string;
  pinned?: boolean;
  page?: number;
  limit?: number;
}

export interface NoticeStats {
  totalNotices: number;
  pinnedNotices: number;
  recentNotices: number;
}

export class NoticesService {
  async getNotices(params?: NoticesQueryParams): Promise<ApiResponse<Notice>> {
    return apiClient.get<ApiResponse<Notice>>('/notices', params);
  }

  async getNotice(id: string): Promise<Notice> {
    return apiClient.get<Notice>(`/notices/${id}`);
  }

  async createNotice(notice: CreateNoticeRequest): Promise<ApiResponse<Notice>> {
    return apiClient.post<ApiResponse<Notice>>('/notices', notice);
  }

  async updateNotice(id: string, notice: Partial<CreateNoticeRequest>): Promise<ApiResponse<Notice>> {
    return apiClient.put<ApiResponse<Notice>>(`/notices/${id}`, notice);
  }

  async toggleNoticePin(id: string): Promise<ApiResponse<Notice>> {
    return apiClient.patch<ApiResponse<Notice>>(`/notices/${id}/pin`);
  }

  async deleteNotice(id: string): Promise<{ message: string }> {
    return apiClient.delete<{ message: string }>(`/notices/${id}`);
  }

  async getNoticeStats(): Promise<NoticeStats> {
    return apiClient.get<NoticeStats>('/notices/stats/summary');
  }
}

export const noticesService = new NoticesService();