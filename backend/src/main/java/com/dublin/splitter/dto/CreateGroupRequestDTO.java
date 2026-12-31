package com.dublin.splitter.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;


/*
 * TASK: Build the request DTO for creating a new group.
 * REFERENCE FILE: Look at dto/CreateUserRequestDTO.java and follow the exact same pattern.
 *
 * In this file, you must define the JSON body that POST /api/groups will receive.
 *
 * Step-by-step instructions:
 * 1. Change `public class CreateGroupRequestDTO` into a Java 17 `record`:
 *    public record CreateGroupRequestDTO( ... ) {}
 * 2. Add these fields inside the record with Jakarta Validation annotations:
 *    - @NotBlank(message = "Group name is required") String name
 *    - @Size(max = 255, message = "Description must be at most 255 characters") String description
 *    - @NotNull(message = "Creator user ID is required") Long createdByUserId
 *
 * HOW TO CONTINUE:
 * Continue with dto/GroupResponseDTO.java, then use both DTOs in service/GroupService.java
 * and controller/GroupController.java.
 */
public record CreateGroupRequestDTO(
    @NotBlank(message = "Group name is required")
    String name,

    @Size(max = 255, message = "Description must be at most 255 characters")
    String description,

    @NotNull(message = "Creator user ID is required")
    Long createdByUserId

)
 {

}
