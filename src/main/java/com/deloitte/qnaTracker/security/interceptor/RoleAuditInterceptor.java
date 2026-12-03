package com.deloitte.qnaTracker.security.interceptor;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import com.deloitte.qnaTracker.security.service.UserPrincipal;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

@Component
public class RoleAuditInterceptor implements HandlerInterceptor {
    private static final Logger log = LoggerFactory.getLogger(RoleAuditInterceptor.class);

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) {
        if (!"GET".equalsIgnoreCase(request.getMethod()) && !request.getRequestURI().startsWith("/v3/api-docs")) {
            Authentication auth = SecurityContextHolder.getContext().getAuthentication();
            String actor = auth == null ? "anonymous" : auth.getName();
            String userId = auth != null && auth.getPrincipal() instanceof UserPrincipal principal
                    ? principal.userId().toString() : actor;
            String role = auth == null ? "ANONYMOUS"
                    : auth.getAuthorities().stream().findFirst().map(Object::toString).orElse("UNKNOWN");
            log.info("Mutation audit role={} userId={} method={} path={}",
                    role, userId, request.getMethod(), request.getRequestURI());
        }
        return true;
    }
}
