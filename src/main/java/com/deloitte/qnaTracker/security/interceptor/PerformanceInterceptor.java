package com.deloitte.qnaTracker.security.interceptor;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

@Component
public class PerformanceInterceptor implements HandlerInterceptor {
    private static final Logger log = LoggerFactory.getLogger(PerformanceInterceptor.class);
    private static final String START_TIME = PerformanceInterceptor.class.getName() + ".start";

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) {
        request.setAttribute(START_TIME, System.nanoTime());
        return true;
    }

    @Override
    public void afterCompletion(HttpServletRequest request, HttpServletResponse response, Object handler,
                                Exception exception) {
        Object start = request.getAttribute(START_TIME);
        if (start instanceof Long startedAt) {
            long elapsedMs = (System.nanoTime() - startedAt) / 1_000_000;
            String operation = "GET".equalsIgnoreCase(request.getMethod()) ? "Query" : "Command";
            log.info("{} latency={}ms method={} path={} status={}",
                    operation, elapsedMs, request.getMethod(), request.getRequestURI(), response.getStatus());
        }
    }
}
