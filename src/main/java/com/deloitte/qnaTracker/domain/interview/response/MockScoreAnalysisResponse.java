package com.deloitte.qnaTracker.domain.interview.response;

import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Schema(description = "Mock interview score and weak-area coaching summary")
public record MockScoreAnalysisResponse(UUID mockResultId, BigDecimal score, List<UUID> weakAreas,
                                        String aiReviewSummary, LocalDateTime takenAt) {}
