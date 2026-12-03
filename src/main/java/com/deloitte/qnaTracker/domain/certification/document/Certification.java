package com.deloitte.qnaTracker.domain.certification.document;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Document("certifications")
public class Certification {
    @Id
    private UUID certificationId;
    private String name;
    private String description;
    private String domain;
    private List<UUID> moduleIds = new ArrayList<>();

    public UUID getCertificationId() { return certificationId; }
    public void setCertificationId(UUID certificationId) { this.certificationId = certificationId; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getDomain() { return domain; }
    public void setDomain(String domain) { this.domain = domain; }
    public List<UUID> getModuleIds() { return moduleIds; }
    public void setModuleIds(List<UUID> moduleIds) { this.moduleIds = moduleIds; }
}
