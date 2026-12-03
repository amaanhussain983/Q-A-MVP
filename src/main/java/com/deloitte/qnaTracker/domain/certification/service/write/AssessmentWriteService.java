package com.deloitte.qnaTracker.domain.certification.service.write;

import com.deloitte.qnaTracker.common.exception.DuplicateResourceException;
import com.deloitte.qnaTracker.common.exception.ResourceNotFoundException;
import com.deloitte.qnaTracker.domain.certification.document.ModuleAssessment;
import com.deloitte.qnaTracker.domain.certification.dto.CreateAssessmentRequest;
import com.deloitte.qnaTracker.domain.certification.repository.mongo.CertificationModuleRepository;
import com.deloitte.qnaTracker.domain.certification.repository.mongo.ModuleAssessmentRepository;
import com.deloitte.qnaTracker.security.annotation.IsAdmin;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@IsAdmin
public class AssessmentWriteService {
    private final CertificationModuleRepository moduleRepository;
    private final ModuleAssessmentRepository assessmentRepository;

    public AssessmentWriteService(CertificationModuleRepository moduleRepository,
                                  ModuleAssessmentRepository assessmentRepository) {
        this.moduleRepository = moduleRepository;
        this.assessmentRepository = assessmentRepository;
    }

    public ModuleAssessment create(UUID moduleId, CreateAssessmentRequest request) {
        var module = moduleRepository.findById(moduleId)
                .orElseThrow(() -> new ResourceNotFoundException("Module not found"));
        if (assessmentRepository.findByModuleId(moduleId).isPresent()) {
            throw new DuplicateResourceException("An assessment already exists for this module");
        }
        ModuleAssessment assessment = new ModuleAssessment();
        assessment.setAssessmentId(UUID.randomUUID());
        assessment.setCertificationId(module.getCertificationId());
        assessment.setModuleId(moduleId);
        assessment.setTitle(request.title().trim());
        assessment.setPassingScore(request.passingScore());
        assessment.setQuestions(request.questions().stream().map(question ->
                new ModuleAssessment.Question(UUID.randomUUID(), question.text(), question.options(),
                        question.correctAnswer(), question.hint(), question.explanation())).toList());
        return assessmentRepository.save(assessment);
    }
}
