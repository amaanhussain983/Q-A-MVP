package com.deloitte.qnaTracker.domain.interview.service.write;

import com.deloitte.qnaTracker.common.exception.ResourceNotFoundException;
import com.deloitte.qnaTracker.domain.ai.service.AiTutorService;
import com.deloitte.qnaTracker.domain.interview.document.InterviewQuestion;
import com.deloitte.qnaTracker.domain.interview.dto.SubmitMockTestRequest;
import com.deloitte.qnaTracker.domain.interview.entity.MockInterviewResult;
import com.deloitte.qnaTracker.domain.interview.repository.jpa.MockInterviewResultRepository;
import com.deloitte.qnaTracker.domain.interview.response.MockScoreAnalysisResponse;
import com.deloitte.qnaTracker.domain.interview.service.read.InterviewQuestionReadService;
import com.deloitte.qnaTracker.domain.user.repository.jpa.UserRepository;
import com.deloitte.qnaTracker.security.annotation.IsEmployee;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@IsEmployee
public class MockResultMetricsWriteService {
    private final InterviewQuestionReadService questionReadService;
    private final MockInterviewResultRepository resultRepository;
    private final UserRepository userRepository;
    private final AiTutorService aiTutorService;

    public MockResultMetricsWriteService(InterviewQuestionReadService questionReadService,
                                         MockInterviewResultRepository resultRepository,
                                         UserRepository userRepository, AiTutorService aiTutorService) {
        this.questionReadService = questionReadService;
        this.resultRepository = resultRepository;
        this.userRepository = userRepository;
        this.aiTutorService = aiTutorService;
    }

    @Transactional
    public MockScoreAnalysisResponse submit(UUID userId, SubmitMockTestRequest request) {
        var user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        List<InterviewQuestion> selected = questionReadService.findApproved(
                        request.designation(), request.domain(), request.account()).stream()
                .filter(question -> request.answers().containsKey(question.getQuestionId())).toList();
        if (selected.isEmpty()) {
            throw new IllegalArgumentException("The submission must answer at least one approved question matching the filters");
        }

        List<UUID> weakAreas = selected.stream().filter(question -> {
            String answer = request.answers().get(question.getQuestionId());
            return answer == null || !question.getAnswer().trim().equalsIgnoreCase(answer.trim());
        }).map(InterviewQuestion::getQuestionId).toList();
        int correctCount = selected.size() - weakAreas.size();
        BigDecimal score = BigDecimal.valueOf(correctCount * 100.0 / selected.size())
                .setScale(2, RoundingMode.HALF_UP);
        String weakContext = selected.stream().filter(question -> weakAreas.contains(question.getQuestionId()))
                .map(InterviewQuestion::getQuestion).reduce((left, right) -> left + "; " + right).orElse("None");
        String review = aiTutorService.explain("Review my mock interview performance and suggest study priorities.",
                "Weak interview areas: " + weakContext + ". Score: " + score + "%", null).explanation();

        MockInterviewResult result = new MockInterviewResult();
        result.setMockResultId(UUID.randomUUID());
        result.setUserId(userId);
        result.setDesignation(user.getDesignation());
        result.setDomain(user.getDomain());
        result.setAccount(user.getAccount());
        result.setScore(score);
        result.setWeakAreas(weakAreas);
        result.setAiReviewSummary(review);
        result.setTakenAt(LocalDateTime.now());
        resultRepository.save(result);
        return new MockScoreAnalysisResponse(result.getMockResultId(), score, weakAreas, review, result.getTakenAt());
    }
}
