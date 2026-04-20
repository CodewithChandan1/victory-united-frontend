import { apiClient } from './client';
import { Enquiry, ApiResponse, CreateEnquiryRequest } from './types';

export interface EnquiriesQueryParams {
  status?: 'new' | 'read' | 'resolved';
  search?: string;
  page?: number;
  limit?: number;
}

export interface EnquiryStats {
  totalEnquiries: number;
  newEnquiries: number;
  readEnquiries: number;
  resolvedEnquiries: number;
  recentEnquiries: number;
  monthlyStats: Array<{ _id: string; count: number }>;
}

export class EnquiriesService {
  async getEnquiries(params?: EnquiriesQueryParams): Promise<ApiResponse<Enquiry>> {
    return apiClient.get<ApiResponse<Enquiry>>('/enquiries', params);
  }

  async getEnquiry(id: string): Promise<Enquiry> {
    return apiClient.get<Enquiry>(`/enquiries/${id}`);
  }

  async createEnquiry(enquiry: CreateEnquiryRequest): Promise<ApiResponse<Enquiry>> {
    return apiClient.post<ApiResponse<Enquiry>>('/enquiries', enquiry);
  }

  async updateEnquiryStatus(id: string, status: 'new' | 'read' | 'resolved'): Promise<ApiResponse<Enquiry>> {
    return apiClient.patch<ApiResponse<Enquiry>>(`/enquiries/${id}/status`, { status });
  }

  async updateEnquiryNotes(id: string, notes: string): Promise<ApiResponse<Enquiry>> {
    return apiClient.patch<ApiResponse<Enquiry>>(`/enquiries/${id}/notes`, { notes });
  }

  async deleteEnquiry(id: string): Promise<{ message: string }> {
    return apiClient.delete<{ message: string }>(`/enquiries/${id}`);
  }

  async getEnquiryStats(): Promise<EnquiryStats> {
    return apiClient.get<EnquiryStats>('/enquiries/stats/summary');
  }
}

export const enquiriesService = new EnquiriesService();