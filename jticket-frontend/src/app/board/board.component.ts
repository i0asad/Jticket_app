import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TicketService } from '../services/ticket.service';
import { AuthService } from '../services/auth.service';
import { Ticket, TicketPriority, TicketStatus, PassRequest, UserRole, User } from '../models/ticket.model';
import { StatusBadgePipe } from '../pipes/status-badge.pipe';
import { PriorityBadgePipe } from '../pipes/priority-badge.pipe';

@Component({
  selector: 'app-board',
  standalone: true,
  imports: [CommonModule, FormsModule, StatusBadgePipe, PriorityBadgePipe],
  templateUrl: './board.component.html',
  styleUrls: ['./board.component.css']
})
export class BoardComponent implements OnInit {
  isClient = signal(false);
  isWorker = signal(false);
  isModOrAdmin = signal(false);
  isAdmin = signal(false);

  tickets = signal<Ticket[]>([]);
  passRequests = signal<PassRequest[]>([]);
  assignableWorkers = signal<User[]>([]);
  
  currentPage = signal(0);
  totalPages = signal(0);
  
  isLoading = signal(true);
  activeTab = signal('my-tickets');
  
  showCreateModal = signal(false);
  showPassModal = signal(false);
  showAssignModal = signal(false);
  showApproveModal = signal(false);
  showRejectModal = signal(false);
  showCancelModal = signal(false);
  showRateModal = signal(false);
  
  newTicket = { title: '', description: '', priority: TicketPriority.MEDIUM, dueDate: '' };
  newTicketFile: File | null = null;
  
  // Modal state properties
  passReason = signal('');
  selectedTicketId = signal<string | null>(null);
  assignToWorkerId = signal<string | null>(null);
  approvePriority = signal<TicketPriority>(TicketPriority.MEDIUM);
  
  workerSearchQuery = signal('');
  
  ticketRating = signal(3);
  workerRating = signal(5);
  ratingFeedback = signal('');

  TicketStatus = TicketStatus;
  TicketPriority = TicketPriority;
  
  activeInProcessCount = computed(() => {
    return this.tickets().filter(t => t.status === TicketStatus.IN_PROGRESS).length;
  });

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
    this.isClient.set(this.authService.getRole() === UserRole.CLIENT);
    this.isWorker.set(this.authService.getRole() === UserRole.WORKER);
    this.isModOrAdmin.set(this.authService.isModOrAdmin());
    this.isAdmin.set(this.authService.getRole() === UserRole.ADMIN);
  }

  setDefaultTab() {
    if (this.isClient()) this.activeTab.set('my-tickets');
    else if (this.isWorker()) this.activeTab.set('assigned');
    else if (this.isModOrAdmin()) this.activeTab.set('all');
  }

  setTab(tab: string) {
    this.activeTab.set(tab);
    this.currentPage.set(0);
    this.loadData();
  }

  loadData() {
    this.isLoading.set(true);
    const tab = this.activeTab();
    
    if (tab === 'my-tickets') {
      this.ticketService.getMyTickets(this.currentPage()).subscribe(this.handlePageResponse.bind(this));
    } else if (tab === 'assigned') {
      this.ticketService.getAssignedTickets(this.currentPage()).subscribe(this.handlePageResponse.bind(this));
    } else if (tab === 'all') {
      this.ticketService.getAllTickets(this.currentPage()).subscribe(this.handlePageResponse.bind(this));
    } else if (tab === 'pass-requests') {
      this.ticketService.getPendingPassRequests(this.currentPage()).subscribe({
        next: (data) => {
          this.passRequests.set(data.content);
          this.currentPage.set(data.number);
          this.totalPages.set(data.totalPages);
          this.isLoading.set(false);
        },
        error: () => this.isLoading.set(false)
      });
    }
  }

  handlePageResponse(data: any) {
    this.tickets.set(data.content);
    this.currentPage.set(data.number);
    this.totalPages.set(data.totalPages);
    this.isLoading.set(false);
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
      this.showCreateModal.set(false);
      this.loadData();
      this.newTicket = { title: '', description: '', priority: TicketPriority.MEDIUM, dueDate: '' };
      this.newTicketFile = null;
    });
  }

  searchWorkersOnEnter(event: any) {
    if (event.key === 'Enter') {
      this.ticketService.searchWorkers(this.workerSearchQuery()).subscribe(workers => {
        this.assignableWorkers.set(workers);
      });
    }
  }

  openAssignModal(ticketId: string) {
    this.selectedTicketId.set(ticketId);
    this.showAssignModal.set(true);
    this.workerSearchQuery.set('');
    this.assignableWorkers.set([]);
  }

  assignTicket() {
    const ticketId = this.selectedTicketId();
    const workerId = this.assignToWorkerId();
    if (ticketId && workerId) {
      this.ticketService.assignTicket(ticketId, workerId).subscribe({
        next: () => {
          this.showAssignModal.set(false);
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
    this.selectedTicketId.set(ticketId);
    this.workerRating.set(5);
    this.ratingFeedback.set('');
    this.showRateModal.set(true);
  }
  
  submitRateWorker() {
    const ticketId = this.selectedTicketId();
    if (ticketId) {
      this.ticketService.rateWorker(ticketId, this.workerRating(), this.ratingFeedback()).subscribe({
        next: () => {
          this.showRateModal.set(false);
          this.loadData();
        },
        error: (err) => alert(err.error?.error || 'Failed to rate worker')
      });
    }
  }

  openApproveModal(ticketId: string) {
    this.selectedTicketId.set(ticketId);
    this.showApproveModal.set(true);
    this.ticketRating.set(3);
  }

  approveTicket() {
    const ticketId = this.selectedTicketId();
    if (ticketId) {
      this.ticketService.approveTicket(ticketId, this.approvePriority(), this.ticketRating()).subscribe(() => {
        this.showApproveModal.set(false);
        this.loadData();
      });
    }
  }
  
  openRejectModal(ticketId: string) {
    this.selectedTicketId.set(ticketId);
    this.showRejectModal.set(true);
    this.ticketRating.set(3);
  }

  rejectTicket() {
    const ticketId = this.selectedTicketId();
    if (ticketId) {
      this.ticketService.rejectTicket(ticketId, this.ticketRating()).subscribe(() => {
        this.showRejectModal.set(false);
        this.loadData();
      });
    }
  }
  
  openCancelModal(ticketId: string) {
    this.selectedTicketId.set(ticketId);
    this.showCancelModal.set(true);
    this.ticketRating.set(3);
  }

  cancelTicket() {
    const ticketId = this.selectedTicketId();
    if (ticketId) {
      this.ticketService.cancelTicket(ticketId, this.ticketRating()).subscribe({
        next: () => {
          this.showCancelModal.set(false);
          this.loadData();
        },
        error: (err) => {
          alert(err.error?.error || 'Failed to cancel');
          this.showCancelModal.set(false);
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
    this.selectedTicketId.set(ticketId);
    this.showPassModal.set(true);
    this.passReason.set('');
  }

  requestPass() {
    const ticketId = this.selectedTicketId();
    if (ticketId) {
      this.ticketService.requestPass(ticketId, this.passReason()).subscribe({
        next: () => {
          this.showPassModal.set(false);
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
  
  // Signal setters
  setAssignWorker(val: string) { this.assignToWorkerId.set(val); }
  setApprovePriority(val: TicketPriority) { this.approvePriority.set(val); }
  setTicketRating(val: number) { this.ticketRating.set(Number(val)); }
  setWorkerRating(val: number) { this.workerRating.set(Number(val)); }
  setSearchQuery(val: string) { this.workerSearchQuery.set(val); }
  setPassReason(val: string) { this.passReason.set(val); }
  setRatingFeedback(val: string) { this.ratingFeedback.set(val); }
}
