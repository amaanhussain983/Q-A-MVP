package com.deloitte.qnaTracker.domain.interview.service.write;

import com.deloitte.qnaTracker.common.exception.ResourceNotFoundException;
import com.deloitte.qnaTracker.domain.interview.document.InterviewQuestion;
import com.deloitte.qnaTracker.domain.interview.dto.ContributeQuestionRequest;
import com.deloitte.qnaTracker.domain.interview.repository.mongo.InterviewQuestionRepository;
import com.deloitte.qnaTracker.domain.user.repository.jpa.UserRepository;
import com.deloitte.qnaTracker.security.annotation.IsEmployee;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.Arrays;
import java.util.LinkedHashSet;
import java.util.UUID;

@Service
@IsEmployee
public class InterviewQuestionWriteService {
    private final InterviewQuestionRepository questionRepository;
    private final UserRepository userRepository;

    public InterviewQuestionWriteService(InterviewQuestionRepository questionRepository, UserRepository userRepository) {
        this.questionRepository = questionRepository;
        this.userRepository = userRepository;
    }

    public InterviewQuestion contribute(UUID userId, ContributeQuestionRequest request) {
        InterviewQuestion question = new InterviewQuestion();
        question.setQuestionId(UUID.randomUUID());
        question.setQuestion(request.question().trim());
        question.setAnswer(request.answer().trim());
        question.setDesignation(request.designation().trim());
        question.setDomain(request.domain());
        question.setAccount(request.account());
        question.setApprovalStatus(com.deloitte.qnaTracker.common.enums.ApprovalStatus.PENDING);
        question.setContributorId(userId);
        question.setCreatedAt(Instant.now());
        return questionRepository.save(question);
    }

    @Transactional
    public void markCompleted(UUID userId, UUID questionId) {
        questionRepository.findById(questionId)
                .filter(question -> question.getApprovalStatus()
                        == com.deloitte.qnaTracker.common.enums.ApprovalStatus.APPROVED)
                .orElseThrow(() -> new ResourceNotFoundException("Approved interview question not found"));
        var user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        LinkedHashSet<UUID> completed = new LinkedHashSet<>(Arrays.asList(user.getCompletedQuestionIds()));
        completed.add(questionId);
        user.setCompletedQuestionIds(completed.toArray(UUID[]::new));
        userRepository.save(user);
    }
}
