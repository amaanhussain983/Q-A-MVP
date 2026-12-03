package com.deloitte.qnaTracker.domain.user.controller;

import com.deloitte.qnaTracker.common.response.ApiResponse;
import com.deloitte.qnaTracker.common.response.PagedResponse;
import com.deloitte.qnaTracker.domain.user.dto.AdminUpdateUserRequest;
import com.deloitte.qnaTracker.domain.user.response.UserProfileResponse;
import com.deloitte.qnaTracker.domain.user.service.read.UserReadService;
import com.deloitte.qnaTracker.domain.user.service.write.UserWriteService;
import com.deloitte.qnaTracker.domain.certification.service.read.LearningMetricsReadService;
import com.deloitte.qnaTracker.domain.certification.response.EmployeeDashboardMetricsResponse;
import com.deloitte.qnaTracker.security.annotation.IsAdmin;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/admin/users")
@IsAdmin
@Tag(name = "Admin users", description = "Administrator-only user management")
@SecurityRequirement(name = "Bearer JWT")
@ApiResponses({
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "400", description = "Invalid request"),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "401", description = "Authentication required"),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "403", description = "ADMIN role required or invalid CSRF token"),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "404", description = "User not found"),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "409", description = "Duplicate user details"),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "429", description = "Rate limit exceeded")
})
public class AdminUserController {
    private final UserReadService userReadService;
    private final UserWriteService userWriteService;
    private final LearningMetricsReadService learningMetricsReadService;

    public AdminUserController(UserReadService userReadService, UserWriteService userWriteService,
                               LearningMetricsReadService learningMetricsReadService) {
        this.userReadService = userReadService;
        this.userWriteService = userWriteService;
        this.learningMetricsReadService = learningMetricsReadService;
    }

    @GetMapping
    @Operation(summary = "List users")
    public ApiResponse<PagedResponse<UserProfileResponse>> list(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        var users = userReadService.list(PageRequest.of(Math.max(0, page), Math.max(1, Math.min(size, 100))))
                .map(UserProfileResponse::from);
        return ApiResponse.success("Users", PagedResponse.from(users), null);
    }

    @GetMapping("/{userId}")
    @Operation(summary = "Get a user's profile")
    public ApiResponse<UserProfileResponse> get(@PathVariable UUID userId) {
        return ApiResponse.success("User", UserProfileResponse.from(userReadService.get(userId)), null);
    }

    @GetMapping("/{userId}/metrics")
    @Operation(summary = "View an employee's learning metrics")
    public ApiResponse<EmployeeDashboardMetricsResponse> metrics(@PathVariable UUID userId) {
        return ApiResponse.success("Employee metrics", learningMetricsReadService.get(userId), null);
    }

    @PutMapping("/{userId}")
    @SecurityRequirement(name = "CSRF token")
    @Operation(summary = "Update an employee profile")
    public ApiResponse<UserProfileResponse> update(@PathVariable UUID userId,
                                                    @Valid @RequestBody AdminUpdateUserRequest request) {
        return ApiResponse.success("User updated",
                UserProfileResponse.from(userWriteService.updateByAdmin(userId, request)), null);
    }
}
