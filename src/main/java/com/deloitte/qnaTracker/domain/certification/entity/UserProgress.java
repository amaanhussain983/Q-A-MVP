package com.deloitte.qnaTracker.domain.certification.entity;

import com.deloitte.qnaTracker.common.enums.CompletionStatus;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "user_progress", uniqueConstraints =
        @UniqueConstraint(name = "uq_user_progress_user_certification", columnNames = {"user_id", "certification_id"}))
public class UserProgress {
    @Id
    @Column(name = "progress_id", nullable = false)
    private UUID progressId;
    @Column(name = "user_id", nullable = false)
    private UUID userId;
    @Column(name = "certification_id", nullable = false)
    private UUID certificationId;
    @Enumerated(EnumType.STRING)
    @Column(name = "completion_status", nullable = false, length = 20)
    private CompletionStatus completionStatus;
    @Column(name = "start_date")
    private LocalDateTime startDate;
    @Column(name = "completion_date")
    private LocalDateTime completionDate;

    public UUID getProgressId() { return progressId; }
    public void setProgressId(UUID progressId) { this.progressId = progressId; }
    public UUID getUserId() { return userId; }
    public void setUserId(UUID userId) { this.userId = userId; }
    public UUID getCertificationId() { return certificationId; }
    public void setCertificationId(UUID certificationId) { this.certificationId = certificationId; }
    public CompletionStatus getCompletionStatus() { return completionStatus; }
    public void setCompletionStatus(CompletionStatus completionStatus) { this.completionStatus = completionStatus; }
    public LocalDateTime getStartDate() { return startDate; }
    public void setStartDate(LocalDateTime startDate) { this.startDate = startDate; }
    public LocalDateTime getCompletionDate() { return completionDate; }
    public void setCompletionDate(LocalDateTime completionDate) { this.completionDate = completionDate; }
}
