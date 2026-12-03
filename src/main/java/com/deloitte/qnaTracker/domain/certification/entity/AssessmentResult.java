package com.deloitte.qnaTracker.domain.certification.entity;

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
@Table(name = "assessment_results")
public class AssessmentResult {
    @Id
    @Column(name = "result_id", nullable = false)
    private UUID resultId;
    @Column(name = "user_id", nullable = false)
    private UUID userId;
    @Column(name = "certification_id", nullable = false)
    private UUID certificationId;
    @Column(name = "module_id")
    private UUID moduleId;
    @Column(name = "assessment_id")
    private UUID assessmentId;
    @Column(name = "is_full_cert_mock", nullable = false)
    private boolean fullCertMock;
    @Column(precision = 5, scale = 2)
    private BigDecimal score;
    private Boolean passed;
    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "weak_areas", columnDefinition = "jsonb")
    private List<UUID> weakAreas;
    @Column(name = "attempt_no")
    private Integer attemptNo;
    @Column(name = "taken_at")
    private LocalDateTime takenAt;

    public UUID getResultId() { return resultId; }
    public void setResultId(UUID resultId) { this.resultId = resultId; }
    public UUID getUserId() { return userId; }
    public void setUserId(UUID userId) { this.userId = userId; }
    public UUID getCertificationId() { return certificationId; }
    public void setCertificationId(UUID certificationId) { this.certificationId = certificationId; }
    public UUID getModuleId() { return moduleId; }
    public void setModuleId(UUID moduleId) { this.moduleId = moduleId; }
    public UUID getAssessmentId() { return assessmentId; }
    public void setAssessmentId(UUID assessmentId) { this.assessmentId = assessmentId; }
    public boolean isFullCertMock() { return fullCertMock; }
    public void setFullCertMock(boolean fullCertMock) { this.fullCertMock = fullCertMock; }
    public BigDecimal getScore() { return score; }
    public void setScore(BigDecimal score) { this.score = score; }
    public Boolean getPassed() { return passed; }
    public void setPassed(Boolean passed) { this.passed = passed; }
    public List<UUID> getWeakAreas() { return weakAreas; }
    public void setWeakAreas(List<UUID> weakAreas) { this.weakAreas = weakAreas; }
    public Integer getAttemptNo() { return attemptNo; }
    public void setAttemptNo(Integer attemptNo) { this.attemptNo = attemptNo; }
    public LocalDateTime getTakenAt() { return takenAt; }
    public void setTakenAt(LocalDateTime takenAt) { this.takenAt = takenAt; }
}
