package com.deloitte.qnaTracker.config;

import com.deloitte.qnaTracker.domain.certification.repository.mongo.CertificationModuleRepository;
import com.deloitte.qnaTracker.domain.certification.repository.mongo.CertificationRepository;
import com.deloitte.qnaTracker.domain.certification.repository.mongo.ModuleAssessmentRepository;
import com.deloitte.qnaTracker.domain.interview.repository.mongo.InterviewQuestionRepository;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.mongodb.config.EnableMongoAuditing;
import org.springframework.data.mongodb.repository.config.EnableMongoRepositories;

@Configuration
@EnableMongoRepositories(basePackageClasses = {
        CertificationRepository.class,
        CertificationModuleRepository.class,
        ModuleAssessmentRepository.class,
        InterviewQuestionRepository.class
})
@EnableMongoAuditing
public class MongoConfig {}
