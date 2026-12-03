package com.deloitte.qnaTracker.domain.certification.repository.mongo;

import com.deloitte.qnaTracker.domain.certification.document.ModuleAssessment;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface ModuleAssessmentRepository extends MongoRepository<ModuleAssessment, UUID> {
    Optional<ModuleAssessment> findByModuleId(UUID moduleId);
    List<ModuleAssessment> findAllByCertificationId(UUID certificationId);
}
