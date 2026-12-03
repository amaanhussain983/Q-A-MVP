package com.deloitte.qnaTracker.domain.certification.response;

import com.deloitte.qnaTracker.common.enums.CompletionStatus;
import com.deloitte.qnaTracker.domain.certification.document.Certification;
import io.swagger.v3.oas.annotations.media.Schema;

import java.util.List;
import java.util.UUID;

@Schema(description = "Certification and the employee's module completion counts")
public record CertificationSummaryResponse(UUID certificationId, String name, String description, String domain,
                                           List<UUID> moduleIds, int moduleCount,
                                           int completedModuleCount, CompletionStatus status) {
    public static CertificationSummaryResponse from(Certification certification, int completed,
                                                     CompletionStatus status) {
        return new CertificationSummaryResponse(certification.getCertificationId(), certification.getName(),
                certification.getDescription(), certification.getDomain(), List.copyOf(certification.getModuleIds()),
                certification.getModuleIds().size(), completed, status);
    }
}
