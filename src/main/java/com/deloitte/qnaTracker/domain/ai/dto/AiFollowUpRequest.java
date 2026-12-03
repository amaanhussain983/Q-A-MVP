package com.deloitte.qnaTracker.domain.ai.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

@Schema(description = "Question for the AI tutor and optional context for a follow-up")
public record AiFollowUpRequest(@NotBlank @Size(max = 4000) String question,
                                @Size(max = 8000) String context,
                                @Size(max = 8000) String previousExplanation) {}
