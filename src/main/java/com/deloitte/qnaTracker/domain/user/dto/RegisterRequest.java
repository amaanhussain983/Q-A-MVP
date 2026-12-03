package com.deloitte.qnaTracker.domain.user.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

@Schema(description = "Self-signup request; role is always assigned as EMPLOYEE")
public record RegisterRequest(
        @NotBlank @Size(max = 50) String employeeId,
        @NotBlank @Size(max = 100) String name,
        @NotBlank @Email @Size(max = 150) String email,
        @NotBlank @Size(min = 12, max = 72) String password,
        @NotBlank @Size(max = 50) String designation,
        @Size(max = 100) String domain,
        @Size(max = 100) String account) {}
