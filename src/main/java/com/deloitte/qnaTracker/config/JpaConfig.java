package com.deloitte.qnaTracker.config;

import com.deloitte.qnaTracker.domain.certification.repository.jpa.AssessmentResultRepository;
import com.deloitte.qnaTracker.domain.certification.repository.jpa.UserProgressRepository;
import com.deloitte.qnaTracker.domain.interview.repository.jpa.MockInterviewResultRepository;
import com.deloitte.qnaTracker.domain.user.repository.jpa.UserRepository;
import org.springframework.boot.persistence.autoconfigure.EntityScan;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@Configuration
@EntityScan(basePackages = "com.deloitte.qnaTracker.domain")
@EnableJpaRepositories(basePackageClasses = {
        UserRepository.class,
        UserProgressRepository.class,
        AssessmentResultRepository.class,
        MockInterviewResultRepository.class
})
public class JpaConfig {}
