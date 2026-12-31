package com.dublin.splitter.service;

/*
 * TASK: Build the ExpenseService containing all business logic for expenses and splits.
 * REFERENCE FILE: Look at service/UserService.java and follow the exact same pattern.
 *
 * In this file, you must handle creating an expense, dividing the amount among participants,
 * listing expenses for a group, and marking a split as settled.
 *
 * Step-by-step instructions:
 * 1. Annotate the class with @Service and @RequiredArgsConstructor.
 * 2. Inject these repositories as `private final` fields:
 *    ExpenseRepository, ExpenseSplitRepository, GroupRepository, GroupMemberRepository, UserRepository.
 * 3. Implement `createExpense(CreateExpenseRequestDTO request)` with @Transactional:
 *    - Check that the group exists (throw 404 NOT_FOUND if not).
 *    - Check that the payer (`paidByUserId`) exists and belongs to the group
 *      (using groupMemberRepository.existsByGroupIdAndUserId(...); throw 400 BAD_REQUEST if not a member).
 *    - Remove duplicate IDs from `request.participantUserIds()` and verify every participant is a member of the group.
 *    - Save the `Expense` entity first.
 *    - Calculate the equal share per person using BigDecimal:
 *      BigDecimal count = BigDecimal.valueOf(participants.size());
 *      BigDecimal share = request.amount().divide(count, 2, RoundingMode.HALF_UP);
 *      (Tip: adjust the first split by `request.amount().subtract(share.multiply(count))` so the total matches to the cent.)
 *    - For each participant, create an `ExpenseSplit`:
 *      set `isSettled = true` if the participant is the payer (`paidByUserId`), otherwise `false`.
 *    - Save all splits with expenseSplitRepository.saveAll(...) and return ExpenseResponseDTO.
 * 4. Implement `getExpensesByGroup(Long groupId)` with @Transactional(readOnly = true):
 *    Verify the group exists, load expenses with findByGroupIdOrderByExpenseDateDesc(groupId),
 *    and map each one (with its splits) to ExpenseResponseDTO.
 * 5. Implement `settleSplit(Long splitId)` with @Transactional:
 *    Find the split by ID (throw 404 if not found), set `isSettled = true`, save it, and return ExpenseSplitResponseDTO.
 *
 * HOW TO CONTINUE:
 * Once ExpenseService.java is ready, expose these methods in controller/ExpenseController.java.
 */
public class ExpenseService {
    // TODO: Annotate with @Service + @RequiredArgsConstructor and implement the methods above.
}
