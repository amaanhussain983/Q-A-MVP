package com.deloitte.qnaTracker.domain.certification.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

@Schema(description = "Certification catalog item created by an administrator")
public record CreateCertificationRequest(@NotBlank @Size(max = 150) String name,
                                         @Size(max = 2000) String description,
                                         @Size(max = 100) String domain) {}
