package com.dublin.splitter.dto;

import java.time.LocalDateTime;

/*
 * TASK: Build the response DTO for returning group data to the frontend.
 * REFERENCE FILE: Look at dto/UserResponseDTO.java and follow the exact same pattern.
 *
 * In this file, you must define what the API returns when someone gets or creates a group.
 * Remember: never return JPA entities (Group) directly from a Controller; always map to a DTO.
 *
 * Step-by-step instructions:
 * 1. Change `public class GroupResponseDTO` into a Java 17 `record`:
 *    public record GroupResponseDTO( ... ) {}
 * 2. Add these fields inside the record:
 *    - Long id
 *    - String name
 *    - String description
 *    - Long createdByUserId
 *    - String createdByName
 *    - LocalDateTime createdAt
 *
 * HOW TO CONTINUE:
 * Map your `Group` entity to this `GroupResponseDTO` inside service/GroupService.java
 * (just like `toResponseDTO(User user)` in service/UserService.java).
 */
public record GroupResponseDTO(

    Long id,
    String name,
    String description,
    Long createdByUserId,
    String createdByName,
    LocalDateTime createdAt

) {

}

   


