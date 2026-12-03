package com.deloitte.qnaTracker.domain.ai.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.List;
import java.util.Map;

@Service
public class AiTutorService {
    private final RestClient restClient;
    private final boolean enabled;
    private final String baseUrl;
    private final String apiKey;
    private final String model;

    public AiTutorService(RestClient restClient,
                          @Value("${app.ai.enabled:false}") boolean enabled,
                          @Value("${app.ai.base-url:}") String baseUrl,
                          @Value("${app.ai.api-key:}") String apiKey,
                          @Value("${app.ai.model:}") String model) {
        this.restClient = restClient;
        this.enabled = enabled;
        this.baseUrl = baseUrl;
        this.apiKey = apiKey;
        this.model = model;
    }

    public Result explain(String question, String context, String previousExplanation) {
        String prompt = "Question: " + question
                + (context == null || context.isBlank() ? "" : "\nContext: " + context)
                + (previousExplanation == null || previousExplanation.isBlank()
                    ? "" : "\nPrevious explanation: " + previousExplanation);
        if (!enabled) {
            return new Result("Here is a structured explanation of: " + question
                    + (context == null || context.isBlank() ? "" : "\nRelevant context: " + context), false);
        }
        if (baseUrl.isBlank() || apiKey.isBlank() || model.isBlank()) {
            throw new IllegalStateException("AI tutor is enabled but app.ai.base-url, app.ai.api-key, or app.ai.model is missing");
        }
        Map<?, ?> response = restClient.post().uri(baseUrl)
                .header(HttpHeaders.AUTHORIZATION, "Bearer " + apiKey)
                .body(Map.of("model", model, "messages", List.of(
                        Map.of("role", "system", "content", "Explain technical concepts clearly and accurately."),
                        Map.of("role", "user", "content", prompt))))
                .retrieve().body(Map.class);
        if (response == null || !(response.get("choices") instanceof List<?> choices) || choices.isEmpty()
                || !(choices.get(0) instanceof Map<?, ?> choice)
                || !(choice.get("message") instanceof Map<?, ?> message)
                || !(message.get("content") instanceof String content) || content.isBlank()) {
            throw new IllegalStateException("AI tutor provider returned an invalid response");
        }
        return new Result(content, true);
    }

    public record Result(String explanation, boolean generatedByAi) {}
}
