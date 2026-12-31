/**
 * Expenses Module (Assigned to Frontend Developer 1).
 *
 * TASK: Build the Recent Expenses list and the "+ Add Expense" modal workflow.
 * REFERENCE FILES:
 * - frontend/js/login.js (how we use async/await and build DOM elements safely)
 * - frontend/js/api.js (use ACTIVE_GROUP_ID, fetchGroupExpenses, fetchGroupMembers, createExpense)
 *
 * Step-by-step instructions:
 * 1. Inside `initExpensesSection(currentUser)`:
 *    - Call `await fetchGroupExpenses(ACTIVE_GROUP_ID)` to load expenses from GET /api/expenses/group/1.
 *    - Render each expense inside `#expenses-container` (description, date, paidByUserName, amount in EUR, and status).
 * 2. Wire `#open-add-expense-btn` to open the Add Expense modal you implement in `dashboard.html`.
 * 3. Inside the modal form:
 *    - Load flatmates using `fetchGroupMembers(ACTIVE_GROUP_ID)` to show checkboxes for `participantUserIds`.
 *    - On submit, call `await createExpense({ groupId: ACTIVE_GROUP_ID, paidByUserId: currentUser.id, description, amount, expenseDate, participantUserIds })`.
 *    - Close the modal and refresh both `initExpensesSection(currentUser)` and `initBalancesSection(currentUser)`.
 */

/**
 * Entry point called automatically by dashboard.js after checking the logged-in user.
 *
 * @param {{id: number, fullName: string, email: string}} currentUser
 */
async function initExpensesSection(currentUser) {
    // TODO (Frontend Dev 1): Load and render expenses in #expenses-container and wire #open-add-expense-btn.
    void currentUser;
}
