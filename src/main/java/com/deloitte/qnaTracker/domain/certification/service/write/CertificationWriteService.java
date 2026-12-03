package com.deloitte.qnaTracker.domain.certification.service.write;

import com.deloitte.qnaTracker.domain.certification.document.Certification;
import com.deloitte.qnaTracker.domain.certification.dto.CreateCertificationRequest;
import com.deloitte.qnaTracker.domain.certification.repository.mongo.CertificationRepository;
import com.deloitte.qnaTracker.security.annotation.IsAdmin;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.UUID;

@Service
@IsAdmin
public class CertificationWriteService {
    private final CertificationRepository certificationRepository;

    public CertificationWriteService(CertificationRepository certificationRepository) {
        this.certificationRepository = certificationRepository;
    }

    public Certification create(CreateCertificationRequest request) {
        Certification certification = new Certification();
        certification.setCertificationId(UUID.randomUUID());
        certification.setName(request.name().trim());
        certification.setDescription(request.description());
        certification.setDomain(request.domain());
        certification.setModuleIds(new ArrayList<>());
        return certificationRepository.save(certification);
    }
}
