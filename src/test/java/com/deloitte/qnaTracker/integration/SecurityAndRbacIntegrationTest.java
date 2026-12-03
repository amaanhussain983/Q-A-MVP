package com.deloitte.qnaTracker.integration;

import com.deloitte.qnaTracker.common.enums.Role;
import com.deloitte.qnaTracker.security.service.UserPrincipal;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.condition.EnabledIfSystemProperty;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.test.web.servlet.MockMvc;

import java.util.UUID;

import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.authentication;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest(properties = {
        "app.rate-limit.default-capacity=100",
        "app.rate-limit.ai-capacity=1",
        "app.rate-limit.special-window-seconds=60"
})
@AutoConfigureMockMvc
@EnabledIfSystemProperty(named = "qna.integration", matches = "true")
class SecurityAndRbacIntegrationTest {
    @Autowired
    private MockMvc mockMvc;

    @Test
    void protectedEndpointRequiresAuthentication() throws Exception {
        mockMvc.perform(get("/api/v1/certifications"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void unsafeRequestRequiresCsrfEvenForAnAuthenticatedEmployee() throws Exception {
        mockMvc.perform(post("/api/v1/interview/questions")
                        .with(user("employee@example.test").roles("EMPLOYEE"))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{}"))
                .andExpect(status().isForbidden());
    }

    @Test
    void administratorCannotEnrollInAnEmployeeCertificationAction() throws Exception {
        UserPrincipal admin = new UserPrincipal(UUID.randomUUID(), "admin@example.test", "",
                Role.ADMIN, "ADMIN-001");
        var authentication = new UsernamePasswordAuthenticationToken(admin, null, admin.getAuthorities());
        mockMvc.perform(post("/api/v1/certifications/" + UUID.randomUUID() + "/enroll")
                        .with(authentication(authentication))
                        .with(csrf()))
                .andExpect(status().isForbidden());
        mockMvc.perform(post("/api/v1/certifications/" + UUID.randomUUID()
                        + "/modules/" + UUID.randomUUID() + "/assessment/submit")
                        .with(authentication(authentication))
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"assessmentId\":\"" + UUID.randomUUID() + "\",\"answers\":{}}"))
                .andExpect(status().isForbidden());
    }

    @Test
    void aiRateLimitReturns429AndRetryAfter() throws Exception {
        mockMvc.perform(post("/api/v1/ai/explain")
                        .with(csrf()).contentType(MediaType.APPLICATION_JSON).content("{}"))
                .andExpect(status().isUnauthorized());
        mockMvc.perform(post("/api/v1/ai/explain")
                        .with(csrf()).contentType(MediaType.APPLICATION_JSON).content("{}"))
                .andExpect(status().isTooManyRequests())
                .andExpect(header().exists("Retry-After"));
    }
}
