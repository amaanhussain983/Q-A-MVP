package com.deloitte.qnaTracker.domain.user.service.write;

import com.deloitte.qnaTracker.common.enums.Role;
import com.deloitte.qnaTracker.common.exception.DuplicateResourceException;
import com.deloitte.qnaTracker.common.exception.ResourceNotFoundException;
import com.deloitte.qnaTracker.domain.user.dto.AdminUpdateUserRequest;
import com.deloitte.qnaTracker.domain.user.dto.RegisterRequest;
import com.deloitte.qnaTracker.domain.user.dto.ResetPasswordRequest;
import com.deloitte.qnaTracker.domain.user.entity.User;
import com.deloitte.qnaTracker.domain.user.repository.jpa.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Locale;
import java.util.UUID;

@Service
public class UserWriteService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserWriteService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public User register(RegisterRequest request) {
        if (userRepository.existsByEmailIgnoreCase(request.email())) {
            throw new DuplicateResourceException("Email is already registered");
        }
        if (userRepository.existsByEmployeeIdIgnoreCase(request.employeeId())) {
            throw new DuplicateResourceException("Employee ID is already registered");
        }
        User user = new User();
        user.setUserId(UUID.randomUUID());
        user.setEmployeeId(request.employeeId().trim());
        user.setName(request.name().trim());
        user.setEmail(request.email().trim().toLowerCase(Locale.ROOT));
        user.setPasswordHash(passwordEncoder.encode(request.password()));
        user.setRole(Role.EMPLOYEE);
        user.setDesignation(request.designation().trim());
        user.setDomain(request.domain());
        user.setAccount(request.account());
        return userRepository.save(user);
    }

    @Transactional
    public void resetPassword(String email, ResetPasswordRequest request) {
        User user = userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        if (!passwordEncoder.matches(request.currentPassword(), user.getPasswordHash())) {
            throw new IllegalArgumentException("Current password is incorrect");
        }
        user.setPasswordHash(passwordEncoder.encode(request.newPassword()));
    }

    @Transactional
    public User updateByAdmin(UUID userId, AdminUpdateUserRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        userRepository.findByEmailIgnoreCase(request.email())
                .filter(existing -> !existing.getUserId().equals(userId))
                .ifPresent(existing -> { throw new DuplicateResourceException("Email is already in use"); });
        if (userRepository.existsByEmployeeIdIgnoreCase(request.employeeId())
                && !user.getEmployeeId().equalsIgnoreCase(request.employeeId())) {
            throw new DuplicateResourceException("Employee ID is already in use");
        }
        user.setEmployeeId(request.employeeId().trim());
        user.setName(request.name().trim());
        user.setEmail(request.email().trim().toLowerCase(Locale.ROOT));
        user.setDesignation(request.designation().trim());
        user.setDomain(request.domain());
        user.setAccount(request.account());
        user.setRole(request.role());
        return user;
    }
}
