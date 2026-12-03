package com.deloitte.qnaTracker.domain.interview.controller;

import com.deloitte.qnaTracker.common.response.ApiResponse;
import com.deloitte.qnaTracker.domain.interview.dto.ContributeQuestionRequest;
import com.deloitte.qnaTracker.domain.interview.dto.QuestionApprovalRequest;
import com.deloitte.qnaTracker.domain.interview.dto.SubmitMockTestRequest;
import com.deloitte.qnaTracker.domain.interview.response.InterviewQuestionResponse;
import com.deloitte.qnaTracker.domain.interview.response.MockScoreAnalysisResponse;
import com.deloitte.qnaTracker.domain.interview.service.read.MockResultReadService;
import com.deloitte.qnaTracker.domain.interview.service.write.InterviewQuestionWriteService;
import com.deloitte.qnaTracker.domain.interview.service.write.MockResultMetricsWriteService;
import com.deloitte.qnaTracker.domain.interview.service.write.QuestionApprovalWriteService;
import com.deloitte.qnaTracker.security.service.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/interview")
@Tag(name = "Interview commands", description = "Question contribution, review, completion and mock interview tests")
@SecurityRequirement(name = "Bearer JWT")
@ApiResponses({
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "400", description = "Invalid request"),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "401", description = "Authentication required"),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "403", description = "Role requirement or invalid CSRF token"),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "404", description = "Question not found"),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "409", description = "Question or request conflict"),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "429", description = "Rate limit exceeded")
})
public class InterviewCommandController {
    private final InterviewQuestionWriteService questionWriteService;
    private final QuestionApprovalWriteService approvalWriteService;
    private final MockResultMetricsWriteService mockResultWriteService;
    private final MockResultReadService mockResultReadService;

    public InterviewCommandController(InterviewQuestionWriteService questionWriteService,
                                     QuestionApprovalWriteService approvalWriteService,
                                     MockResultMetricsWriteService mockResultWriteService,
                                     MockResultReadService mockResultReadService) {
        this.questionWriteService = questionWriteService;
        this.approvalWriteService = approvalWriteService;
        this.mockResultWriteService = mockResultWriteService;
        this.mockResultReadService = mockResultReadService;
    }

    @PostMapping("/questions")
    @ResponseStatus(HttpStatus.CREATED)
    @SecurityRequirement(name = "CSRF token")
    @Operation(summary = "Contribute an interview question (EMPLOYEE only, saved as PENDING)")
    public ApiResponse<InterviewQuestionResponse> contribute(
            @Valid @RequestBody ContributeQuestionRequest request,
            @AuthenticationPrincipal UserPrincipal principal) {
        return ApiResponse.success("Question submitted for review",
                InterviewQuestionResponse.from(questionWriteService.contribute(principal.userId(), request)), null);
    }

    @PostMapping("/questions/{questionId}/complete")
    @SecurityRequirement(name = "CSRF token")
    @Operation(summary = "Mark an approved interview question completed")
    public ApiResponse<Void> complete(@PathVariable UUID questionId,
                                      @AuthenticationPrincipal UserPrincipal principal) {
        questionWriteService.markCompleted(principal.userId(), questionId);
        return ApiResponse.success("Question marked completed", null, null);
    }

    @PatchMapping("/questions/{questionId}/review")
    @SecurityRequirement(name = "CSRF token")
    @Operation(summary = "Approve or reject a pending question (ADMIN only)")
    public ApiResponse<InterviewQuestionResponse> review(
            @PathVariable UUID questionId, @Valid @RequestBody QuestionApprovalRequest request,
            @AuthenticationPrincipal UserPrincipal principal) {
        return ApiResponse.success("Question reviewed", InterviewQuestionResponse.from(
                approvalWriteService.review(questionId, principal.userId(), request)), null);
    }

    @PostMapping("/mock-test/submit")
    @SecurityRequirement(name = "CSRF token")
    @Operation(summary = "Submit a filtered interview mock test; retakes are supported")
    public ApiResponse<MockScoreAnalysisResponse> submitMock(
            @Valid @RequestBody SubmitMockTestRequest request,
            @AuthenticationPrincipal UserPrincipal principal) {
        return ApiResponse.success("Mock interview submitted",
                mockResultWriteService.submit(principal.userId(), request), null);
    }

    @GetMapping("/mock-test/results")
    @Operation(summary = "List the authenticated employee's mock interview results")
    public ApiResponse<List<MockScoreAnalysisResponse>> results(
            @AuthenticationPrincipal UserPrincipal principal) {
        return ApiResponse.success("Mock interview results", mockResultReadService.list(principal.userId()), null);
    }
}
