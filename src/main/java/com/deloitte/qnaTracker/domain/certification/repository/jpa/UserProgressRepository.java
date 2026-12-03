package com.deloitte.qnaTracker.domain.certification.repository.jpa;

import com.deloitte.qnaTracker.domain.certification.entity.UserProgress;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface UserProgressRepository extends JpaRepository<UserProgress, UUID> {
    Optional<UserProgress> findByUserIdAndCertificationId(UUID userId, UUID certificationId);
    List<UserProgress> findAllByUserId(UUID userId);
}
