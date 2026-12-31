package com.dublin.splitter.dto;

/*
 * TASK: Build the response DTO for one member's split inside an expense.
 * REFERENCE FILE: Look at dto/UserResponseDTO.java and follow the exact same pattern.
 *
 * In this file, you define how each row from `expense_splits` will look inside the API JSON response.
 *
 * Step-by-step instructions:
 * 1. Change `public class ExpenseSplitResponseDTO` into a Java 17 `record`:
 *    public record ExpenseSplitResponseDTO( ... ) {}
 * 2. Add these fields inside the record:
 *    - Long id
 *    - Long userId
 *    - String userFullName
 *    - BigDecimal amountOwed
 *    - Boolean isSettled
 *
 * HOW TO CONTINUE:
 * Include `List<ExpenseSplitResponseDTO> splits` inside dto/ExpenseResponseDTO.java.
 */
public class ExpenseSplitResponseDTO {
    // TODO: Replace this class with a Java record matching dto/UserResponseDTO.java.
}
