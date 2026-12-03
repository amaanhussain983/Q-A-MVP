package com.deloitte.qnaTracker.domain.certification.service.read;

import com.deloitte.qnaTracker.common.exception.ResourceNotFoundException;
import com.deloitte.qnaTracker.domain.certification.document.CertificationModule;
import com.deloitte.qnaTracker.domain.certification.repository.mongo.CertificationModuleRepository;
import com.deloitte.qnaTracker.domain.certification.response.ModuleDetailResponse;
import com.deloitte.qnaTracker.domain.certification.service.write.SequentialUnlockingService;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
public class CertificationModuleReadService {
    private final CertificationModuleRepository moduleRepository;
    private final SequentialUnlockingService unlockingService;

    public CertificationModuleReadService(CertificationModuleRepository moduleRepository,
                                          SequentialUnlockingService unlockingService) {
        this.moduleRepository = moduleRepository;
        this.unlockingService = unlockingService;
    }

    public ModuleDetailResponse get(UUID userId, UUID certificationId, UUID moduleId) {
        unlockingService.ensureModuleUnlocked(userId, certificationId, moduleId);
        CertificationModule module = moduleRepository.findById(moduleId)
                .orElseThrow(() -> new ResourceNotFoundException("Module not found"));
        if (!certificationId.equals(module.getCertificationId())) {
            throw new ResourceNotFoundException("Module is not part of this certification");
        }
        return new ModuleDetailResponse(moduleId, module.getTitle(), module.getDescription(), module.getMaterials());
    }
}
