package com.deloitte.qnaTracker.domain.certification.service.write;

import com.deloitte.qnaTracker.common.enums.CompletionStatus;
import com.deloitte.qnaTracker.common.exception.DuplicateResourceException;
import com.deloitte.qnaTracker.domain.certification.entity.UserProgress;
import com.deloitte.qnaTracker.domain.certification.repository.jpa.UserProgressRepository;
import com.deloitte.qnaTracker.domain.certification.repository.mongo.CertificationRepository;
import com.deloitte.qnaTracker.security.annotation.IsEmployee;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
@IsEmployee
public class EnrollmentWriteService {
    private final CertificationRepository certificationRepository;
    private final UserProgressRepository progressRepository;

    public EnrollmentWriteService(CertificationRepository certificationRepository,
                                  UserProgressRepository progressRepository) {
        this.certificationRepository = certificationRepository;
        this.progressRepository = progressRepository;
    }

    @Transactional
    public UserProgress enroll(UUID userId, UUID certificationId) {
        certificationRepository.findById(certificationId)
                .orElseThrow(() -> new com.deloitte.qnaTracker.common.exception.ResourceNotFoundException(
                        "Certification not found"));
        if (progressRepository.findByUserIdAndCertificationId(userId, certificationId).isPresent()) {
            throw new DuplicateResourceException("Already enrolled in this certification");
        }
        UserProgress progress = new UserProgress();
        progress.setProgressId(UUID.randomUUID());
        progress.setUserId(userId);
        progress.setCertificationId(certificationId);
        progress.setCompletionStatus(CompletionStatus.NOT_STARTED);
        progress.setStartDate(LocalDateTime.now());
        return progressRepository.save(progress);
    }
}
