package com.deloitte.qnaTracker.domain.certification.response;

import io.swagger.v3.oas.annotations.media.Schema;
import java.util.UUID;

@Schema(description = "Answer feedback returns a hint when incorrect or a static explanation when correct")
public record QuestionFeedbackResponse(UUID questionId, boolean correct, String hint, String explanation) {}
