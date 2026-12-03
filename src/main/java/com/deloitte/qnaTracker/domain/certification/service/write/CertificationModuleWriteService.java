package com.deloitte.qnaTracker.domain.certification.service.write;

import com.deloitte.qnaTracker.common.exception.ResourceNotFoundException;
import com.deloitte.qnaTracker.domain.certification.document.Certification;
import com.deloitte.qnaTracker.domain.certification.document.CertificationModule;
import com.deloitte.qnaTracker.domain.certification.dto.CreateModuleRequest;
import com.deloitte.qnaTracker.domain.certification.repository.mongo.CertificationModuleRepository;
import com.deloitte.qnaTracker.domain.certification.repository.mongo.CertificationRepository;
import com.deloitte.qnaTracker.security.annotation.IsAdmin;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.UUID;

@Service
@IsAdmin
public class CertificationModuleWriteService {
    private final CertificationRepository certificationRepository;
    private final CertificationModuleRepository moduleRepository;

    public CertificationModuleWriteService(CertificationRepository certificationRepository,
                                            CertificationModuleRepository moduleRepository) {
        this.certificationRepository = certificationRepository;
        this.moduleRepository = moduleRepository;
    }

    public CertificationModule create(UUID certificationId, CreateModuleRequest request) {
        Certification certification = certificationRepository.findById(certificationId)
                .orElseThrow(() -> new ResourceNotFoundException("Certification not found"));
        UUID moduleId = UUID.randomUUID();
        var materials = request.materials() == null ? new ArrayList<CertificationModule.LearningMaterial>()
                : request.materials().stream().map(material ->
                new CertificationModule.LearningMaterial(UUID.randomUUID(), material.title(), material.type(),
                        material.url(), material.content())).collect(java.util.stream.Collectors.toCollection(ArrayList::new));
        CertificationModule module = new CertificationModule();
        module.setModuleId(moduleId);
        module.setCertificationId(certificationId);
        module.setTitle(request.title().trim());
        module.setDescription(request.description());
        module.setMaterials(materials);
        moduleRepository.save(module);
        var moduleIds = new ArrayList<>(certification.getModuleIds());
        moduleIds.add(moduleId);
        certification.setModuleIds(moduleIds);
        certificationRepository.save(certification);
        return module;
    }
}
