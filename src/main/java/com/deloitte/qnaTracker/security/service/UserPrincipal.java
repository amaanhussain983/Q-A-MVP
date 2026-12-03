package com.deloitte.qnaTracker.security.service;

import com.deloitte.qnaTracker.common.enums.Role;
import com.deloitte.qnaTracker.domain.user.entity.User;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.List;
import java.util.UUID;

public record UserPrincipal(UUID userId, String email, String passwordHash, Role role, String employeeId)
        implements UserDetails {
    public static UserPrincipal from(User user) {
        return new UserPrincipal(user.getUserId(), user.getEmail(), user.getPasswordHash(),
                user.getRole(), user.getEmployeeId());
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(new SimpleGrantedAuthority("ROLE_" + role.name()));
    }

    @Override
    public String getPassword() {
        return passwordHash;
    }

    @Override
    public String getUsername() {
        return email;
    }
}
