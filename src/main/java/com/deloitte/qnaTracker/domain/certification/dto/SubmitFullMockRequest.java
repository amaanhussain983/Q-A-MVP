package com.deloitte.qnaTracker.domain.certification.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;

import java.util.Map;
import java.util.UUID;

@Schema(description = "Full-certification mock submission keyed by question ID")
public record SubmitFullMockRequest(@NotNull Map<UUID, String> answers) {}
