package com.deloitte.qnaTracker.domain.user.repository.jpa;

import com.deloitte.qnaTracker.common.enums.Role;
import com.deloitte.qnaTracker.domain.user.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface UserRepository extends JpaRepository<User, UUID> {
    Optional<User> findByEmailIgnoreCase(String email);
    boolean existsByEmailIgnoreCase(String email);
    boolean existsByEmployeeIdIgnoreCase(String employeeId);
    List<User> findAllByRole(Role role);
}
