package com.deloitte.qnaTracker.domain.certification.response;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Employee enrollment, completion and consistency metrics")
public record EmployeeDashboardMetricsResponse(long enrolledCount, long completedCount,
                                               long completedModules, long totalModules,
                                               int consistencyStreak) {}
