package com.deloitte.qnaTracker.domain.certification.service.write;

import com.deloitte.qnaTracker.common.enums.CompletionStatus;
import com.deloitte.qnaTracker.common.exception.ModuleLockedException;
import com.deloitte.qnaTracker.common.exception.ResourceNotFoundException;
import com.deloitte.qnaTracker.domain.certification.document.Certification;
import com.deloitte.qnaTracker.domain.certification.entity.UserProgress;
import com.deloitte.qnaTracker.domain.certification.repository.jpa.UserProgressRepository;
import com.deloitte.qnaTracker.domain.certification.repository.mongo.CertificationRepository;
import com.deloitte.qnaTracker.domain.user.entity.User;
import com.deloitte.qnaTracker.domain.user.repository.jpa.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.LinkedHashSet;
import java.util.UUID;

@Service
public class SequentialUnlockingService {
    private final CertificationRepository certificationRepository;
    private final UserProgressRepository progressRepository;
    private final UserRepository userRepository;

    public SequentialUnlockingService(CertificationRepository certificationRepository,
                                      UserProgressRepository progressRepository,
                                      UserRepository userRepository) {
        this.certificationRepository = certificationRepository;
        this.progressRepository = progressRepository;
        this.userRepository = userRepository;
    }

    public void ensureModuleUnlocked(UUID userId, UUID certificationId, UUID moduleId) {
        Certification certification = certificationRepository.findById(certificationId)
                .orElseThrow(() -> new ResourceNotFoundException("Certification not found"));
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        if (progressRepository.findByUserIdAndCertificationId(userId, certificationId).isEmpty()) {
            throw new ModuleLockedException("Enroll in the certification before accessing modules");
        }
        int index = certification.getModuleIds().indexOf(moduleId);
        if (index < 0) {
            throw new ResourceNotFoundException("Module is not part of this certification");
        }
        if (index > 0 && !Arrays.asList(user.getCompletedModuleIds()).contains(certification.getModuleIds().get(index - 1))) {
            throw new ModuleLockedException("Complete the previous module before accessing this module");
        }
    }

    @Transactional
    public void recordModulePassed(User user, UserProgress progress, Certification certification, UUID moduleId) {
        LinkedHashSet<UUID> completed = new LinkedHashSet<>(Arrays.asList(user.getCompletedModuleIds()));
        completed.add(moduleId);
        user.setCompletedModuleIds(completed.toArray(UUID[]::new));

        long completedCount = certification.getModuleIds().stream().filter(completed::contains).count();
        if (completedCount == 0) {
            progress.setCompletionStatus(CompletionStatus.NOT_STARTED);
            progress.setCompletionDate(null);
        } else if (completedCount == certification.getModuleIds().size()) {
            progress.setCompletionStatus(CompletionStatus.COMPLETED);
            if (progress.getCompletionDate() == null) progress.setCompletionDate(LocalDateTime.now());
        } else {
            progress.setCompletionStatus(CompletionStatus.IN_PROGRESS);
            progress.setCompletionDate(null);
        }
        userRepository.save(user);
        progressRepository.save(progress);
    }
}
