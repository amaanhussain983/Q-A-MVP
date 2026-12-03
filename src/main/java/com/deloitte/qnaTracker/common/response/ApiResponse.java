package com.deloitte.qnaTracker.common.response;

import io.swagger.v3.oas.annotations.media.Schema;

import java.time.Instant;

@Schema(description = "Standard API response envelope")
public record ApiResponse<T>(
        @Schema(example = "true") boolean success,
        String message,
        T data,
        Instant timestamp,
        String traceId) {

    public static <T> ApiResponse<T> success(String message, T data, String traceId) {
        return new ApiResponse<>(true, message, data, Instant.now(), traceId);
    }

    public static ApiResponse<Void> failure(String message, String traceId) {
        return new ApiResponse<>(false, message, null, Instant.now(), traceId);
    }
}
