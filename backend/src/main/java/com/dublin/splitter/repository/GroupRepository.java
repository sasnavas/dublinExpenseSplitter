package com.dublin.splitter.repository;

import com.dublin.splitter.model.Group;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

/**
 * Spring Data JPA repository for {@link Group} entities.
 */
public interface GroupRepository extends JpaRepository<Group, Long> {

    List<Group> findByCreatedById(Long userId);
}
