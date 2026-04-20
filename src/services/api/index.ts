// Import all services
import { authService } from './auth.service';
import { playersService } from './players.service';
import { coachesService } from './coaches.service';
import { noticesService } from './notices.service';
import { enquiriesService } from './enquiries.service';
import { uploadService } from './upload.service';

// Export all services
export { authService, playersService, coachesService, noticesService, enquiriesService, uploadService };

// Export types
export * from './types';

// Export client
export { apiClient } from './client';

// Main API object for easy access
export const api = {
  auth: authService,
  players: playersService,
  coaches: coachesService,
  notices: noticesService,
  enquiries: enquiriesService,
  upload: uploadService,
};