export enum TicketStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  ASSIGNED = 'ASSIGNED',
  PASSED = 'PASSED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED'
}

export enum TicketPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  URGENT = 'URGENT'
}

export enum UserRole {
  CLIENT = 'CLIENT',
  WORKER = 'WORKER',
  MOD = 'MOD',
  ADMIN = 'ADMIN'
}

export enum PassRequestStatus {
  PENDING_PASS = 'PENDING_PASS',
  PASS_APPROVED = 'PASS_APPROVED',
  PASS_DENIED = 'PASS_DENIED'
}

export interface User {
  id: string;
  username: string;
  email: string;
  role: UserRole;
  banned: boolean;
  credibilityScore: number;
  onTimeCompletions: number;
  lateCompletions: number;
  passedTickets: number;
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  createdById: string;
  assignedToId?: string;
  reviewedById?: string;
  assignedById?: string;
  rejectedById?: string;
  ticketRating?: number;
  workerRating?: number;
  ratingFeedback?: string;
  imageUrl?: string;
  dueDate?: string;
  createdAt: string;
  updatedAt: string;
  assignedAt?: string;
  completedAt?: string;
}

export interface PassRequest {
  id: string;
  ticketId: string;
  workerId: string;
  reason: string;
  status: PassRequestStatus;
  reviewedById?: string;
  createdAt: string;
  reviewedAt?: string;
}

export interface Page<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}

export interface AuthResponse {
  token: string;
  username: string;
  role: UserRole;
  userId: string;
}
