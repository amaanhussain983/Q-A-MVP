package com.deloitte.qnaTracker.domain.user.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

@Schema(description = "Password reset for the authenticated user")
public record ResetPasswordRequest(@NotBlank String currentPassword,
                                   @NotBlank @Size(min = 12, max = 72) String newPassword) {}
