package com.deloitte.qnaTracker.unit;

import com.deloitte.qnaTracker.common.enums.CompletionStatus;
import com.deloitte.qnaTracker.common.exception.ModuleLockedException;
import com.deloitte.qnaTracker.domain.certification.document.Certification;
import com.deloitte.qnaTracker.domain.certification.entity.UserProgress;
import com.deloitte.qnaTracker.domain.certification.repository.jpa.UserProgressRepository;
import com.deloitte.qnaTracker.domain.certification.repository.mongo.CertificationRepository;
import com.deloitte.qnaTracker.domain.certification.service.write.SequentialUnlockingService;
import com.deloitte.qnaTracker.domain.user.entity.User;
import com.deloitte.qnaTracker.domain.user.repository.jpa.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertArrayEquals;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

class SequentialUnlockingServiceTest {
    private final CertificationRepository certificationRepository = mock(CertificationRepository.class);
    private final UserProgressRepository progressRepository = mock(UserProgressRepository.class);
    private final UserRepository userRepository = mock(UserRepository.class);
    private final SequentialUnlockingService service = new SequentialUnlockingService(
            certificationRepository, progressRepository, userRepository);
    private final UUID userId = UUID.randomUUID();
    private final UUID certificationId = UUID.randomUUID();
    private final UUID moduleOne = UUID.randomUUID();
    private final UUID moduleTwo = UUID.randomUUID();

    @BeforeEach
    void setUp() {
        Certification certification = certification();
        when(certificationRepository.findById(certificationId)).thenReturn(Optional.of(certification));
        when(progressRepository.findByUserIdAndCertificationId(userId, certificationId))
                .thenReturn(Optional.of(progress()));
    }

    @Test
    void firstModuleIsUnlockedAfterEnrollment() {
        when(userRepository.findById(userId)).thenReturn(Optional.of(user(new UUID[0])));
        service.ensureModuleUnlocked(userId, certificationId, moduleOne);
    }

    @Test
    void secondModuleStaysLockedUntilPreviousModuleIsCompleted() {
        when(userRepository.findById(userId)).thenReturn(Optional.of(user(new UUID[0])));
        assertThrows(ModuleLockedException.class,
                () -> service.ensureModuleUnlocked(userId, certificationId, moduleTwo));

        when(userRepository.findById(userId)).thenReturn(Optional.of(user(new UUID[]{moduleOne})));
        service.ensureModuleUnlocked(userId, certificationId, moduleTwo);
    }

    @Test
    void passingModulesMovesProgressFromNotStartedToInProgressToCompleted() {
        User user = user(new UUID[0]);
        UserProgress progress = progress();
        Certification certification = certification();

        service.recordModulePassed(user, progress, certification, moduleOne);
        assertEquals(CompletionStatus.IN_PROGRESS, progress.getCompletionStatus());
        assertArrayEquals(new UUID[]{moduleOne}, user.getCompletedModuleIds());
        assertEquals(null, progress.getCompletionDate());

        service.recordModulePassed(user, progress, certification, moduleTwo);
        assertEquals(CompletionStatus.COMPLETED, progress.getCompletionStatus());
        assertArrayEquals(new UUID[]{moduleOne, moduleTwo}, user.getCompletedModuleIds());
        assertNotNull(progress.getCompletionDate());
    }

    private Certification certification() {
        Certification certification = new Certification();
        certification.setCertificationId(certificationId);
        certification.setModuleIds(List.of(moduleOne, moduleTwo));
        return certification;
    }

    private UserProgress progress() {
        UserProgress progress = new UserProgress();
        progress.setProgressId(UUID.randomUUID());
        progress.setUserId(userId);
        progress.setCertificationId(certificationId);
        progress.setCompletionStatus(CompletionStatus.NOT_STARTED);
        return progress;
    }

    private User user(UUID[] completed) {
        User user = new User();
        user.setUserId(userId);
        user.setCompletedModuleIds(completed);
        return user;
    }
}
