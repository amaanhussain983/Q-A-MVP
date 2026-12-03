package com.deloitte.qnaTracker.domain.certification.service.read;

import com.deloitte.qnaTracker.domain.certification.entity.AssessmentResult;
import com.deloitte.qnaTracker.domain.certification.repository.jpa.AssessmentResultRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class TestResultReadService {
    private final AssessmentResultRepository resultRepository;

    public TestResultReadService(AssessmentResultRepository resultRepository) {
        this.resultRepository = resultRepository;
    }

    public List<AssessmentResult> list(UUID userId, UUID certificationId) {
        return resultRepository.findAllByUserIdAndCertificationIdOrderByTakenAtDesc(userId, certificationId);
    }
}
