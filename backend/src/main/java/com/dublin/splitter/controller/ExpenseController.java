package com.dublin.splitter.controller;

/*
 * TASK: Build the REST controller for expense and split endpoints (/api/expenses).
 * REFERENCE FILE: Look at controller/UserController.java and follow the exact same pattern.
 *
 * In this file, you expose HTTP endpoints so the frontend can create expenses, list group expenses,
 * and mark splits as settled.
 *
 * Step-by-step instructions:
 * 1. Annotate the class with @RestController, @RequestMapping("/api/expenses"), and @RequiredArgsConstructor.
 * 2. Inject `private final ExpenseService expenseService;`.
 * 3. Add these endpoints (just like GET and POST in UserController.java):
 *    - @PostMapping
 *      public ResponseEntity<ExpenseResponseDTO> createExpense(@Valid @RequestBody CreateExpenseRequestDTO request)
 *      -> returns ResponseEntity.status(HttpStatus.CREATED).body(...).
 *    - @GetMapping("/group/{groupId}")
 *      public ResponseEntity<List<ExpenseResponseDTO>> getExpensesByGroup(@PathVariable Long groupId)
 *      -> returns 200 OK.
 *    - @PatchMapping("/splits/{splitId}/settle")
 *      public ResponseEntity<ExpenseSplitResponseDTO> settleSplit(@PathVariable Long splitId)
 *      -> returns 200 OK.
 *
 * HOW TO CONTINUE:
 * After saving, run the Spring Boot app and test your endpoints against:
 * - POST http://localhost:8080/api/expenses
 * - GET  http://localhost:8080/api/expenses/group/1
 * - PATCH http://localhost:8080/api/expenses/splits/2/settle
 */
public class ExpenseController {
    // TODO: Annotate with @RestController + @RequestMapping("/api/expenses") and add the endpoints above.
}
