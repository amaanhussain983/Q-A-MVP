package com.deloitte.qnaTracker.domain.interview.controller;

import com.deloitte.qnaTracker.common.response.ApiResponse;
import com.deloitte.qnaTracker.common.response.PagedResponse;
import com.deloitte.qnaTracker.domain.interview.response.InterviewQuestionResponse;
import com.deloitte.qnaTracker.domain.interview.service.read.InterviewQuestionExportService;
import com.deloitte.qnaTracker.domain.interview.service.read.InterviewQuestionReadService;
import com.deloitte.qnaTracker.security.annotation.IsAdmin;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.nio.charset.StandardCharsets;

@RestController
@RequestMapping("/api/v1/interview/questions")
@Tag(name = "Interview question bank", description = "Approved interview questions, filtering and CSV export")
@SecurityRequirement(name = "Bearer JWT")
@ApiResponses({
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "400", description = "Invalid request"),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "401", description = "Authentication required"),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "403", description = "ADMIN role required for pending list"),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "404", description = "Resource not found"),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "409", description = "Conflicting request"),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "429", description = "Rate limit exceeded")
})
public class InterviewQueryController {
    private final InterviewQuestionReadService questionReadService;
    private final InterviewQuestionExportService exportService;

    public InterviewQueryController(InterviewQuestionReadService questionReadService,
                                    InterviewQuestionExportService exportService) {
        this.questionReadService = questionReadService;
        this.exportService = exportService;
    }

    @GetMapping
    @Operation(summary = "Search approved interview questions")
    public ApiResponse<PagedResponse<InterviewQuestionResponse>> list(
            @RequestParam(required = false) String designation,
            @RequestParam(required = false) String domain,
            @RequestParam(required = false) String account,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        var results = questionReadService.search(designation, domain, account,
                PageRequest.of(Math.max(0, page), Math.max(1, Math.min(size, 100))))
                .map(InterviewQuestionResponse::from);
        return ApiResponse.success("Approved interview questions", PagedResponse.from(results), null);
    }

    @GetMapping("/export")
    @Operation(summary = "Download all matching approved questions as CSV")
    public ResponseEntity<byte[]> export(@RequestParam(required = false) String designation,
                                         @RequestParam(required = false) String domain,
                                         @RequestParam(required = false) String account) {
        byte[] csv = exportService.exportCsv(designation, domain, account).getBytes(StandardCharsets.UTF_8);
        return ResponseEntity.ok()
                .contentType(new MediaType("text", "csv", StandardCharsets.UTF_8))
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        ContentDisposition.attachment().filename("interview-questions.csv").build().toString())
                .body(csv);
    }

    @GetMapping("/pending")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "List questions pending administrator review")
    public ApiResponse<?> pending() {
        return ApiResponse.success("Pending interview questions", questionReadService.findPending(), null);
    }
}
