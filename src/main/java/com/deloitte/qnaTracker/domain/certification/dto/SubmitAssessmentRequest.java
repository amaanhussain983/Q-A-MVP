package com.deloitte.qnaTracker.domain.certification.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;

import java.util.Map;
import java.util.UUID;

@Schema(description = "Assessment submission keyed by question ID with selected answer values")
public record SubmitAssessmentRequest(@NotNull UUID assessmentId,
                                     @NotNull Map<UUID, String> answers) {}
