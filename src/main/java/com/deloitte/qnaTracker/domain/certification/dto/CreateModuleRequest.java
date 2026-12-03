package com.deloitte.qnaTracker.domain.certification.dto;

import com.deloitte.qnaTracker.common.enums.MaterialType;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.util.List;

@Schema(description = "Module and learning materials appended to a certification's ordered modules")
public record CreateModuleRequest(@NotBlank @Size(max = 150) String title,
                                  @Size(max = 2000) String description,
                                  @Valid List<MaterialRequest> materials) {
    @Schema(description = "Learning resource attached to a module")
    public record MaterialRequest(@NotBlank String title, @NotNull MaterialType type,
                                  String url, String content) {}
}
