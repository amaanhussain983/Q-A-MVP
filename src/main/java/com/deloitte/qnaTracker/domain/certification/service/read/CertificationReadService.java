package com.deloitte.qnaTracker.domain.certification.service.read;

import com.deloitte.qnaTracker.common.enums.CompletionStatus;
import com.deloitte.qnaTracker.common.exception.ResourceNotFoundException;
import com.deloitte.qnaTracker.domain.certification.document.Certification;
import com.deloitte.qnaTracker.domain.certification.repository.jpa.UserProgressRepository;
import com.deloitte.qnaTracker.domain.certification.repository.mongo.CertificationRepository;
import com.deloitte.qnaTracker.domain.certification.response.CertificationSummaryResponse;
import com.deloitte.qnaTracker.domain.user.service.read.UserReadService;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;
import java.util.UUID;

@Service
public class CertificationReadService {
    private final CertificationRepository certificationRepository;
    private final UserProgressRepository progressRepository;
    private final UserReadService userReadService;

    public CertificationReadService(CertificationRepository certificationRepository,
                                    UserProgressRepository progressRepository,
                                    UserReadService userReadService) {
        this.certificationRepository = certificationRepository;
        this.progressRepository = progressRepository;
        this.userReadService = userReadService;
    }

    public List<CertificationSummaryResponse> list(UUID userId) {
        var user = userReadService.get(userId);
        return certificationRepository.findAll().stream()
                .map(certification -> {
                    long completed = certification.getModuleIds().stream()
                            .filter(id -> Arrays.asList(user.getCompletedModuleIds()).contains(id)).count();
                    CompletionStatus status = progressRepository.findByUserIdAndCertificationId(
                                    userId, certification.getCertificationId())
                            .map(progress -> progress.getCompletionStatus())
                            .orElse(CompletionStatus.NOT_STARTED);
                    return CertificationSummaryResponse.from(certification, (int) completed, status);
                }).toList();
    }

    public Certification get(UUID certificationId) {
        return certificationRepository.findById(certificationId)
                .orElseThrow(() -> new ResourceNotFoundException("Certification not found"));
    }
}
