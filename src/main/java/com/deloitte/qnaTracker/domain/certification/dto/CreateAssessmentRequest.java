package com.deloitte.qnaTracker.domain.certification.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.util.List;

@Schema(description = "Assessment authoring request; requires at least five questions")
public record CreateAssessmentRequest(@NotBlank String title,
                                      @DecimalMin("0.0") @DecimalMax("100.0") double passingScore,
                                      @NotEmpty @Size(min = 5) List<@Valid QuestionRequest> questions) {
    @Schema(description = "Question with the correct option, static hint and static explanation")
    public record QuestionRequest(@NotBlank String text, @NotEmpty List<@NotBlank String> options,
                                  @NotBlank String correctAnswer, @NotBlank String hint,
                                  @NotBlank String explanation) {
        public QuestionRequest {
            if (options != null && correctAnswer != null && !options.contains(correctAnswer)) {
                throw new IllegalArgumentException("The correct answer must be one of the question options");
            }
        }
    }
}
