package com.deloitte.qnaTracker.domain.certification.controller;

import com.deloitte.qnaTracker.common.response.ApiResponse;
import com.deloitte.qnaTracker.domain.certification.document.Certification;
import com.deloitte.qnaTracker.domain.certification.document.CertificationModule;
import com.deloitte.qnaTracker.domain.certification.document.ModuleAssessment;
import com.deloitte.qnaTracker.domain.certification.dto.CreateAssessmentRequest;
import com.deloitte.qnaTracker.domain.certification.dto.CreateCertificationRequest;
import com.deloitte.qnaTracker.domain.certification.dto.CreateModuleRequest;
import com.deloitte.qnaTracker.domain.certification.dto.SubmitAssessmentRequest;
import com.deloitte.qnaTracker.domain.certification.dto.SubmitFullMockRequest;
import com.deloitte.qnaTracker.domain.certification.entity.UserProgress;
import com.deloitte.qnaTracker.domain.certification.response.TestResultResponse;
import com.deloitte.qnaTracker.domain.certification.service.write.AssessmentWriteService;
import com.deloitte.qnaTracker.domain.certification.service.write.CertificationModuleWriteService;
import com.deloitte.qnaTracker.domain.certification.service.write.CertificationWriteService;
import com.deloitte.qnaTracker.domain.certification.service.write.EnrollmentWriteService;
import com.deloitte.qnaTracker.domain.certification.service.write.TestResultMetricsWriteService;
import com.deloitte.qnaTracker.security.service.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/certifications")
@Tag(name = "Certification commands", description = "Certification administration, enrollment and assessment submissions")
@SecurityRequirement(name = "Bearer JWT")
@SecurityRequirement(name = "CSRF token")
@ApiResponses({
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "400", description = "Invalid request"),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "401", description = "Authentication required"),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "403", description = "Role requirement, module lock, or invalid CSRF token"),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "404", description = "Certification, module or assessment not found"),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "409", description = "Already enrolled or resource conflict"),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "429", description = "Rate limit exceeded")
})
public class CertificationCommandController {
    private final CertificationWriteService certificationWriteService;
    private final CertificationModuleWriteService moduleWriteService;
    private final AssessmentWriteService assessmentWriteService;
    private final EnrollmentWriteService enrollmentWriteService;
    private final TestResultMetricsWriteService testResultWriteService;

    public CertificationCommandController(CertificationWriteService certificationWriteService,
                                          CertificationModuleWriteService moduleWriteService,
                                          AssessmentWriteService assessmentWriteService,
                                          EnrollmentWriteService enrollmentWriteService,
                                          TestResultMetricsWriteService testResultWriteService) {
        this.certificationWriteService = certificationWriteService;
        this.moduleWriteService = moduleWriteService;
        this.assessmentWriteService = assessmentWriteService;
        this.enrollmentWriteService = enrollmentWriteService;
        this.testResultWriteService = testResultWriteService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Create a certification (ADMIN)")
    public ApiResponse<Certification> createCertification(@Valid @RequestBody CreateCertificationRequest request) {
        return ApiResponse.success("Certification created", certificationWriteService.create(request), null);
    }

    @PostMapping("/{certificationId}/modules")
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Create and append a module to the ordered certification (ADMIN)")
    public ApiResponse<CertificationModule> createModule(@PathVariable UUID certificationId,
                                                           @Valid @RequestBody CreateModuleRequest request) {
        return ApiResponse.success("Module created",
                moduleWriteService.create(certificationId, request), null);
    }

    @PostMapping("/modules/{moduleId}/assessment")
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Create a module assessment with static hints and explanations (ADMIN)")
    public ApiResponse<ModuleAssessment> createAssessment(@PathVariable UUID moduleId,
                                                           @Valid @RequestBody CreateAssessmentRequest request) {
        return ApiResponse.success("Assessment created",
                assessmentWriteService.create(moduleId, request), null);
    }

    @PostMapping("/{certificationId}/enroll")
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Enroll the authenticated employee (EMPLOYEE only)")
    public ApiResponse<UserProgress> enroll(@PathVariable UUID certificationId,
                                             @AuthenticationPrincipal UserPrincipal principal) {
        return ApiResponse.success("Enrolled",
                enrollmentWriteService.enroll(principal.userId(), certificationId), null);
    }

    @PostMapping("/{certificationId}/modules/{moduleId}/assessment/submit")
    @Operation(summary = "Submit a module assessment and record progress (EMPLOYEE only)")
    public ApiResponse<TestResultResponse> submitAssessment(
            @PathVariable UUID certificationId, @PathVariable UUID moduleId,
            @Valid @RequestBody SubmitAssessmentRequest request,
            @AuthenticationPrincipal UserPrincipal principal) {
        return ApiResponse.success("Assessment submitted",
                testResultWriteService.submitModule(principal.userId(), certificationId, moduleId, request), null);
    }

    @PostMapping("/{certificationId}/full-mock/submit")
    @Operation(summary = "Submit the full-certification mock test (EMPLOYEE only)")
    public ApiResponse<TestResultResponse> submitFullMock(
            @PathVariable UUID certificationId, @Valid @RequestBody SubmitFullMockRequest request,
            @AuthenticationPrincipal UserPrincipal principal) {
        return ApiResponse.success("Full mock submitted",
                testResultWriteService.submitFullMock(principal.userId(), certificationId, request.answers()), null);
    }
}
