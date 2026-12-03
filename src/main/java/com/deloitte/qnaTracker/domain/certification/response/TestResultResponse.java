package com.deloitte.qnaTracker.domain.certification.response;

import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Schema(description = "Assessment score, pass decision, attempt number and per-question feedback")
public record TestResultResponse(UUID resultId, UUID certificationId, UUID moduleId,
                                 BigDecimal score, boolean passed, int attemptNo,
                                 List<QuestionFeedbackResponse> feedback) {}
