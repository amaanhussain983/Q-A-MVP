package com.deloitte.qnaTracker.domain.ai.response;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "AI tutor explanation with indication of live-provider or deterministic generation")
public record AiExplanationResponse(String explanation, boolean generatedByAi) {}
