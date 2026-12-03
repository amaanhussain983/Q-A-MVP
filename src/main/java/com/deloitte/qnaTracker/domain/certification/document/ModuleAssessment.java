package com.deloitte.qnaTracker.domain.certification.document;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.List;
import java.util.UUID;

@Document("assessments")
public class ModuleAssessment {
    @Id
    private UUID assessmentId;
    private UUID certificationId;
    private UUID moduleId;
    private String title;
    private double passingScore;
    private List<Question> questions;

    public record Question(UUID questionId, String text, List<String> options,
                           String correctAnswer, String hint, String explanation) {}

    public UUID getAssessmentId() { return assessmentId; }
    public void setAssessmentId(UUID assessmentId) { this.assessmentId = assessmentId; }
    public UUID getCertificationId() { return certificationId; }
    public void setCertificationId(UUID certificationId) { this.certificationId = certificationId; }
    public UUID getModuleId() { return moduleId; }
    public void setModuleId(UUID moduleId) { this.moduleId = moduleId; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public double getPassingScore() { return passingScore; }
    public void setPassingScore(double passingScore) { this.passingScore = passingScore; }
    public List<Question> getQuestions() { return questions; }
    public void setQuestions(List<Question> questions) { this.questions = questions; }
}
