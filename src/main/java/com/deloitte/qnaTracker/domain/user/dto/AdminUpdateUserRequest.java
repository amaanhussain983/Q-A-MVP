package com.deloitte.qnaTracker.domain.user.dto;

import com.deloitte.qnaTracker.common.enums.Role;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

@Schema(description = "Profile fields editable only by administrators")
public record AdminUpdateUserRequest(
        @NotBlank @Size(max = 50) String employeeId,
        @NotBlank @Size(max = 100) String name,
        @NotBlank @Email @Size(max = 150) String email,
        @NotBlank @Size(max = 50) String designation,
        @Size(max = 100) String domain,
        @Size(max = 100) String account,
        @NotNull Role role) {}
