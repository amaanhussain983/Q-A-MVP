package com.deloitte.qnaTracker.config;

import com.deloitte.qnaTracker.common.enums.Role;
import com.deloitte.qnaTracker.domain.user.entity.User;
import com.deloitte.qnaTracker.domain.user.repository.jpa.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.UUID;

@Configuration
public class AdminBootstrapConfiguration {
    private static final Logger log = LoggerFactory.getLogger(AdminBootstrapConfiguration.class);

    @Bean
    CommandLineRunner bootstrapAdmin(UserRepository userRepository, PasswordEncoder passwordEncoder,
                                    @Value("${APP_BOOTSTRAP_ADMIN_EMAIL:}") String email,
                                    @Value("${APP_BOOTSTRAP_ADMIN_PASSWORD:}") String password,
                                    @Value("${APP_BOOTSTRAP_ADMIN_EMPLOYEE_ID:ADMIN-INITIAL}") String employeeId,
                                    @Value("${APP_BOOTSTRAP_ADMIN_NAME:qnaTracker Administrator}") String name) {
        return args -> {
            if (!userRepository.findAllByRole(Role.ADMIN).isEmpty()) return;
            if (email.isBlank() && password.isBlank()) return;
            if (email.isBlank() || password.isBlank() || password.length() < 12) {
                throw new IllegalStateException(
                        "Set both APP_BOOTSTRAP_ADMIN_EMAIL and a 12-character APP_BOOTSTRAP_ADMIN_PASSWORD");
            }
            if (userRepository.existsByEmailIgnoreCase(email)
                    || userRepository.existsByEmployeeIdIgnoreCase(employeeId)) {
                throw new IllegalStateException("Bootstrap administrator identity conflicts with an existing user");
            }
            User admin = new User();
            admin.setUserId(UUID.randomUUID());
            admin.setEmployeeId(employeeId);
            admin.setName(name);
            admin.setEmail(email.trim());
            admin.setPasswordHash(passwordEncoder.encode(password));
            admin.setRole(Role.ADMIN);
            admin.setDesignation("Manager");
            userRepository.save(admin);
            log.info("Bootstrap administrator created");
        };
    }
}
