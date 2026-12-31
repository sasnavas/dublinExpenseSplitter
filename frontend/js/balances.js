/**
 * Balances & KPI Summary Module (Assigned to Frontend Developer 2).
 *
 * TASK: Calculate KPI cards and render the Member Balances & Settle Up widget.
 * REFERENCE FILES:
 * - frontend/js/login.js (how we use async/await and update DOM elements cleanly)
 * - frontend/js/api.js (use ACTIVE_GROUP_ID, fetchGroupExpenses, settleExpenseSplit)
 *
 * Note: To keep the backend simple, calculate balances on the frontend from `fetchGroupExpenses(ACTIVE_GROUP_ID)`:
 * - Total Group Spend: sum of `expense.amount` for all expenses in the group -> update `#kpi-total-spend`.
 * - You Are Owed: sum of `split.amountOwed` where `expense.paidByUserId === currentUser.id`,
 *   `split.userId !== currentUser.id`, and `!split.isSettled` -> update `#kpi-you-are-owed`.
 * - You Owe: sum of `split.amountOwed` where `expense.paidByUserId !== currentUser.id`,
 *   `split.userId === currentUser.id`, and `!split.isSettled` -> update `#kpi-you-owe`.
 *
 * Step-by-step instructions:
 * 1. Inside `initBalancesSection(currentUser)`:
 *    - Call `await fetchGroupExpenses(ACTIVE_GROUP_ID)`.
 *    - Compute the 3 KPI totals above and format numbers in Euros (`€0.00`).
 *    - Compute net balance per flatmate relative to `currentUser.id` and render them inside `#balances-container`.
 * 2. Add a "Settle Up" button on unsettled splits owed by or to `currentUser` that calls
 *    `await settleExpenseSplit(splitId)` (`PATCH /api/expenses/splits/{splitId}/settle`) and refreshes the view.
 */

/**
 * Entry point called automatically by dashboard.js after checking the logged-in user.
 *
 * @param {{id: number, fullName: string, email: string}} currentUser
 */
async function initBalancesSection(currentUser) {
    // TODO (Frontend Dev 2): Compute KPIs (#kpi-total-spend, #kpi-you-are-owed, #kpi-you-owe) and render #balances-container.
    void currentUser;
}
