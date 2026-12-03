package com.deloitte.qnaTracker.domain.certification.service.write;

import com.deloitte.qnaTracker.common.enums.CompletionStatus;
import com.deloitte.qnaTracker.common.exception.ModuleLockedException;
import com.deloitte.qnaTracker.common.exception.ResourceNotFoundException;
import com.deloitte.qnaTracker.domain.certification.document.Certification;
import com.deloitte.qnaTracker.domain.certification.document.ModuleAssessment;
import com.deloitte.qnaTracker.domain.certification.dto.SubmitAssessmentRequest;
import com.deloitte.qnaTracker.domain.certification.entity.AssessmentResult;
import com.deloitte.qnaTracker.domain.certification.entity.UserProgress;
import com.deloitte.qnaTracker.domain.certification.repository.jpa.AssessmentResultRepository;
import com.deloitte.qnaTracker.domain.certification.repository.jpa.UserProgressRepository;
import com.deloitte.qnaTracker.domain.certification.repository.mongo.CertificationRepository;
import com.deloitte.qnaTracker.domain.certification.repository.mongo.ModuleAssessmentRepository;
import com.deloitte.qnaTracker.domain.certification.response.QuestionFeedbackResponse;
import com.deloitte.qnaTracker.domain.certification.response.TestResultResponse;
import com.deloitte.qnaTracker.domain.user.entity.User;
import com.deloitte.qnaTracker.domain.user.repository.jpa.UserRepository;
import com.deloitte.qnaTracker.security.annotation.IsEmployee;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
@IsEmployee
public class TestResultMetricsWriteService {
    private final UserRepository userRepository;
    private final UserProgressRepository progressRepository;
    private final AssessmentResultRepository resultRepository;
    private final CertificationRepository certificationRepository;
    private final ModuleAssessmentRepository assessmentRepository;
    private final SequentialUnlockingService unlockingService;

    public TestResultMetricsWriteService(UserRepository userRepository,
                                         UserProgressRepository progressRepository,
                                         AssessmentResultRepository resultRepository,
                                         CertificationRepository certificationRepository,
                                         ModuleAssessmentRepository assessmentRepository,
                                         SequentialUnlockingService unlockingService) {
        this.userRepository = userRepository;
        this.progressRepository = progressRepository;
        this.resultRepository = resultRepository;
        this.certificationRepository = certificationRepository;
        this.assessmentRepository = assessmentRepository;
        this.unlockingService = unlockingService;
    }

    @Transactional
    public TestResultResponse submitModule(UUID userId, UUID certificationId, UUID moduleId,
                                           SubmitAssessmentRequest request) {
        unlockingService.ensureModuleUnlocked(userId, certificationId, moduleId);
        ModuleAssessment assessment = assessmentRepository.findById(request.assessmentId())
                .filter(candidate -> candidate.getCertificationId().equals(certificationId)
                        && candidate.getModuleId().equals(moduleId))
                .orElseThrow(() -> new ResourceNotFoundException("Assessment not found for this module"));
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        UserProgress progress = progressRepository.findByUserIdAndCertificationId(userId, certificationId)
                .orElseThrow(() -> new ModuleLockedException("Enroll in the certification before submitting tests"));
        Certification certification = certificationRepository.findById(certificationId)
                .orElseThrow(() -> new ResourceNotFoundException("Certification not found"));

        Evaluation evaluation = evaluate(assessment.getQuestions(), request.answers());
        int attemptNo = Math.toIntExact(resultRepository.countByUserIdAndModuleId(userId, moduleId) + 1);
        AssessmentResult result = persistResult(userId, certificationId, moduleId, assessment.getAssessmentId(),
                false, evaluation, attemptNo, assessment.getPassingScore());
        if (Boolean.TRUE.equals(result.getPassed())) {
            unlockingService.recordModulePassed(user, progress, certification, moduleId);
        }
        return new TestResultResponse(result.getResultId(), certificationId, moduleId, result.getScore(),
                Boolean.TRUE.equals(result.getPassed()), attemptNo, evaluation.feedback());
    }

    @Transactional
    public TestResultResponse submitFullMock(UUID userId, UUID certificationId, Map<UUID, String> answers) {
        UserProgress progress = progressRepository.findByUserIdAndCertificationId(userId, certificationId)
                .orElseThrow(() -> new ModuleLockedException("Enroll in the certification before taking the full mock"));
        if (progress.getCompletionStatus() != CompletionStatus.COMPLETED) {
            throw new ModuleLockedException("Complete all certification modules before taking the full mock");
        }
        List<ModuleAssessment> assessments = assessmentRepository.findAllByCertificationId(certificationId);
        List<ModuleAssessment.Question> questions = assessments.stream()
                .flatMap(assessment -> assessment.getQuestions().stream()).toList();
        if (questions.isEmpty()) throw new ResourceNotFoundException("No questions are available for this certification");
        double passingScore = assessments.stream().mapToDouble(ModuleAssessment::getPassingScore).average().orElse(0);
        Evaluation evaluation = evaluate(questions, answers);
        int attemptNo = Math.toIntExact(
                resultRepository.countByUserIdAndCertificationIdAndFullCertMockTrue(userId, certificationId) + 1);
        AssessmentResult result = persistResult(userId, certificationId, null, null, true,
                evaluation, attemptNo, passingScore);
        return new TestResultResponse(result.getResultId(), certificationId, null, result.getScore(),
                Boolean.TRUE.equals(result.getPassed()), attemptNo, evaluation.feedback());
    }

    private AssessmentResult persistResult(UUID userId, UUID certificationId, UUID moduleId, UUID assessmentId,
                                           boolean fullMock, Evaluation evaluation, int attemptNo,
                                           double passingScore) {
        AssessmentResult result = new AssessmentResult();
        result.setResultId(UUID.randomUUID());
        result.setUserId(userId);
        result.setCertificationId(certificationId);
        result.setModuleId(moduleId);
        result.setAssessmentId(assessmentId);
        result.setFullCertMock(fullMock);
        result.setScore(evaluation.score());
        result.setPassed(evaluation.score().doubleValue() >= passingScore);
        result.setWeakAreas(evaluation.weakAreas());
        result.setAttemptNo(attemptNo);
        result.setTakenAt(LocalDateTime.now());
        return resultRepository.save(result);
    }

    private Evaluation evaluate(List<ModuleAssessment.Question> questions, Map<UUID, String> answers) {
        List<QuestionFeedbackResponse> feedback = new ArrayList<>();
        List<UUID> weakAreas = new ArrayList<>();
        int correctCount = 0;
        for (ModuleAssessment.Question question : questions) {
            boolean correct = answers != null && answers.get(question.questionId()) != null
                    && question.correctAnswer().trim().equalsIgnoreCase(
                    answers.get(question.questionId()).trim());
            if (correct) correctCount++;
            else weakAreas.add(question.questionId());
            feedback.add(new QuestionFeedbackResponse(question.questionId(), correct,
                    correct ? null : question.hint(), correct ? question.explanation() : null));
        }
        BigDecimal score = BigDecimal.valueOf(correctCount * 100.0 / questions.size())
                .setScale(2, RoundingMode.HALF_UP);
        return new Evaluation(score, feedback, weakAreas);
    }

    private record Evaluation(BigDecimal score, List<QuestionFeedbackResponse> feedback, List<UUID> weakAreas) {}
}
