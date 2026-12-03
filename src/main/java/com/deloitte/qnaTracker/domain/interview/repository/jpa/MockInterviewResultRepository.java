package com.deloitte.qnaTracker.domain.interview.repository.jpa;

import com.deloitte.qnaTracker.domain.interview.entity.MockInterviewResult;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface MockInterviewResultRepository extends JpaRepository<MockInterviewResult, UUID> {
    List<MockInterviewResult> findAllByUserIdOrderByTakenAtDesc(UUID userId);
}
