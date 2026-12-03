package com.deloitte.qnaTracker.domain.interview.service.read;

import com.deloitte.qnaTracker.domain.interview.repository.jpa.MockInterviewResultRepository;
import com.deloitte.qnaTracker.domain.interview.response.MockScoreAnalysisResponse;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class MockResultReadService {
    private final MockInterviewResultRepository resultRepository;

    public MockResultReadService(MockInterviewResultRepository resultRepository) {
        this.resultRepository = resultRepository;
    }

    public List<MockScoreAnalysisResponse> list(UUID userId) {
        return resultRepository.findAllByUserIdOrderByTakenAtDesc(userId).stream()
                .map(result -> new MockScoreAnalysisResponse(result.getMockResultId(), result.getScore(),
                        result.getWeakAreas(), result.getAiReviewSummary(), result.getTakenAt()))
                .toList();
    }
}
