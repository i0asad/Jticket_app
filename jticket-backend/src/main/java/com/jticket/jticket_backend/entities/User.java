package com.jticket.jticket_backend.entities;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private java.util.UUID id;

    @Column(nullable = false, unique = true, length = 50)
    private String username;

    @Column(nullable = false, unique = true, length = 100)
    private String email;

    @Column(nullable = false)
    private String password;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private UserRole role = UserRole.CLIENT;

    @Column(nullable = false)
    private boolean banned = false;

    // Credibility tracking fields — only meaningful for WORKER role
    @Column(nullable = false)
    private int credibilityScore = 100;

    @Column(nullable = false)
    private int onTimeCompletions = 0;

    @Column(nullable = false)
    private int passedTickets = 0;

    @Column(nullable = false)
    private int lateCompletions = 0;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt = Instant.now();

    public User() {
    }

    public User(String username, String email, String password) {
        this.username = username;
        this.email = email;
        this.password = password;
    }

    // Getters and setters

    public java.util.UUID getId() {
        return id;
    }

    public void setId(java.util.UUID id) {
        this.id = id;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public UserRole getRole() {
        return role;
    }

    public void setRole(UserRole role) {
        this.role = role;
    }

    public boolean isBanned() {
        return banned;
    }

    public void setBanned(boolean banned) {
        this.banned = banned;
    }

    public int getCredibilityScore() {
        return credibilityScore;
    }

    public void setCredibilityScore(int credibilityScore) {
        this.credibilityScore = credibilityScore;
    }

    public int getOnTimeCompletions() {
        return onTimeCompletions;
    }

    public void setOnTimeCompletions(int onTimeCompletions) {
        this.onTimeCompletions = onTimeCompletions;
    }

    public int getPassedTickets() {
        return passedTickets;
    }

    public void setPassedTickets(int passedTickets) {
        this.passedTickets = passedTickets;
    }

    public int getLateCompletions() {
        return lateCompletions;
    }

    public void setLateCompletions(int lateCompletions) {
        this.lateCompletions = lateCompletions;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Instant createdAt) {
        this.createdAt = createdAt;
    }
}
