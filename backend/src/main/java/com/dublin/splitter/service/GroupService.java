package com.dublin.splitter.service;

/*
 * TASK: Build the GroupService containing all business logic for groups and members.
 * REFERENCE FILE: Look at service/UserService.java and follow the exact same pattern.
 *
 * In this file, you must implement creating groups, reading groups, and managing group members.
 *
 * Step-by-step instructions:
 * 1. Annotate the class with @Service and @RequiredArgsConstructor.
 * 2. Inject `private final GroupRepository groupRepository;`,
 *    `private final GroupMemberRepository groupMemberRepository;`, and
 *    `private final UserRepository userRepository;`.
 * 3. Implement `getAllGroups()` with @Transactional(readOnly = true):
 *    Read from groupRepository.findAll() and map each Group to GroupResponseDTO.
 * 4. Implement `getGroupById(Long groupId)` with @Transactional(readOnly = true):
 *    Use groupRepository.findById(groupId). If not found, throw
 *    new ResponseStatusException(HttpStatus.NOT_FOUND, "Group not found").
 * 5. Implement `createGroup(CreateGroupRequestDTO request)` with @Transactional:
 *    - Find the creator using userRepository.findById(request.createdByUserId()) (throw 404 if missing).
 *    - Create and save the Group entity.
 *    - Also save a GroupMember row linking the creator to the new group so they are automatically a member.
 *    - Return GroupResponseDTO.
 * 6. Implement `addMember(Long groupId, AddGroupMemberRequestDTO request)` with @Transactional:
 *    - Verify the group exists (404 if not) and the user exists (404 if not).
 *    - Check groupMemberRepository.existsByGroupIdAndUserId(groupId, request.userId()).
 *      If true, throw new ResponseStatusException(HttpStatus.CONFLICT, "User is already in this group").
 *    - Save the new GroupMember.
 * 7. Implement `getGroupMembers(Long groupId)` returning List<UserResponseDTO>.
 * 8. Add a private helper `toResponseDTO(Group group)` just like in UserService.java.
 *
 * HOW TO CONTINUE:
 * Once GroupService.java is ready, expose these methods in controller/GroupController.java.
 */
public class GroupService {
    // TODO: Annotate with @Service + @RequiredArgsConstructor and implement the methods above.
}
