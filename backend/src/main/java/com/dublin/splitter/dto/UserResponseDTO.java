package com.dublin.splitter.dto;

import java.time.LocalDateTime;

/**
 * Public user representation returned by the API (omits {@code passwordHash}).
 */
public record UserResponseDTO(
        Long id,
        String fullName,
        String email,
        LocalDateTime createdAt
) {
}

