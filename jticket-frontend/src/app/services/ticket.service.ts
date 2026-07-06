import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Ticket, TicketPriority, TicketStatus, PassRequest, Page, User } from '../models/ticket.model';

@Injectable({
  providedIn: 'root'
})
export class TicketService {
  private apiUrl = localStorage.getItem('API_URL') || 
    (window.location.origin.includes('localhost') 
      ? 'http://localhost:8080/api' 
      : 'https://jticket-backend-api-h2fbcghnabbwh9a0.centralindia-01.azurewebsites.net/api');

  constructor(private http: HttpClient) {}

  // Ticket endpoints
  createTicket(title: string, description: string,
               dueDate: string | null, file: File | null): Observable<Ticket> {
    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    if (dueDate) formData.append('dueDate', dueDate);
    if (file) formData.append('file', file);
    return this.http.post<Ticket>(`${this.apiUrl}/tickets`, formData);
  }

  getMyTickets(page = 0, size = 20): Observable<Page<Ticket>> {
    const params = new HttpParams().set('page', page).set('size', size).set('sort', 'createdAt,desc');
    return this.http.get<Page<Ticket>>(`${this.apiUrl}/tickets/my`, { params });
  }

  getAssignedTickets(page = 0, size = 20): Observable<Page<Ticket>> {
    const params = new HttpParams().set('page', page).set('size', size).set('sort', 'assignedAt,desc');
    return this.http.get<Page<Ticket>>(`${this.apiUrl}/tickets/assigned`, { params });
  }

  getAllTickets(page = 0, size = 20): Observable<Page<Ticket>> {
    const params = new HttpParams().set('page', page).set('size', size).set('sort', 'createdAt,desc');
    return this.http.get<Page<Ticket>>(`${this.apiUrl}/tickets/all`, { params });
  }

  getTicketsByStatus(status: TicketStatus, page = 0, size = 20): Observable<Page<Ticket>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<Page<Ticket>>(`${this.apiUrl}/tickets/status/${status}`, { params });
  }

  searchTickets(keyword: string, page = 0, size = 20): Observable<Page<Ticket>> {
    const params = new HttpParams().set('keyword', keyword).set('page', page).set('size', size);
    return this.http.get<Page<Ticket>>(`${this.apiUrl}/tickets/search`, { params });
  }

  approveTicket(id: string, priority: TicketPriority, ticketRating: number): Observable<Ticket> {
    return this.http.put<Ticket>(`${this.apiUrl}/tickets/${id}/approve`, { priority, ticketRating });
  }

  rejectTicket(id: string, ticketRating: number): Observable<Ticket> {
    return this.http.put<Ticket>(`${this.apiUrl}/tickets/${id}/reject`, { ticketRating });
  }

  assignTicket(id: string, assignedToId: string): Observable<Ticket> {
    const params = new HttpParams().set('assignedToId', assignedToId);
    return this.http.put<Ticket>(`${this.apiUrl}/tickets/${id}/assign`, {}, { params });
  }

  startWork(id: string): Observable<Ticket> {
    return this.http.put<Ticket>(`${this.apiUrl}/tickets/${id}/start`, {});
  }

  completeTicket(id: string): Observable<Ticket> {
    return this.http.put<Ticket>(`${this.apiUrl}/tickets/${id}/complete`, {});
  }

  cancelTicket(id: string, ticketRating: number): Observable<Ticket> {
    return this.http.put<Ticket>(`${this.apiUrl}/tickets/${id}/cancel`, { ticketRating });
  }

  reviveTicket(id: string): Observable<Ticket> {
    return this.http.put<Ticket>(`${this.apiUrl}/tickets/${id}/revive`, {});
  }

  rateWorker(id: string, workerRating: number, ratingFeedback: string): Observable<Ticket> {
    return this.http.put<Ticket>(`${this.apiUrl}/tickets/${id}/rate`, { workerRating, ratingFeedback });
  }

  deleteTicket(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/tickets/${id}`);
  }

  requestPass(ticketId: string, reason: string): Observable<PassRequest> {
    return this.http.post<PassRequest>(`${this.apiUrl}/tickets/${ticketId}/pass-request`, { reason });
  }

  // Pass request endpoints
  getPendingPassRequests(page = 0, size = 20): Observable<Page<PassRequest>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<Page<PassRequest>>(`${this.apiUrl}/pass-requests/pending`, { params });
  }

  approvePassRequest(id: string): Observable<PassRequest> {
    return this.http.put<PassRequest>(`${this.apiUrl}/pass-requests/${id}/approve`, {});
  }

  denyPassRequest(id: string): Observable<PassRequest> {
    return this.http.put<PassRequest>(`${this.apiUrl}/pass-requests/${id}/deny`, {});
  }

  // Auth endpoints
  register(username: string, email: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/register`, { username, email, password });
  }

  login(username: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/login`, { username, password });
  }

  changePassword(oldPassword: string, newPassword: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/auth/change-password`, { oldPassword, newPassword });
  }

  // User management endpoints (admin/mod)
  getUsers(page = 0, size = 20): Observable<Page<User>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<Page<User>>(`${this.apiUrl}/users`, { params });
  }

  searchWorkers(query: string = ''): Observable<User[]> {
    const params = new HttpParams().set('query', query);
    return this.http.get<User[]>(`${this.apiUrl}/users/search-workers`, { params });
  }

  changeUserRole(userId: string, role: string): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/users/${userId}/role`, { role });
  }

  banUser(userId: string): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/users/${userId}/ban`, {});
  }

  unbanUser(userId: string): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/users/${userId}/unban`, {});
  }

  resetUserPassword(userId: string, newPassword: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/users/${userId}/reset-password`, { newPassword });
  }
}
