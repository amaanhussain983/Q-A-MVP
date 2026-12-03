package com.deloitte.qnaTracker.config;

import com.deloitte.qnaTracker.security.interceptor.PerformanceInterceptor;
import com.deloitte.qnaTracker.security.interceptor.RoleAuditInterceptor;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebMvcConfig implements WebMvcConfigurer {
    private final RoleAuditInterceptor roleAuditInterceptor;
    private final PerformanceInterceptor performanceInterceptor;

    public WebMvcConfig(RoleAuditInterceptor roleAuditInterceptor,
                        PerformanceInterceptor performanceInterceptor) {
        this.roleAuditInterceptor = roleAuditInterceptor;
        this.performanceInterceptor = performanceInterceptor;
    }

    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        registry.addInterceptor(roleAuditInterceptor);
        registry.addInterceptor(performanceInterceptor);
    }
}
