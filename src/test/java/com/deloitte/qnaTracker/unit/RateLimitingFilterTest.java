package com.deloitte.qnaTracker.unit;

import com.deloitte.qnaTracker.security.filter.RateLimitingFilter;
import org.junit.jupiter.api.Test;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.mock.web.MockHttpServletResponse;
import tools.jackson.databind.json.JsonMapper;

import java.util.concurrent.atomic.AtomicInteger;

import static org.junit.jupiter.api.Assertions.assertEquals;

class RateLimitingFilterTest {
    @Test
    void tokenBucketReturns429AndRetryAfterWhenCapacityIsExhausted() throws Exception {
        RateLimitingFilter filter = new RateLimitingFilter(JsonMapper.builder().build(),
                1, 60, 1, 1, 60);
        AtomicInteger chained = new AtomicInteger();

        MockHttpServletResponse firstResponse = new MockHttpServletResponse();
        filter.doFilter(new MockHttpServletRequest("GET", "/api/v1/ai/explain"), firstResponse,
                (request, response) -> chained.incrementAndGet());

        MockHttpServletResponse secondResponse = new MockHttpServletResponse();
        filter.doFilter(new MockHttpServletRequest("GET", "/api/v1/ai/explain"), secondResponse,
                (request, response) -> chained.incrementAndGet());

        assertEquals(1, chained.get());
        assertEquals(429, secondResponse.getStatus());
        assertEquals("60", secondResponse.getHeader("Retry-After"));
    }
}
