package com.deloitte.qnaTracker.domain.certification.response;

import com.deloitte.qnaTracker.domain.certification.document.CertificationModule;
import io.swagger.v3.oas.annotations.media.Schema;

import java.util.List;
import java.util.UUID;

@Schema(description = "Unlocked module and associated learning resources")
public record ModuleDetailResponse(UUID moduleId, String title, String description,
                                   List<CertificationModule.LearningMaterial> materials) {}
