package com.deloitte.qnaTracker.domain.interview.service.write;

import com.deloitte.qnaTracker.common.enums.ApprovalStatus;
import com.deloitte.qnaTracker.common.exception.ResourceNotFoundException;
import com.deloitte.qnaTracker.domain.interview.document.InterviewQuestion;
import com.deloitte.qnaTracker.domain.interview.dto.QuestionApprovalRequest;
import com.deloitte.qnaTracker.domain.interview.repository.mongo.InterviewQuestionRepository;
import com.deloitte.qnaTracker.security.annotation.IsAdmin;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.UUID;

@Service
@IsAdmin
public class QuestionApprovalWriteService {
    private final InterviewQuestionRepository questionRepository;

    public QuestionApprovalWriteService(InterviewQuestionRepository questionRepository) {
        this.questionRepository = questionRepository;
    }

    public InterviewQuestion review(UUID questionId, UUID reviewerId, QuestionApprovalRequest request) {
        if (request.approvalStatus() == ApprovalStatus.PENDING) {
            throw new IllegalArgumentException("Review status must be APPROVED or REJECTED");
        }
        InterviewQuestion question = questionRepository.findById(questionId)
                .orElseThrow(() -> new ResourceNotFoundException("Interview question not found"));
        if (question.getApprovalStatus() != ApprovalStatus.PENDING) {
            throw new IllegalArgumentException("Only pending questions can be reviewed");
        }
        question.setApprovalStatus(request.approvalStatus());
        question.setFeedback(request.feedback());
        question.setReviewedBy(reviewerId);
        question.setReviewedAt(Instant.now());
        return questionRepository.save(question);
    }
}
