package com.dublin.splitter.dto;

/*
 * TASK: Build the response DTO for returning an expense and its splits from the API.
 * REFERENCE FILE: Look at dto/UserResponseDTO.java and follow the exact same pattern.
 *
 * In this file, you define what GET and POST endpoints in ExpenseController will return.
 * Remember: never return JPA entities directly from a Controller; always map them to DTOs.
 *
 * Step-by-step instructions:
 * 1. Change `public class ExpenseResponseDTO` into a Java 17 `record`:
 *    public record ExpenseResponseDTO( ... ) {}
 * 2. Add these fields inside the record:
 *    - Long id
 *    - Long groupId
 *    - Long paidByUserId
 *    - String paidByUserName
 *    - String description
 *    - BigDecimal amount
 *    - LocalDate expenseDate
 *    - LocalDateTime createdAt
 *    - List<ExpenseSplitResponseDTO> splits
 *
 * HOW TO CONTINUE:
 * Map your `Expense` and `List<ExpenseSplit>` entities to this DTO inside service/ExpenseService.java.
 */
public class ExpenseResponseDTO {
    // TODO: Replace this class with a Java record matching dto/UserResponseDTO.java.
}
