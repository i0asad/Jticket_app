package com.jticket.jticket_backend.entities;

import jakarta.persistence.*;
import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "tickets")
public class Ticket {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false, length = 200)
    private String title;

    @Column(nullable = false, length = 2000)
    private String description;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TicketStatus status = TicketStatus.PENDING;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TicketPriority priority = TicketPriority.MEDIUM;

    @Column(name = "created_by_id", nullable = false)
    private UUID createdById;

    @Column(name = "assigned_to_id")
    private UUID assignedToId;

    @Column(name = "reviewed_by_id")
    private UUID reviewedById;

    @Column(name = "assigned_by_id")
    private UUID assignedById;

    @Column(name = "rejected_by_id")
    private UUID rejectedById;

    @Column(name = "ticket_rating")
    private Integer ticketRating;

    @Column(name = "worker_rating")
    private Integer workerRating;

    @Column(name = "rating_feedback", length = 1000)
    private String ratingFeedback;

    @Column(name = "image_url")
    private String imageUrl;

    @Column(name = "due_date")
    private LocalDate dueDate;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt = Instant.now();

    @Column(name = "updated_at")
    private Instant updatedAt = Instant.now();

    @Column(name = "assigned_at")
    private Instant assignedAt;

    @Column(name = "completed_at")
    private Instant completedAt;

    public Ticket() {
    }

    public Ticket(String title, String description, TicketPriority priority, UUID createdById) {
        this.title = title;
        this.description = description;
        this.priority = priority;
        this.createdById = createdById;
    }

    // Getters and setters

    public UUID getId() {
        return id;
    }

    public void setId(UUID id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public TicketStatus getStatus() {
        return status;
    }

    public void setStatus(TicketStatus status) {
        this.status = status;
        this.updatedAt = Instant.now();
    }

    public TicketPriority getPriority() {
        return priority;
    }

    public void setPriority(TicketPriority priority) {
        this.priority = priority;
    }

    public UUID getCreatedById() {
        return createdById;
    }

    public void setCreatedById(UUID createdById) {
        this.createdById = createdById;
    }

    public UUID getAssignedToId() {
        return assignedToId;
    }

    public void setAssignedToId(UUID assignedToId) {
        this.assignedToId = assignedToId;
    }

    public UUID getReviewedById() {
        return reviewedById;
    }

    public void setReviewedById(UUID reviewedById) {
        this.reviewedById = reviewedById;
    }

    public UUID getAssignedById() {
        return assignedById;
    }

    public void setAssignedById(UUID assignedById) {
        this.assignedById = assignedById;
    }

    public UUID getRejectedById() {
        return rejectedById;
    }

    public void setRejectedById(UUID rejectedById) {
        this.rejectedById = rejectedById;
    }

    public Integer getTicketRating() {
        return ticketRating;
    }

    public void setTicketRating(Integer ticketRating) {
        this.ticketRating = ticketRating;
    }

    public Integer getWorkerRating() {
        return workerRating;
    }

    public void setWorkerRating(Integer workerRating) {
        this.workerRating = workerRating;
    }

    public String getRatingFeedback() {
        return ratingFeedback;
    }

    public void setRatingFeedback(String ratingFeedback) {
        this.ratingFeedback = ratingFeedback;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public LocalDate getDueDate() {
        return dueDate;
    }

    public void setDueDate(LocalDate dueDate) {
        this.dueDate = dueDate;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Instant createdAt) {
        this.createdAt = createdAt;
    }

    public Instant getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(Instant updatedAt) {
        this.updatedAt = updatedAt;
    }

    public Instant getAssignedAt() {
        return assignedAt;
    }

    public void setAssignedAt(Instant assignedAt) {
        this.assignedAt = assignedAt;
    }

    public Instant getCompletedAt() {
        return completedAt;
    }

    public void setCompletedAt(Instant completedAt) {
        this.completedAt = completedAt;
    }
}
