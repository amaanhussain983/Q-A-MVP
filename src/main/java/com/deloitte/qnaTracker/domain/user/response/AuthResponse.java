package com.deloitte.qnaTracker.domain.user.response;

import com.deloitte.qnaTracker.common.enums.Role;
import io.swagger.v3.oas.annotations.media.Schema;

import java.util.UUID;

@Schema(description = "Bearer token and authenticated account identity")
public record AuthResponse(String accessToken, String tokenType, UUID userId, String email, Role role) {}
