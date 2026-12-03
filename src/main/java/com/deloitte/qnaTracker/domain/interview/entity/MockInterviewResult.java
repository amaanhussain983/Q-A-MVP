package com.deloitte.qnaTracker.domain.interview.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "mock_interview_results")
public class MockInterviewResult {
    @Id
    @Column(name = "mock_result_id", nullable = false)
    private UUID mockResultId;
    @Column(name = "user_id", nullable = false)
    private UUID userId;
    @Column(length = 50)
    private String designation;
    @Column(length = 100)
    private String domain;
    @Column(length = 100)
    private String account;
    @Column(precision = 5, scale = 2)
    private BigDecimal score;
    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "weak_areas", columnDefinition = "jsonb")
    private List<UUID> weakAreas;
    @Column(name = "ai_review_summary")
    private String aiReviewSummary;
    @Column(name = "taken_at")
    private LocalDateTime takenAt;

    public UUID getMockResultId() { return mockResultId; }
    public void setMockResultId(UUID mockResultId) { this.mockResultId = mockResultId; }
    public UUID getUserId() { return userId; }
    public void setUserId(UUID userId) { this.userId = userId; }
    public String getDesignation() { return designation; }
    public void setDesignation(String designation) { this.designation = designation; }
    public String getDomain() { return domain; }
    public void setDomain(String domain) { this.domain = domain; }
    public String getAccount() { return account; }
    public void setAccount(String account) { this.account = account; }
    public BigDecimal getScore() { return score; }
    public void setScore(BigDecimal score) { this.score = score; }
    public List<UUID> getWeakAreas() { return weakAreas; }
    public void setWeakAreas(List<UUID> weakAreas) { this.weakAreas = weakAreas; }
    public String getAiReviewSummary() { return aiReviewSummary; }
    public void setAiReviewSummary(String aiReviewSummary) { this.aiReviewSummary = aiReviewSummary; }
    public LocalDateTime getTakenAt() { return takenAt; }
    public void setTakenAt(LocalDateTime takenAt) { this.takenAt = takenAt; }
}
