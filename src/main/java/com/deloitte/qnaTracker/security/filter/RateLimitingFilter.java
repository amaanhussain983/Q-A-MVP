package com.deloitte.qnaTracker.security.filter;

import com.deloitte.qnaTracker.common.response.ApiResponse;
import tools.jackson.databind.ObjectMapper;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.MediaType;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.concurrent.ConcurrentHashMap;

public class RateLimitingFilter extends OncePerRequestFilter {
    private record Window(double tokens, long updatedAt) {}
    private record Decision(Window window, boolean allowed, long retryAfterSeconds) {}

    private final ConcurrentHashMap<String, Window> windows = new ConcurrentHashMap<>();
    private final ObjectMapper objectMapper;
    private final int defaultCapacity;
    private final int authCapacity;
    private final int aiCapacity;
    private final long defaultWindowMs;
    private final long specialWindowMs;

    public RateLimitingFilter(ObjectMapper objectMapper,
                              int defaultCapacity, long defaultWindowSeconds, int authCapacity, int aiCapacity,
                              long specialWindowSeconds) {
        this.objectMapper = objectMapper;
        this.defaultCapacity = defaultCapacity;
        this.authCapacity = authCapacity;
        this.aiCapacity = aiCapacity;
        this.defaultWindowMs = defaultWindowSeconds * 1000;
        this.specialWindowMs = specialWindowSeconds * 1000;
        if (defaultCapacity < 1 || authCapacity < 1 || aiCapacity < 1
                || defaultWindowSeconds < 1 || specialWindowSeconds < 1) {
            throw new IllegalArgumentException("Rate-limit capacities and windows must be positive");
        }
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)
            throws ServletException, IOException {
        String path = request.getRequestURI();
        int capacity = path.startsWith("/api/v1/auth/") ? authCapacity
                : path.startsWith("/api/v1/ai/") ? aiCapacity : defaultCapacity;
        long windowMs = (path.startsWith("/api/v1/auth/") || path.startsWith("/api/v1/ai/"))
                ? specialWindowMs : defaultWindowMs;
        String client = request.getRemoteAddr() == null ? "unknown" : request.getRemoteAddr();
        long now = System.currentTimeMillis();
        String bucket = path.startsWith("/api/v1/auth/") ? "auth"
                : path.startsWith("/api/v1/ai/") ? "ai" : "default";
        String key = client + ':' + bucket;
        java.util.concurrent.atomic.AtomicReference<Decision> decisionRef =
                new java.util.concurrent.atomic.AtomicReference<>();
        windows.compute(key, (ignored, previous) -> {
            double available = previous == null ? capacity
                    : Math.min(capacity, previous.tokens()
                    + Math.max(0, now - previous.updatedAt()) * (double) capacity / windowMs);
            Decision decision;
            if (available >= 1) {
                decision = new Decision(new Window(available - 1, now), true, 0);
            } else {
                long retryAfter = Math.max(1,
                        (long) Math.ceil((1 - available) * windowMs / capacity / 1000));
                decision = new Decision(new Window(available, now), false, retryAfter);
            }
            decisionRef.set(decision);
            return decision.window();
        });
        Decision decision = decisionRef.get();

        if (windows.size() > 10_000) {
            windows.entrySet().removeIf(entry -> now - entry.getValue().updatedAt() > windowMs * 2);
        }
        if (!decision.allowed()) {
            response.setStatus(429);
            response.setHeader("Retry-After", Long.toString(decision.retryAfterSeconds()));
            response.setContentType(MediaType.APPLICATION_JSON_VALUE);
            objectMapper.writeValue(response.getOutputStream(),
                    ApiResponse.failure("Rate limit exceeded", null));
            return;
        }
        chain.doFilter(request, response);
    }
}
