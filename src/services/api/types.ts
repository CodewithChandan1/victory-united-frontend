// API Response Types
export interface ApiResponse<T = any> {
  message?: string;
  data?: T;
  players?: T[];
  coaches?: T[];
  notices?: T[];
  enquiries?: T[];
  total?: number;
  totalPages?: number;
  currentPage?: number;
}

export interface ApiError {
  message: string;
  errors?: Array<{
    field: string;
    message: string;
  }>;
}

// Entity Types (matching backend models)
export interface Player {
  _id: string;
  name: string;
  ageGroup: string;
  position: string;
  imageUrl: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Coach {
  _id: string;
  name: string;
  role: string;
  experienceYears: number;
  description: string;
  imageUrl: string;
  isHeadCoach: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Notice {
  _id: string;
  title: string;
  content: string;
  isPinned: boolean;
  isActive: boolean;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface Enquiry {
  _id: string;
  name: string;
  email: string;
  phone: string;
  childAge: string;
  message: string;
  status: 'new' | 'read' | 'resolved';
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface Admin {
  _id: string;
  email: string;
  name: string;
  role: 'admin' | 'super-admin';
  isActive: boolean;
  lastLogin?: string;
  createdAt: string;
  updatedAt: string;
}

// Request Types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  message: string;
  token: string;
  admin: Admin;
}

export interface CreatePlayerRequest {
  name: string;
  ageGroup: string;
  position: string;
  imageUrl?: string;
}

export interface CreateCoachRequest {
  name: string;
  role: string;
  experienceYears: number;
  description?: string;
  imageUrl?: string;
  isHeadCoach?: boolean;
}

export interface CreateNoticeRequest {
  title: string;
  content: string;
  isPinned?: boolean;
}

export interface CreateEnquiryRequest {
  name: string;
  email: string;
  phone: string;
  childAge: string;
  message?: string;
}

export interface UploadResponse {
  message: string;
  imageUrl: string;
  publicId?: string;
  filename?: string;
}