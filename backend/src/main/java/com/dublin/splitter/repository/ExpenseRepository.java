package com.dublin.splitter.repository;

import com.dublin.splitter.model.Expense;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

/**
 * Spring Data JPA repository for {@link Expense} entities.
 */
public interface ExpenseRepository extends JpaRepository<Expense, Long> {

    List<Expense> findByGroupIdOrderByExpenseDateDesc(Long groupId);

    List<Expense> findByPaidById(Long userId);
}
