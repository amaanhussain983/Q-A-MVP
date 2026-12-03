package com.deloitte.qnaTracker.domain.certification.repository.mongo;

import com.deloitte.qnaTracker.domain.certification.document.Certification;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.UUID;

public interface CertificationRepository extends MongoRepository<Certification, UUID> {}
