package com.deloitte.qnaTracker.domain.interview.response;

import com.deloitte.qnaTracker.common.enums.ApprovalStatus;
import com.deloitte.qnaTracker.domain.interview.document.InterviewQuestion;
import io.swagger.v3.oas.annotations.media.Schema;

import java.util.UUID;

@Schema(description = "Question bank entry and its current review state")
public record InterviewQuestionResponse(UUID questionId, String question, String answer,
                                        String designation, String domain, String account,
                                        ApprovalStatus approvalStatus, String feedback) {
    public static InterviewQuestionResponse from(InterviewQuestion question) {
        return new InterviewQuestionResponse(question.getQuestionId(), question.getQuestion(),
                question.getAnswer(), question.getDesignation(), question.getDomain(), question.getAccount(),
                question.getApprovalStatus(), question.getFeedback());
    }
}
