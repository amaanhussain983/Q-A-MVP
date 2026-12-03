package com.deloitte.qnaTracker.domain.certification.service.read;

import com.deloitte.qnaTracker.common.exception.ResourceNotFoundException;
import com.deloitte.qnaTracker.domain.certification.document.ModuleAssessment;
import com.deloitte.qnaTracker.domain.certification.repository.mongo.ModuleAssessmentRepository;
import com.deloitte.qnaTracker.domain.certification.repository.jpa.UserProgressRepository;
import com.deloitte.qnaTracker.domain.certification.response.QuestionEmployeeResponse;
import com.deloitte.qnaTracker.domain.certification.service.write.SequentialUnlockingService;
import com.deloitte.qnaTracker.common.enums.CompletionStatus;
import com.deloitte.qnaTracker.common.exception.ModuleLockedException;
import com.deloitte.qnaTracker.security.annotation.IsEmployee;
import com.deloitte.qnaTracker.domain.certification.document.Certification;
import com.deloitte.qnaTracker.domain.certification.repository.mongo.CertificationRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class QuestionReadService {
    private final ModuleAssessmentRepository assessmentRepository;
    private final SequentialUnlockingService unlockingService;
    private final CertificationRepository certificationRepository;
    private final UserProgressRepository progressRepository;

    public QuestionReadService(ModuleAssessmentRepository assessmentRepository,
                               SequentialUnlockingService unlockingService,
                               CertificationRepository certificationRepository,
                               UserProgressRepository progressRepository) {
        this.assessmentRepository = assessmentRepository;
        this.unlockingService = unlockingService;
        this.certificationRepository = certificationRepository;
        this.progressRepository = progressRepository;
    }

    public List<QuestionEmployeeResponse> getModuleQuestions(UUID userId, UUID certificationId, UUID moduleId) {
        unlockingService.ensureModuleUnlocked(userId, certificationId, moduleId);
        ModuleAssessment assessment = assessmentRepository.findByModuleId(moduleId)
                .orElseThrow(() -> new ResourceNotFoundException("Module assessment not found"));
        return assessment.getQuestions().stream().map(QuestionEmployeeResponse::from).toList();
    }

    @IsEmployee
    public List<QuestionEmployeeResponse> getFullMockQuestions(UUID userId, UUID certificationId) {
        var progress = progressRepository.findByUserIdAndCertificationId(userId, certificationId)
                .orElseThrow(() -> new ModuleLockedException("Enroll in the certification before taking the full mock"));
        if (progress.getCompletionStatus() != CompletionStatus.COMPLETED) {
            throw new ModuleLockedException("Complete all certification modules before taking the full mock");
        }
        Certification certification = certificationRepository.findById(certificationId)
                .orElseThrow(() -> new ResourceNotFoundException("Certification not found"));
        return assessmentRepository.findAllByCertificationId(certificationId).stream()
                .filter(assessment -> certification.getModuleIds().contains(assessment.getModuleId()))
                .flatMap(assessment -> assessment.getQuestions().stream())
                .map(QuestionEmployeeResponse::from).toList();
    }
}
