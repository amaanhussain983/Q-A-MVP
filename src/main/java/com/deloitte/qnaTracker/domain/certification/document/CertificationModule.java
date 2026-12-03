package com.deloitte.qnaTracker.domain.certification.document;

import com.deloitte.qnaTracker.common.enums.MaterialType;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.List;
import java.util.UUID;

@Document("modules")
public class CertificationModule {
    @Id
    private UUID moduleId;
    private UUID certificationId;
    private String title;
    private String description;
    private List<LearningMaterial> materials;

    public record LearningMaterial(UUID materialId, String title, MaterialType type, String url, String content) {}

    public UUID getModuleId() { return moduleId; }
    public void setModuleId(UUID moduleId) { this.moduleId = moduleId; }
    public UUID getCertificationId() { return certificationId; }
    public void setCertificationId(UUID certificationId) { this.certificationId = certificationId; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public List<LearningMaterial> getMaterials() { return materials; }
    public void setMaterials(List<LearningMaterial> materials) { this.materials = materials; }
}
