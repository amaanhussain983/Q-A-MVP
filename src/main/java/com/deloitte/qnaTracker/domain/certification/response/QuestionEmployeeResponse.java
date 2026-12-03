package com.deloitte.qnaTracker.domain.certification.response;

import com.deloitte.qnaTracker.domain.certification.document.ModuleAssessment;
import io.swagger.v3.oas.annotations.media.Schema;

import java.util.List;
import java.util.UUID;

@Schema(description = "Employee-safe question that excludes the correct answer and explanation")
public record QuestionEmployeeResponse(UUID questionId, String text, List<String> options) {
    public static QuestionEmployeeResponse from(ModuleAssessment.Question question) {
        return new QuestionEmployeeResponse(question.questionId(), question.text(), question.options());
    }
}
