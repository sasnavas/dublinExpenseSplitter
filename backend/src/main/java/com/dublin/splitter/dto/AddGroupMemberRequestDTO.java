package com.dublin.splitter.dto;

import jakarta.validation.constraints.NotNull;

/*
 * TASK: Build the request DTO for adding a member to an existing group.
 * REFERENCE FILE: Look at dto/CreateUserRequestDTO.java for how we write request records.
 *
 * In this file, you must define the JSON body that POST /api/groups/{groupId}/members will receive.
 *
 * Step-by-step instructions:
 * 1. Change `public class AddGroupMemberRequestDTO` into a Java 17 `record`:
 *    public record AddGroupMemberRequestDTO( ... ) {}
 * 2. Add one validated field:
 *    - @NotNull(message = "User ID is required") Long userId
 *
 * HOW TO CONTINUE:
 * Use this DTO in controller/GroupController.java and service/GroupService.java
 * to add users to the `group_members` table.
 */
public record AddGroupMemberRequestDTO(
        @NotNull(message = "User ID is required") Long userId) {

}
