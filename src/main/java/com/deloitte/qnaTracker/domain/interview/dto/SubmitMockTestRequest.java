package com.deloitte.qnaTracker.domain.interview.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;

import java.util.Map;
import java.util.UUID;

@Schema(description = "Filtered mock interview answers; repeated submissions are allowed")
public record SubmitMockTestRequest(String designation, String domain, String account,
                                    @NotNull Map<UUID, String> answers) {}
