import { apiClient } from './client';
import { UploadResponse } from './types';

export class UploadService {
  async uploadImage(file: File): Promise<UploadResponse> {
    return apiClient.uploadFile<UploadResponse>('/upload/image', file, 'image');
  }

  async deleteImage(publicId: string): Promise<{ message: string }> {
    return apiClient.delete<{ message: string }>(`/upload/image/${publicId}`);
  }

  // Helper method to validate image files
  validateImageFile(file: File): { valid: boolean; error?: string } {
    const maxSize = 5 * 1024 * 1024; // 5MB
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

    if (!allowedTypes.includes(file.type)) {
      return {
        valid: false,
        error: 'Only JPEG, PNG, and WebP images are allowed'
      };
    }

    if (file.size > maxSize) {
      return {
        valid: false,
        error: 'File size must be less than 5MB'
      };
    }

    return { valid: true };
  }
}

export const uploadService = new UploadService();