package com.deloitte.qnaTracker.domain.ai.controller;

import com.deloitte.qnaTracker.common.response.ApiResponse;
import com.deloitte.qnaTracker.domain.ai.dto.AiFollowUpRequest;
import com.deloitte.qnaTracker.domain.ai.response.AiExplanationResponse;
import com.deloitte.qnaTracker.domain.ai.service.AiTutorService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/ai")
@Tag(name = "AI Tutor", description = "On-demand explanation and follow-up tutoring")
@SecurityRequirement(name = "Bearer JWT")
@SecurityRequirement(name = "CSRF token")
@ApiResponses({
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "400", description = "Invalid request"),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "401", description = "Authentication required"),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "403", description = "Invalid CSRF token"),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "404", description = "Resource not found"),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "409", description = "Conflicting request"),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "429", description = "Rate limit exceeded")
})
public class AiAgentController {
    private final AiTutorService aiTutorService;

    public AiAgentController(AiTutorService aiTutorService) {
        this.aiTutorService = aiTutorService;
    }

    @PostMapping("/explain")
    @Operation(summary = "Explain a question or topic")
    public ApiResponse<AiExplanationResponse> explain(@Valid @RequestBody AiFollowUpRequest request) {
        var result = aiTutorService.explain(request.question(), request.context(), null);
        return ApiResponse.success("Explanation", new AiExplanationResponse(result.explanation(),
                result.generatedByAi()), null);
    }

    @PostMapping("/follow-up")
    @Operation(summary = "Ask a follow-up about a previous explanation")
    public ApiResponse<AiExplanationResponse> followUp(@Valid @RequestBody AiFollowUpRequest request) {
        var result = aiTutorService.explain(request.question(), request.context(), request.previousExplanation());
        return ApiResponse.success("Follow-up explanation", new AiExplanationResponse(result.explanation(),
                result.generatedByAi()), null);
    }
}
