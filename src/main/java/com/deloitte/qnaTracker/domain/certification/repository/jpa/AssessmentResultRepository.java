package com.deloitte.qnaTracker.domain.certification.repository.jpa;

import com.deloitte.qnaTracker.domain.certification.entity.AssessmentResult;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface AssessmentResultRepository extends JpaRepository<AssessmentResult, UUID> {
    long countByUserIdAndModuleId(UUID userId, UUID moduleId);
    long countByUserIdAndCertificationIdAndFullCertMockTrue(UUID userId, UUID certificationId);
    List<AssessmentResult> findAllByUserIdAndCertificationIdOrderByTakenAtDesc(UUID userId, UUID certificationId);
    List<AssessmentResult> findAllByUserIdOrderByTakenAtDesc(UUID userId);
    long countByUserIdAndCertificationIdAndPassedTrue(UUID userId, UUID certificationId);
}
