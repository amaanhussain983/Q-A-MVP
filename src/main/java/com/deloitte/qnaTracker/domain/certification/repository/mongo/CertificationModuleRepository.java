package com.deloitte.qnaTracker.domain.certification.repository.mongo;

import com.deloitte.qnaTracker.domain.certification.document.CertificationModule;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;
import java.util.UUID;

public interface CertificationModuleRepository extends MongoRepository<CertificationModule, UUID> {
    List<CertificationModule> findAllByCertificationId(UUID certificationId);
}
