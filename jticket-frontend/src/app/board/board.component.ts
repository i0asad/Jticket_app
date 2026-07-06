import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TicketService } from '../services/ticket.service';
import { AuthService } from '../services/auth.service';
import { Ticket, TicketPriority, TicketStatus, PassRequest, UserRole, User } from '../models/ticket.model';

@Component({
  selector: 'app-board',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './board.component.html',
  styleUrls: ['./board.component.css']
})
export class BoardComponent implements OnInit {
  isClient = false;
  isWorker = false;
  isModOrAdmin = false;
  isAdmin = false;

  tickets: Ticket[] = [];
  passRequests: PassRequest[] = [];
  assignableWorkers: User[] = [];
  
  currentPage = 0;
  totalPages = 0;
  
  isLoading = true;
  activeTab = 'my-tickets';
  
  showCreateModal = false;
  showPassModal = false;
  showAssignModal = false;
  showApproveModal = false;
  showRejectModal = false;
  showCancelModal = false;
  showRateModal = false;
  
  newTicket = { title: '', description: '', priority: TicketPriority.MEDIUM, dueDate: '' };
  newTicketFile: File | null = null;
  passReason = '';
  selectedTicketId: string | null = null;
  assignToWorkerId: string | null = null;
  approvePriority: TicketPriority = TicketPriority.MEDIUM;
  
  workerSearchQuery: string = '';
  
  ticketRating: number = 3;
  workerRating: number = 5;
  ratingFeedback: string = '';

  TicketStatus = TicketStatus;
  TicketPriority = TicketPriority;

  constructor(
    private ticketService: TicketService,
    public authService: AuthService
  ) {}

  ngOnInit() {
    this.checkRoles();
    this.setDefaultTab();
    this.loadData();
  }

  checkRoles() {
    this.isClient = this.authService.getRole() === UserRole.CLIENT;
    this.isWorker = this.authService.getRole() === UserRole.WORKER;
    this.isModOrAdmin = this.authService.isModOrAdmin();
    this.isAdmin = this.authService.getRole() === UserRole.ADMIN;
  }

  setDefaultTab() {
    if (this.isClient) this.activeTab = 'my-tickets';
    else if (this.isWorker) this.activeTab = 'assigned';
    else if (this.isModOrAdmin) this.activeTab = 'all';
  }

  setTab(tab: string) {
    this.activeTab = tab;
    this.currentPage = 0;
    this.loadData();
  }

  loadData() {
    this.isLoading = true;
    if (this.activeTab === 'my-tickets') {
      this.ticketService.getMyTickets(this.currentPage).subscribe(this.handlePageResponse.bind(this));
    } else if (this.activeTab === 'assigned') {
      this.ticketService.getAssignedTickets(this.currentPage).subscribe(this.handlePageResponse.bind(this));
    } else if (this.activeTab === 'all') {
      this.ticketService.getAllTickets(this.currentPage).subscribe(this.handlePageResponse.bind(this));
    } else if (this.activeTab === 'pass-requests') {
      this.ticketService.getPendingPassRequests(this.currentPage).subscribe({
        next: (data) => {
          this.passRequests = data.content;
          this.currentPage = data.number;
          this.totalPages = data.totalPages;
          this.isLoading = false;
        },
        error: () => this.isLoading = false
      });
    }
  }

  handlePageResponse(data: any) {
    this.tickets = data.content;
    this.currentPage = data.number;
    this.totalPages = data.totalPages;
    this.isLoading = false;
  }

  onFileChange(event: any) {
    if (event.target.files.length > 0) {
      this.newTicketFile = event.target.files[0];
    }
  }

  createTicket() {
    this.ticketService.createTicket(
      this.newTicket.title,
      this.newTicket.description,
      this.newTicket.dueDate || null,
      this.newTicketFile
    ).subscribe(() => {
      this.showCreateModal = false;
      this.loadData();
      this.newTicket = { title: '', description: '', priority: TicketPriority.MEDIUM, dueDate: '' };
      this.newTicketFile = null;
    });
  }

  searchWorkersOnEnter(event: any) {
    if (event.key === 'Enter') {
      this.ticketService.searchWorkers(this.workerSearchQuery).subscribe(workers => {
        this.assignableWorkers = workers;
      });
    }
  }

  openAssignModal(ticketId: string) {
    this.selectedTicketId = ticketId;
    this.showAssignModal = true;
    this.workerSearchQuery = '';
    this.assignableWorkers = [];
  }

  assignTicket() {
    if (this.selectedTicketId && this.assignToWorkerId) {
      this.ticketService.assignTicket(this.selectedTicketId, this.assignToWorkerId).subscribe({
        next: () => {
          this.showAssignModal = false;
          this.loadData();
        },
        error: (err) => alert(err.error?.error || 'Failed to assign ticket')
      });
    }
  }
  
  startWork(ticketId: string) {
    this.ticketService.startWork(ticketId).subscribe({
      next: () => this.loadData(),
      error: (err) => alert(err.error?.error || 'Failed to start work')
    });
  }

  completeTicket(ticketId: string) {
    this.ticketService.completeTicket(ticketId).subscribe(() => this.loadData());
  }
  
  openRateModal(ticketId: string) {
    this.selectedTicketId = ticketId;
    this.workerRating = 5;
    this.ratingFeedback = '';
    this.showRateModal = true;
  }
  
  submitRateWorker() {
    if (this.selectedTicketId) {
      this.ticketService.rateWorker(this.selectedTicketId, this.workerRating, this.ratingFeedback).subscribe({
        next: () => {
          this.showRateModal = false;
          this.loadData();
        },
        error: (err) => alert(err.error?.error || 'Failed to rate worker')
      });
    }
  }

  openApproveModal(ticketId: string) {
    this.selectedTicketId = ticketId;
    this.showApproveModal = true;
    this.ticketRating = 3;
  }

  approveTicket() {
    if (this.selectedTicketId) {
      this.ticketService.approveTicket(this.selectedTicketId, this.approvePriority, this.ticketRating).subscribe(() => {
        this.showApproveModal = false;
        this.loadData();
      });
    }
  }
  
  openRejectModal(ticketId: string) {
    this.selectedTicketId = ticketId;
    this.showRejectModal = true;
    this.ticketRating = 3;
  }

  rejectTicket() {
    if (this.selectedTicketId) {
      this.ticketService.rejectTicket(this.selectedTicketId, this.ticketRating).subscribe(() => {
        this.showRejectModal = false;
        this.loadData();
      });
    }
  }
  
  openCancelModal(ticketId: string) {
    this.selectedTicketId = ticketId;
    this.showCancelModal = true;
    this.ticketRating = 3;
  }

  cancelTicket() {
    if (this.selectedTicketId) {
      this.ticketService.cancelTicket(this.selectedTicketId, this.ticketRating).subscribe({
        next: () => {
          this.showCancelModal = false;
          this.loadData();
        },
        error: (err) => {
          alert(err.error?.error || 'Failed to cancel');
          this.showCancelModal = false;
        }
      });
    }
  }
  
  reviveTicket(ticketId: string) {
    if (confirm('Are you sure you want to revive this ticket?')) {
      this.ticketService.reviveTicket(ticketId).subscribe(() => this.loadData());
    }
  }

  openPassModal(ticketId: string) {
    this.selectedTicketId = ticketId;
    this.showPassModal = true;
    this.passReason = '';
  }

  requestPass() {
    if (this.selectedTicketId) {
      this.ticketService.requestPass(this.selectedTicketId, this.passReason).subscribe({
        next: () => {
          this.showPassModal = false;
          this.loadData();
        },
        error: (err) => alert(err.error?.error || 'Failed to request pass')
      });
    }
  }

  approvePassRequest(requestId: string) {
    this.ticketService.approvePassRequest(requestId).subscribe(() => this.loadData());
  }

  denyPassRequest(requestId: string) {
    this.ticketService.denyPassRequest(requestId).subscribe(() => this.loadData());
  }

  get activeInProcessCount(): number {
    return this.tickets.filter(t => t.status === TicketStatus.IN_PROGRESS).length;
  }
}
