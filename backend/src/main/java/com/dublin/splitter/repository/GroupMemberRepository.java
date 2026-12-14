package com.dublin.splitter.repository;

import com.dublin.splitter.model.GroupMember;
import com.dublin.splitter.model.GroupMemberId;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

/**
 * Spring Data JPA repository for {@link GroupMember} entities.
 */
public interface GroupMemberRepository extends JpaRepository<GroupMember, GroupMemberId> {

    List<GroupMember> findByGroupId(Long groupId);

    List<GroupMember> findByUserId(Long userId);

    boolean existsByGroupIdAndUserId(Long groupId, Long userId);
}
