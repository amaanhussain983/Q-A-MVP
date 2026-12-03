package com.deloitte.qnaTracker.domain.interview.dto;

import com.deloitte.qnaTracker.common.enums.ApprovalStatus;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

@Schema(description = "Administrator decision and feedback for a pending question")
public record QuestionApprovalRequest(@NotNull ApprovalStatus approvalStatus,
                                      @Size(max = 2000) String feedback) {}
