package com.dublin.splitter.dto;

/*
 * TASK: Build the request DTO for creating a new shared expense.
 * REFERENCE FILE: Look at dto/CreateUserRequestDTO.java and follow the exact same pattern.
 *
 * In this file, you define the JSON body that POST /api/expenses will receive.
 *
 * Step-by-step instructions:
 * 1. Change `public class CreateExpenseRequestDTO` into a Java 17 `record`:
 *    public record CreateExpenseRequestDTO( ... ) {}
 * 2. Add these validated fields inside the record:
 *    - @NotNull(message = "Group ID is required") Long groupId
 *    - @NotNull(message = "Payer user ID is required") Long paidByUserId
 *    - @NotBlank(message = "Description is required") @Size(max = 200) String description
 *    - @NotNull(message = "Amount is required") @DecimalMin("0.01") BigDecimal amount
 *    - @NotNull(message = "Expense date is required") LocalDate expenseDate
 *    - @NotEmpty(message = "At least one participant is required") List<Long> participantUserIds
 *
 * HOW TO CONTINUE:
 * Next, complete dto/ExpenseSplitResponseDTO.java and dto/ExpenseResponseDTO.java,
 * then use them in service/ExpenseService.java and controller/ExpenseController.java.
 */
public class CreateExpenseRequestDTO {
    // TODO: Replace this class with a Java record matching dto/CreateUserRequestDTO.java.
}
