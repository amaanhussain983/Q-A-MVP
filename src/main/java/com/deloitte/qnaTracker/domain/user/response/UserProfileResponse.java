package com.deloitte.qnaTracker.domain.user.response;

import com.deloitte.qnaTracker.common.enums.Role;
import com.deloitte.qnaTracker.domain.user.entity.User;
import io.swagger.v3.oas.annotations.media.Schema;

import java.util.UUID;

@Schema(description = "Public user profile; never includes password material")
public record UserProfileResponse(UUID userId, String employeeId, String name, String email,
                                  Role role, String designation, String domain, String account) {
    public static UserProfileResponse from(User user) {
        return new UserProfileResponse(user.getUserId(), user.getEmployeeId(), user.getName(),
                user.getEmail(), user.getRole(), user.getDesignation(), user.getDomain(), user.getAccount());
    }
}
