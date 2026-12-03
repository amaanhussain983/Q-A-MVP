package com.deloitte.qnaTracker.e2e;

import com.microsoft.playwright.APIRequest;
import com.microsoft.playwright.APIRequestContext;
import com.microsoft.playwright.APIResponse;
import com.microsoft.playwright.Playwright;
import com.microsoft.playwright.options.RequestOptions;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.condition.EnabledIfSystemProperty;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@EnabledIfSystemProperty(named = "qna.e2e", matches = "true")
class EndToEndSystemPlaywrightTest {
    @LocalServerPort
    private int port;

    @Test
    void employeeCertificationAndInterviewApprovalFlow() {
        String adminEmail = requiredEnvironment("QNA_TEST_ADMIN_EMAIL");
        String adminPassword = requiredEnvironment("QNA_TEST_ADMIN_PASSWORD");
        String baseUrl = "http://localhost:" + port;
        try (Playwright playwright = Playwright.create()) {
            APIRequestContext employee = playwright.request().newContext(
                    new APIRequest.NewContextOptions().setBaseURL(baseUrl));
            APIRequestContext admin = playwright.request().newContext(
                    new APIRequest.NewContextOptions().setBaseURL(baseUrl));
            try {

            String employeeCsrf = csrf(employee);
            String employeePassword = "Employee-test-" + UUID.randomUUID() + "A1!";
            String employeeId = "E2E-" + UUID.randomUUID();
            APIResponse registration = employee.post("/api/v1/auth/register", RequestOptions.create()
                    .setData(Map.of("employeeId", employeeId, "name", "E2E Employee",
                            "email", employeeId.toLowerCase() + "@example.test", "password", employeePassword,
                            "designation", "Analyst", "domain", "Cloud", "account", "Test Account")));
            assertEquals(201, registration.status());

            String employeeToken = login(employee, employeeId.toLowerCase() + "@example.test", employeePassword);
            String adminToken = login(admin, adminEmail, adminPassword);
            String adminCsrf = csrf(admin);

            APIResponse certificationResponse = admin.post("/api/v1/certifications", json(adminToken, adminCsrf,
                    Map.of("name", "E2E Certification", "description", "Sequential module test", "domain", "Cloud")));
            assertEquals(201, certificationResponse.status());
            String certificationId = jsonField(certificationResponse.text(), "certificationId");
            String moduleOne = createModule(admin, adminToken, adminCsrf, certificationId, "Module 1");
            String moduleTwo = createModule(admin, adminToken, adminCsrf, certificationId, "Module 2");
            String assessment = createAssessment(admin, adminToken, adminCsrf, moduleOne);

            assertEquals(201, employee.post("/api/v1/certifications/" + certificationId + "/enroll",
                    RequestOptions.create().setHeader("Authorization", "Bearer " + employeeToken)).status());

            APIResponse lockedModule = employee.get("/api/v1/certifications/" + certificationId
                    + "/modules/" + moduleTwo,
                    RequestOptions.create().setHeader("Authorization", "Bearer " + employeeToken));
            assertEquals(403, lockedModule.status());

            String assessmentId = jsonField(assessment, "assessmentId");
            Map<String, String> answers = questionAnswers(assessment);
            APIResponse submission = employee.post("/api/v1/certifications/" + certificationId
                            + "/modules/" + moduleOne + "/assessment/submit",
                    json(employeeToken, employeeCsrf, Map.of("assessmentId", assessmentId, "answers", answers)));
            assertEquals(200, submission.status());
            assertEquals(200, employee.get("/api/v1/certifications/" + certificationId
                            + "/modules/" + moduleTwo,
                    RequestOptions.create().setHeader("Authorization", "Bearer " + employeeToken)).status());

            APIResponse contribution = employee.post("/api/v1/interview/questions",
                    json(employeeToken, employeeCsrf, Map.of("question", "E2E interview question",
                            "answer", "E2E answer", "designation", "Analyst", "domain", "Cloud",
                            "account", "Test Account")));
            assertEquals(201, contribution.status());
            String questionId = jsonField(contribution.text(), "questionId");
            APIResponse review = admin.patch("/api/v1/interview/questions/" + questionId + "/review",
                    json(adminToken, adminCsrf, Map.of("approvalStatus", "APPROVED", "feedback", "Approved")));
            assertEquals(200, review.status());
            APIResponse export = employee.get("/api/v1/interview/questions/export?designation=Analyst&domain=Cloud",
                    RequestOptions.create().setHeader("Authorization", "Bearer " + employeeToken));
            assertEquals(200, export.status());
            assertTrue(export.headers().getOrDefault("content-disposition", "")
                    .contains("interview-questions.csv"));
            } finally {
                admin.dispose();
                employee.dispose();
            }
        }
    }

    private String createModule(APIRequestContext admin, String token, String csrf,
                                String certificationId, String name) {
        APIResponse response = admin.post("/api/v1/certifications/" + certificationId + "/modules",
                json(token, csrf, Map.of("title", name, "description", name)));
        assertEquals(201, response.status());
        return jsonField(response.text(), "moduleId");
    }

    private String createAssessment(APIRequestContext admin, String token, String csrf, String moduleId) {
        List<Map<String, Object>> questions = new ArrayList<>();
        for (int i = 0; i < 5; i++) {
            questions.add(Map.of("text", "Question " + i, "options", List.of("A", "B"),
                    "correctAnswer", "A", "hint", "Think carefully", "explanation", "A is correct"));
        }
        APIResponse response = admin.post("/api/v1/certifications/modules/" + moduleId + "/assessment",
                json(token, csrf, Map.of("title", "Assessment", "passingScore", 70, "questions", questions)));
        assertEquals(201, response.status());
        return response.text();
    }

    private Map<String, String> questionAnswers(String assessmentJson) {
        Matcher matcher = Pattern.compile("\\\"questionId\\\":\\\"([^\\\"]+)\\\"").matcher(assessmentJson);
        Map<String, String> answers = new LinkedHashMap<>();
        while (matcher.find()) answers.put(matcher.group(1), "A");
        assertEquals(5, answers.size());
        return answers;
    }

    private String login(APIRequestContext context, String email, String password) {
        APIResponse response = context.post("/api/v1/auth/login",
                RequestOptions.create().setData(Map.of("email", email, "password", password)));
        assertEquals(200, response.status());
        return jsonField(response.text(), "accessToken");
    }

    private String csrf(APIRequestContext context) {
        APIResponse response = context.get("/api/v1/auth/csrf-token");
        assertEquals(200, response.status());
        return jsonField(response.text(), "data");
    }

    private RequestOptions json(String token, String csrf, Object body) {
        return RequestOptions.create().setData(body)
                .setHeader("Authorization", "Bearer " + token)
                .setHeader("X-XSRF-TOKEN", csrf);
    }

    private String jsonField(String body, String field) {
        Matcher matcher = Pattern.compile("\\\"" + Pattern.quote(field) + "\\\":\\\"([^\\\"]*)\\\"").matcher(body);
        if (!matcher.find()) throw new AssertionError("Missing JSON field: " + field);
        return matcher.group(1);
    }

    private String requiredEnvironment(String name) {
        String value = System.getenv(name);
        if (value == null || value.isBlank()) {
            throw new IllegalStateException("Set " + name + " to run qna.e2e tests");
        }
        return value;
    }
}
