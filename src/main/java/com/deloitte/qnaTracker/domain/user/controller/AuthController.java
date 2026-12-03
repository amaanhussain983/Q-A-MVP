package com.deloitte.qnaTracker.domain.user.controller;

import com.deloitte.qnaTracker.common.response.ApiResponse;
import com.deloitte.qnaTracker.domain.user.dto.LoginRequest;
import com.deloitte.qnaTracker.domain.user.dto.RegisterRequest;
import com.deloitte.qnaTracker.domain.user.dto.ResetPasswordRequest;
import com.deloitte.qnaTracker.domain.user.entity.User;
import com.deloitte.qnaTracker.domain.user.response.AuthResponse;
import com.deloitte.qnaTracker.domain.user.response.UserProfileResponse;
import com.deloitte.qnaTracker.domain.user.service.read.UserReadService;
import com.deloitte.qnaTracker.domain.user.service.write.UserWriteService;
import com.deloitte.qnaTracker.security.service.JwtTokenProvider;
import com.deloitte.qnaTracker.security.service.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/v1/auth")
@Tag(name = "Authentication", description = "Signup, login, password reset and current-user endpoints")
@ApiResponses({
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "400", description = "Invalid request"),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "401", description = "Invalid credentials"),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "403", description = "Forbidden or invalid CSRF token"),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "404", description = "Account not found"),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "409", description = "Duplicate account"),
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "429", description = "Rate limit exceeded")
})
public class AuthController {
    private final UserWriteService userWriteService;
    private final UserReadService userReadService;
    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider tokenProvider;

    public AuthController(UserWriteService userWriteService, UserReadService userReadService,
                          AuthenticationManager authenticationManager, JwtTokenProvider tokenProvider) {
        this.userWriteService = userWriteService;
        this.userReadService = userReadService;
        this.authenticationManager = authenticationManager;
        this.tokenProvider = tokenProvider;
    }

    @PostMapping("/register")
    @Operation(summary = "Register an employee account", description = "Role is always forced to EMPLOYEE.")
    @org.springframework.web.bind.annotation.ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<UserProfileResponse> register(@Valid @RequestBody RegisterRequest request,
                                                      HttpServletRequest servletRequest) {
        User user = userWriteService.register(request);
        return ApiResponse.success("Account created", UserProfileResponse.from(user), traceId(servletRequest));
    }

    @PostMapping("/login")
    @Operation(summary = "Login and receive a bearer JWT")
    public ApiResponse<AuthResponse> login(@Valid @RequestBody LoginRequest request, HttpServletRequest servletRequest) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.email(), request.password()));
            UserPrincipal principal = (UserPrincipal) authentication.getPrincipal();
            AuthResponse data = new AuthResponse(tokenProvider.createToken(principal), "Bearer",
                    principal.userId(), principal.email(), principal.role());
            return ApiResponse.success("Login successful", data, traceId(servletRequest));
        } catch (AuthenticationException ex) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password");
        }
    }

    @GetMapping("/csrf-token")
    @Operation(summary = "Retrieve the CSRF token", description = "Also sets the XSRF-TOKEN cookie.")
    public ApiResponse<String> csrf(CsrfToken csrfToken, HttpServletRequest request) {
        return ApiResponse.success("CSRF token", csrfToken.getToken(), traceId(request));
    }

    @PostMapping("/reset-password")
    @SecurityRequirement(name = "Bearer JWT")
    @SecurityRequirement(name = "CSRF token")
    @Operation(summary = "Reset the authenticated user's password")
    public ApiResponse<Void> resetPassword(@Valid @RequestBody ResetPasswordRequest body,
                                           Authentication authentication, HttpServletRequest request) {
        userWriteService.resetPassword(authentication.getName(), body);
        return ApiResponse.success("Password updated", null, traceId(request));
    }

    @GetMapping("/me")
    @SecurityRequirement(name = "Bearer JWT")
    @Operation(summary = "Get the authenticated user's profile")
    public ApiResponse<UserProfileResponse> me(Authentication authentication, HttpServletRequest request) {
        return ApiResponse.success("Current profile",
                UserProfileResponse.from(userReadService.getByEmail(authentication.getName())), traceId(request));
    }

    private String traceId(HttpServletRequest request) {
        Object value = request.getAttribute("traceId");
        return value == null ? null : value.toString();
    }
}
