package com.jticket.jticket_backend.dto;

import com.jticket.jticket_backend.entities.Ticket;
import com.jticket.jticket_backend.entities.TicketPriority;
import com.jticket.jticket_backend.entities.TicketStatus;
import com.jticket.jticket_backend.entities.UserRole;

import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

public class TicketResponse {
    private UUID id;
    private String title;
    private String description;
    private TicketStatus status;
    private TicketPriority priority;
    private UUID createdById;
    private UUID assignedToId;
    private UUID reviewedById;
    private UUID assignedById;
    private UUID rejectedById;
    private Integer ticketRating;
    private Integer workerRating;
    private String ratingFeedback;
    private String imageUrl;
    private LocalDate dueDate;
    private Instant createdAt;
    private Instant updatedAt;
    private Instant assignedAt;
    private Instant completedAt;

    public TicketResponse() {}

    public static TicketResponse fromTicket(Ticket ticket, UUID callerId, UserRole callerRole) {
        TicketResponse resp = new TicketResponse();
        resp.id = ticket.getId();
        resp.title = ticket.getTitle();
        resp.description = ticket.getDescription();
        resp.status = ticket.getStatus();
        resp.priority = ticket.getPriority();
        resp.createdById = ticket.getCreatedById();
        resp.assignedToId = ticket.getAssignedToId();
        resp.reviewedById = ticket.getReviewedById();
        resp.assignedById = ticket.getAssignedById();
        resp.rejectedById = ticket.getRejectedById();
        resp.imageUrl = ticket.getImageUrl();
        resp.dueDate = ticket.getDueDate();
        resp.createdAt = ticket.getCreatedAt();
        resp.updatedAt = ticket.getUpdatedAt();
        resp.assignedAt = ticket.getAssignedAt();
        resp.completedAt = ticket.getCompletedAt();

        // Users shouldn't be able to see the request ratings of their requests
        if (callerRole != UserRole.ADMIN && callerId != null && callerId.equals(ticket.getCreatedById())) {
            resp.ticketRating = null;
        } else {
            resp.ticketRating = ticket.getTicketRating();
        }

        // Workers and mods shouldn't be able to see the work ratings by the user to prevent friction
        if (callerRole == UserRole.WORKER || callerRole == UserRole.MOD) {
            resp.workerRating = null;
            resp.ratingFeedback = null;
        } else {
            resp.workerRating = ticket.getWorkerRating();
            resp.ratingFeedback = ticket.getRatingFeedback();
        }

        return resp;
    }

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
