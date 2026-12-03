package com.deloitte.qnaTracker.domain.certification.service.read;

import com.deloitte.qnaTracker.common.enums.CompletionStatus;
import com.deloitte.qnaTracker.domain.certification.repository.jpa.AssessmentResultRepository;
import com.deloitte.qnaTracker.domain.certification.repository.jpa.UserProgressRepository;
import com.deloitte.qnaTracker.domain.certification.repository.mongo.CertificationRepository;
import com.deloitte.qnaTracker.domain.certification.response.EmployeeDashboardMetricsResponse;
import com.deloitte.qnaTracker.domain.user.service.read.UserReadService;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.Arrays;
import java.util.List;
import java.util.UUID;

@Service
public class LearningMetricsReadService {
    private final UserReadService userReadService;
    private final UserProgressRepository progressRepository;
    private final AssessmentResultRepository resultRepository;
    private final CertificationRepository certificationRepository;

    public LearningMetricsReadService(UserReadService userReadService, UserProgressRepository progressRepository,
                                      AssessmentResultRepository resultRepository,
                                      CertificationRepository certificationRepository) {
        this.userReadService = userReadService;
        this.progressRepository = progressRepository;
        this.resultRepository = resultRepository;
        this.certificationRepository = certificationRepository;
    }

    public EmployeeDashboardMetricsResponse get(UUID userId) {
        var user = userReadService.get(userId);
        var progress = progressRepository.findAllByUserId(userId);
        long completed = progress.stream()
                .filter(item -> item.getCompletionStatus() == CompletionStatus.COMPLETED).count();
        long totalModules = certificationRepository.findAll().stream()
                .mapToLong(cert -> cert.getModuleIds().size()).sum();
        long completedModules = Arrays.stream(user.getCompletedModuleIds()).distinct().count();
        List<LocalDate> dates = resultRepository.findAllByUserIdOrderByTakenAtDesc(userId).stream()
                .filter(result -> result.getTakenAt() != null)
                .map(result -> result.getTakenAt().toLocalDate()).distinct()
                .toList();
        int streak = 0;
        if (!dates.isEmpty() && !dates.get(0).isBefore(LocalDate.now().minusDays(1))) {
            LocalDate expected = dates.get(0);
            for (LocalDate date : dates) {
                if (!date.equals(expected)) break;
                streak++;
                expected = expected.minusDays(1);
            }
        }
        return new EmployeeDashboardMetricsResponse(progress.size(), completed, completedModules, totalModules, streak);
    }
}
