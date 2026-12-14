package com.dublin.splitter.controller;

/*
 * TASK: Build the REST controller for group endpoints (/api/groups).
 * REFERENCE FILE: Look at controller/UserController.java and follow the exact same pattern.
 *
 * In this file, you expose HTTP endpoints so the frontend can create/list groups and manage members.
 *
 * Step-by-step instructions:
 * 1. Annotate the class with @RestController, @RequestMapping("/api/groups"), and @RequiredArgsConstructor.
 * 2. Inject `private final GroupService groupService;`.
 * 3. Add these endpoints (just like GET and POST in UserController.java):
 *    - @GetMapping
 *      public ResponseEntity<List<GroupResponseDTO>> getAllGroups() -> returns 200 OK.
 *    - @GetMapping("/{groupId}")
 *      public ResponseEntity<GroupResponseDTO> getGroupById(@PathVariable Long groupId) -> returns 200 OK.
 *    - @PostMapping
 *      public ResponseEntity<GroupResponseDTO> createGroup(@Valid @RequestBody CreateGroupRequestDTO request)
 *      -> returns ResponseEntity.status(HttpStatus.CREATED).body(...).
 *    - @GetMapping("/{groupId}/members")
 *      public ResponseEntity<List<UserResponseDTO>> getGroupMembers(@PathVariable Long groupId) -> returns 200 OK.
 *    - @PostMapping("/{groupId}/members")
 *      public ResponseEntity<Void> addMember(@PathVariable Long groupId, @Valid @RequestBody AddGroupMemberRequestDTO request)
 *      -> returns 201 Created.
 *
 * HOW TO CONTINUE:
 * After saving, run the Spring Boot app and test your endpoints with Postman, Thunder Client, or curl
 * against http://localhost:8080/api/groups.
 */
public class GroupController {
    // TODO: Annotate with @RestController + @RequestMapping("/api/groups") and add the endpoints above.
}
