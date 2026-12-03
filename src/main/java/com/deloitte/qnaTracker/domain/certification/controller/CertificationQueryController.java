package com.deloitte.qnaTracker.domain.certification.controller;

import com.deloitte.qnaTracker.common.response.ApiResponse;
import com.deloitte.qnaTracker.domain.certification.response.CertificationSummaryResponse;
import com.deloitte.qnaTracker.domain.certification.response.EmployeeDashboardMetricsResponse;
import com.deloitte.qnaTracker.domain.certification.response.ModuleDetailResponse;
import com.deloitte.qnaTracker.domain.certification.response.QuestionEmployeeResponse;
import com.deloitte.qnaTracker.domain.certification.service.read.CertificationModuleReadService;
import com.deloitte.qnaTracker.domain.certification.service.read.CertificationReadService;
import com.deloitte.qnaTracker.domain.certification.service.read.LearningMetricsReadService;
import com.deloitte.qnaTracker.domain.certification.service.read.QuestionReadService;
import com.deloitte.qnaTracker.domain.certification.service.read.TestResultReadService;
import com.deloitte.qnaTracker.security.service.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/certifications")
@Tag(name = "Certifications", description = "Certification catalog, unlocked content and learning results")
@SecurityRequirement(name = "Bearer JWT")
@ApiResponses({
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "400", description = "Invalid request"),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "401", description = "Authentication required"),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "403", description = "Module locked or employee role required"),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "404", description = "Certification or module not found"),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "409", description = "Conflicting request"),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "429", description = "Rate limit exceeded")
})
public class CertificationQueryController {
    private final CertificationReadService certificationReadService;
    private final CertificationModuleReadService moduleReadService;
    private final QuestionReadService questionReadService;
    private final TestResultReadService resultReadService;
    private final LearningMetricsReadService metricsReadService;

    public CertificationQueryController(CertificationReadService certificationReadService,
                                        CertificationModuleReadService moduleReadService,
                                        QuestionReadService questionReadService,
                                        TestResultReadService resultReadService,
                                        LearningMetricsReadService metricsReadService) {
        this.certificationReadService = certificationReadService;
        this.moduleReadService = moduleReadService;
        this.questionReadService = questionReadService;
        this.resultReadService = resultReadService;
        this.metricsReadService = metricsReadService;
    }

    @GetMapping
    @Operation(summary = "List certifications with employee progress")
    public ApiResponse<List<CertificationSummaryResponse>> list(@AuthenticationPrincipal UserPrincipal principal) {
        return ApiResponse.success("Certifications", certificationReadService.list(principal.userId()), null);
    }

    @GetMapping("/{certificationId}")
    @Operation(summary = "Get a certification and ordered module identifiers")
    public ApiResponse<CertificationSummaryResponse> get(@PathVariable UUID certificationId,
                                                           @AuthenticationPrincipal UserPrincipal principal) {
        var certification = certificationReadService.get(certificationId);
        var summary = certificationReadService.list(principal.userId()).stream()
                .filter(item -> item.certificationId().equals(certificationId)).findFirst()
                .orElseGet(() -> CertificationSummaryResponse.from(certification, 0,
                        com.deloitte.qnaTracker.common.enums.CompletionStatus.NOT_STARTED));
        return ApiResponse.success("Certification", summary, null);
    }

    @GetMapping("/{certificationId}/modules/{moduleId}")
    @Operation(summary = "Get an unlocked module and its learning materials")
    public ApiResponse<ModuleDetailResponse> module(@PathVariable UUID certificationId, @PathVariable UUID moduleId,
                                                     @AuthenticationPrincipal UserPrincipal principal) {
        return ApiResponse.success("Module",
                moduleReadService.get(principal.userId(), certificationId, moduleId), null);
    }

    @GetMapping("/{certificationId}/modules/{moduleId}/questions")
    @Operation(summary = "Get module assessment questions without answers or explanations")
    public ApiResponse<List<QuestionEmployeeResponse>> questions(
            @PathVariable UUID certificationId, @PathVariable UUID moduleId,
            @AuthenticationPrincipal UserPrincipal principal) {
        return ApiResponse.success("Questions",
                questionReadService.getModuleQuestions(principal.userId(), certificationId, moduleId), null);
    }

    @GetMapping("/{certificationId}/full-mock")
    @Operation(summary = "Get the full-certification mock test", description = "Requires all modules to be completed.")
    public ApiResponse<List<QuestionEmployeeResponse>> fullMock(
            @PathVariable UUID certificationId, @AuthenticationPrincipal UserPrincipal principal) {
        return ApiResponse.success("Full certification mock",
                questionReadService.getFullMockQuestions(principal.userId(), certificationId), null);
    }

    @GetMapping("/{certificationId}/results")
    @Operation(summary = "List assessment results for the authenticated user")
    public ApiResponse<?> results(@PathVariable UUID certificationId,
                                  @AuthenticationPrincipal UserPrincipal principal) {
        return ApiResponse.success("Assessment results",
                resultReadService.list(principal.userId(), certificationId), null);
    }

    @GetMapping("/me/metrics")
    @Operation(summary = "Get the authenticated employee's dashboard metrics")
    public ApiResponse<EmployeeDashboardMetricsResponse> metrics(
            @AuthenticationPrincipal UserPrincipal principal) {
        return ApiResponse.success("Learning metrics", metricsReadService.get(principal.userId()), null);
    }
}
