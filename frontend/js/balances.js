/**
 * Balances & KPI Summary Module.
 *
 * Card 6 (FE-01): calculates and renders the three KPI cards
 * (#kpi-total-spend, #kpi-you-are-owed, #kpi-you-owe) from the group expenses.
 *
 * Card 9 (FE-03) will render the per-flatmate balances and "Settle Up" widget
 * inside #balances-container using settleExpenseSplit(splitId).
 *
 * Balances are calculated on the frontend from fetchGroupExpenses(ACTIVE_GROUP_ID)
 * to keep the backend simple until the dedicated net-balance endpoint exists.
 */

let kpiListenerBound = false;

/**
 * Adds up a list of euro amounts using integer cents to avoid float drift.
 *
 * @param {number[]} amounts
 * @returns {number} Total in euros.
 */
function sumToEuros(amounts) {
    const totalCents = amounts.reduce((cents, value) => {
        const numeric = Number(value);
        if (!Number.isFinite(numeric)) {
            return cents;
        }
        return cents + Math.round(numeric * 100);
    }, 0);
    return totalCents / 100;
}

/**
 * Computes the three dashboard KPI totals for the logged-in user.
 *
 * - Total Group Spend: every expense amount in the group.
 * - You Are Owed: unsettled splits other people owe on expenses paid by the user.
 * - You Owe: the user's own unsettled splits on expenses paid by someone else.
 *
 * @param {{id: number}} currentUser
 * @param {Array<{paidByUserId: number, amount: number, splits?: Array}>} expenses
 * @returns {{totalSpend: number, owedToYou: number, youOwe: number, expenseCount: number}}
 */
function calculateKpis(currentUser, expenses) {
    const list = Array.isArray(expenses) ? expenses : [];

    const totalSpend = sumToEuros(list.map((expense) => expense.amount));
    let owedToYouCents = 0;
    let youOweCents = 0;

    list.forEach((expense) => {
        const paidByMe = expense.paidByUserId === currentUser.id;
        const splits = Array.isArray(expense.splits) ? expense.splits : [];

        splits.forEach((split) => {
            if (split.isSettled) {
                return;
            }

            const amountCents = Math.round(Number(split.amountOwed || 0) * 100);

            if (paidByMe && split.userId !== currentUser.id) {
                owedToYouCents += amountCents;
            } else if (!paidByMe && split.userId === currentUser.id) {
                youOweCents += amountCents;
            }
        });
    });

    return {
        totalSpend,
        owedToYou: owedToYouCents / 100,
        youOwe: youOweCents / 100,
        expenseCount: list.length,
    };
}

/**
 * Updates one KPI value and its supporting hint line.
 *
 * @param {string} valueId
 * @param {string} hintId
 * @param {string} value
 * @param {string} hint
 */
function renderKpiCard(valueId, hintId, value, hint) {
    const valueEl = document.getElementById(valueId);
    const hintEl = document.getElementById(hintId);

    if (valueEl) {
        valueEl.textContent = value;
    }
    if (hintEl) {
        hintEl.textContent = hint;
    }
}

/**
 * Fetches group expenses and renders the KPI cards.
 *
 * @param {{id: number, fullName: string}} currentUser
 */
async function loadKpiSummary(currentUser) {
    try {
        const expenses = await fetchGroupExpenses(ACTIVE_GROUP_ID);
        const kpis = calculateKpis(currentUser, expenses);

        renderKpiCard(
            "kpi-total-spend",
            "kpi-total-spend-hint",
            formatEuro(kpis.totalSpend),
            kpis.expenseCount === 1
                ? "1 expense recorded"
                : `${kpis.expenseCount} expenses recorded`
        );

        renderKpiCard(
            "kpi-you-are-owed",
            "kpi-you-are-owed-hint",
            formatEuro(kpis.owedToYou),
            kpis.owedToYou > 0 ? "Pending from your flatmates" : "No incoming balances"
        );

        renderKpiCard(
            "kpi-you-owe",
            "kpi-you-owe-hint",
            formatEuro(kpis.youOwe),
            kpis.youOwe > 0 ? "Remember to settle up soon" : "You are all settled up"
        );
    } catch (error) {
        console.error("Failed to load KPI summary:", error);
        renderKpiCard("kpi-total-spend", "kpi-total-spend-hint", "\u2014", "Could not load group data");
        renderKpiCard("kpi-you-are-owed", "kpi-you-are-owed-hint", "\u2014", "Could not load balances");
        renderKpiCard("kpi-you-owe", "kpi-you-owe-hint", "\u2014", "Could not load balances");
    }
}

/**
 * Entry point called automatically by dashboard.js after checking the logged-in user.
 * Card 9 will extend this function with the balances list and settle-up actions.
 *
 * @param {{id: number, fullName: string, email: string}} currentUser
 */
async function initBalancesSection(currentUser) {
    if (!currentUser) {
        return;
    }

    // When an expense is created (Card 7), refresh the KPI totals without a full page reload.
    if (!kpiListenerBound) {
        kpiListenerBound = true;
        document.addEventListener("expenses:changed", () => {
            loadKpiSummary(currentUser);
        });
    }

    await loadKpiSummary(currentUser);
}
