package com.dublin.splitter.service;

import com.dublin.splitter.dto.GroupResponseDTO;
import com.dublin.splitter.model.Group;
import com.dublin.splitter.repository.GroupMemberRepository;
import com.dublin.splitter.repository.GroupRepository;
import com.dublin.splitter.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import com.dublin.splitter.dto.CreateGroupRequestDTO;
import com.dublin.splitter.model.GroupMember;
import com.dublin.splitter.model.GroupMemberId;
import com.dublin.splitter.model.User;
import com.dublin.splitter.dto.UserResponseDTO;
import com.dublin.splitter.dto.AddGroupMemberRequestDTO;


import java.util.List;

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
@Service
@RequiredArgsConstructor
public class GroupService {

    private final GroupRepository groupRepository;
    private final GroupMemberRepository groupMemberRepository;
    private final UserRepository userRepository;

    @Transactional(readOnly = true)
    public List<GroupResponseDTO> getAllGroups() {
        return groupRepository.findAll()
                .stream()
                .map(this::toResponseDTO)
                .toList();
    }

    @Transactional(readOnly = true)
    public GroupResponseDTO getGroupById(Long groupId) {
        Group group = groupRepository.findById(groupId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Group not found"));
        return toResponseDTO(group);
    }

    @Transactional
    public GroupResponseDTO createGroup(CreateGroupRequestDTO request) {
        User creator = userRepository.findById(request.createdByUserId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found"));

        Group group = new Group();
        group.setName(request.name());
        group.setDescription(request.description());
        group.setCreatedBy(creator);
        Group savedGroup = groupRepository.save(group);

        GroupMember member = new GroupMember();
        member.setId(new GroupMemberId(savedGroup.getId(), creator.getId()));
        member.setGroup(savedGroup);
        member.setUser(creator);
        groupMemberRepository.save(member);

        return toResponseDTO(savedGroup);
    }

    @Transactional(readOnly = true)
    public List<UserResponseDTO> getGroupMembers(Long groupId) {
        if (!groupRepository.existsById(groupId)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Group not found"

            );

        }

        return groupMemberRepository.findByGroupId(groupId)
                .stream()
                .map(GroupMember::getUser)
                .map(this::toUserResponseDTO)
                .toList();
    }

    @Transactional
    public UserResponseDTO addMember(Long groupId, AddGroupMemberRequestDTO request) {
        Group group = groupRepository.findById(groupId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Group not found"));

        User user = userRepository.findById(request.userId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found"));

        if (groupMemberRepository.existsByGroupIdAndUserId(groupId, request.userId())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "User is already in this group");
        }

        GroupMember member = new GroupMember();
        member.setId(new GroupMemberId(group.getId(), user.getId()));
        member.setGroup(group);
        member.setUser(user);
        groupMemberRepository.save(member);

        return toUserResponseDTO(user);
    }

    private GroupResponseDTO toResponseDTO(Group group) {
        return new GroupResponseDTO(
                group.getId(),
                group.getName(),
                group.getDescription(),
                group.getCreatedBy().getId(),
                group.getCreatedBy().getFullName(),
                group.getCreatedAt()

        );

    }

    private UserResponseDTO toUserResponseDTO(User user) {
        return new UserResponseDTO(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getCreatedAt()

        );

    }
}
