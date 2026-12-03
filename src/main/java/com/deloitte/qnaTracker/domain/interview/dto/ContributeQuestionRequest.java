package com.deloitte.qnaTracker.domain.interview.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

@Schema(description = "Employee contribution saved as a pending question")
public record ContributeQuestionRequest(@NotBlank @Size(max = 4000) String question,
                                        @NotBlank @Size(max = 8000) String answer,
                                        @NotBlank @Size(max = 50) String designation,
                                        @Size(max = 100) String domain,
                                        @Size(max = 100) String account) {}
