/**
 * Expenses Module (Card 7 / FE-02).
 *
 * Builds the dynamic Recent Expenses list inside #expenses-section and powers
 * the "+ Add Expense" modal:
 * - loads flatmates with fetchGroupMembers(ACTIVE_GROUP_ID),
 * - shows a live equal-split preview while filling the form,
 * - submits with createExpense(...) (POST /api/expenses),
 * - refreshes the list and broadcasts "expenses:changed" so the KPI cards reload.
 */

let currentUser = null;
let groupMembers = [];
let modalWired = false;

/**
 * Creates a Material icon span.
 *
 * @param {string} iconName
 * @returns {HTMLSpanElement}
 */
function createIcon(iconName) {
    const icon = document.createElement("span");
    icon.className = "material-symbols-outlined text-[20px]";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = iconName;
    return icon;
}

/**
 * Decides the right-hand status chip for one expense from the current user's view.
 *
 * @param {{paidByUserId: number, splits?: Array}} expense
 * @param {{id: number}} user
 * @returns {{label: string, className: string}}
 */
function getExpenseStatus(expense, user) {
    if (expense.paidByUserId === user.id) {
        return {
            label: "You paid",
            className: "bg-primary-tint text-on-primary-tint",
        };
    }

    const mySplit = (expense.splits || []).find((split) => split.userId === user.id);

    if (mySplit && mySplit.isSettled) {
        return {
            label: "Settled",
            className: "bg-surface text-on-surface-muted border border-border-subtle",
        };
    }

    if (mySplit) {
        return {
            label: `You owe ${formatEuro(mySplit.amountOwed)}`,
            className: "bg-terracotta-tint text-on-terracotta-tint",
        };
    }

    return {
        label: "Shared",
        className: "bg-surface text-on-surface-muted border border-border-subtle",
    };
}

/**
 * Builds one recent-expense list row using DOM APIs so user content is never injected as HTML.
 *
 * @param {Object} expense
 * @returns {HTMLLIElement}
 */
function buildExpenseRow(expense) {
    const row = document.createElement("li");
    row.className = "flex items-start sm:items-center justify-between gap-md py-md first:pt-0 last:pb-0";

    const left = document.createElement("div");
    left.className = "flex items-start gap-md min-w-0";

    const iconWrap = document.createElement("span");
    iconWrap.className =
        "w-10 h-10 rounded-full bg-primary-tint text-on-primary-tint flex items-center justify-center shrink-0";
    iconWrap.appendChild(createIcon("receipt_long"));

    const textWrap = document.createElement("div");
    textWrap.className = "min-w-0";

    const description = document.createElement("p");
    description.className = "font-title text-title-md text-on-surface truncate";
    description.textContent = expense.description || "Untitled expense";

    const meta = document.createElement("p");
    meta.className = "font-body text-body-sm text-on-surface-muted mt-xs";
    const payerName = expense.paidByUserName || "Unknown";
    const dateLabel = formatExpenseDate(expense.expenseDate);
    meta.textContent = dateLabel ? `Paid by ${payerName} \u00B7 ${dateLabel}` : `Paid by ${payerName}`;

    textWrap.appendChild(description);
    textWrap.appendChild(meta);
    left.appendChild(iconWrap);
    left.appendChild(textWrap);

    const right = document.createElement("div");
    right.className = "flex flex-col items-end gap-xs shrink-0";

    const amount = document.createElement("span");
    amount.className = "font-label text-label-lg text-on-surface tabular-nums whitespace-nowrap";
    amount.textContent = formatEuro(expense.amount);

    const status = getExpenseStatus(expense, currentUser);
    const chip = document.createElement("span");
    chip.className = `inline-flex items-center rounded-full px-sm py-xs font-label text-label-sm whitespace-nowrap ${status.className}`;
    chip.textContent = status.label;

    right.appendChild(amount);
    right.appendChild(chip);

    row.appendChild(left);
    row.appendChild(right);
    return row;
}

/**
 * Renders the loading state inside #expenses-container.
 */
function renderExpensesLoading() {
    const container = document.getElementById("expenses-container");
    if (!container) {
        return;
    }
    container.innerHTML = "";

    const message = document.createElement("p");
    message.className = "text-center font-body text-body-sm text-on-surface-muted py-xl";
    message.textContent = "Loading expenses\u2026";
    container.appendChild(message);
}

/**
 * Renders the empty state when the group has no expenses yet.
 */
function renderExpensesEmpty() {
    const container = document.getElementById("expenses-container");
    if (!container) {
        return;
    }
    container.innerHTML = "";

    const wrap = document.createElement("div");
    wrap.className = "flex flex-col items-center text-center gap-sm py-xl";

    const iconWrap = document.createElement("span");
    iconWrap.className =
        "w-12 h-12 rounded-full bg-surface text-on-surface-muted flex items-center justify-center";
    iconWrap.appendChild(createIcon("receipt_long"));
    iconWrap.querySelector(".material-symbols-outlined").classList.remove("text-[20px]");
    iconWrap.querySelector(".material-symbols-outlined").classList.add("text-[24px]");

    const title = document.createElement("p");
    title.className = "font-title text-title-md text-on-surface";
    title.textContent = "No expenses yet";

    const hint = document.createElement("p");
    hint.className = "font-body text-body-sm text-on-surface-muted max-w-xs";
    hint.textContent = "Use the + Add Expense button to record the first shared bill.";

    wrap.appendChild(iconWrap);
    wrap.appendChild(title);
    wrap.appendChild(hint);
    container.appendChild(wrap);
}

/**
 * Renders an error state with a retry action.
 *
 * @param {string} message
 */
function renderExpensesError(message) {
    const container = document.getElementById("expenses-container");
    if (!container) {
        return;
    }
    container.innerHTML = "";

    const wrap = document.createElement("div");
    wrap.className = "flex flex-col items-center text-center gap-md py-xl";

    const errorBox = document.createElement("p");
    errorBox.className =
        "w-full rounded-md bg-terracotta-tint text-on-terracotta-tint px-md py-sm font-body text-body-sm";
    errorBox.textContent = `Could not load expenses: ${message}`;

    const retryButton = document.createElement("button");
    retryButton.type = "button";
    retryButton.className =
        "inline-flex items-center justify-center rounded-full border border-border-subtle bg-surface-card px-lg py-sm font-label text-label-md text-on-surface hover:bg-surface-hover";
    retryButton.textContent = "Try again";
    retryButton.addEventListener("click", () => loadExpenses());

    wrap.appendChild(errorBox);
    wrap.appendChild(retryButton);
    container.appendChild(wrap);
}

/**
 * Fetches and renders all expenses for the active group.
 */
async function loadExpenses() {
    renderExpensesLoading();

    try {
        const expenses = await fetchGroupExpenses(ACTIVE_GROUP_ID);
        const container = document.getElementById("expenses-container");
        if (!container) {
            return;
        }
        container.innerHTML = "";

        if (!Array.isArray(expenses) || expenses.length === 0) {
            renderExpensesEmpty();
            return;
        }

        const list = document.createElement("ul");
        list.className = "divide-y divide-border-subtle";
        expenses.forEach((expense) => list.appendChild(buildExpenseRow(expense)));
        container.appendChild(list);
    } catch (error) {
        console.error("Failed to load expenses:", error);
        renderExpensesError(error.message || "Unknown error");
    }
}

/**
 * Populates the "Paid by" select with group members.
 */
function renderPayerOptions() {
    const select = document.getElementById("expense-paid-by");
    if (!select) {
        return;
    }
    select.innerHTML = "";

    if (groupMembers.length === 0) {
        const option = document.createElement("option");
        option.value = "";
        option.textContent = "No flatmates found";
        select.appendChild(option);
        return;
    }

    groupMembers.forEach((member) => {
        const option = document.createElement("option");
        option.value = String(member.id);
        option.textContent = member.fullName;
        if (currentUser && member.id === currentUser.id) {
            option.selected = true;
        }
        select.appendChild(option);
    });
}

/**
 * Renders the member split checkboxes, all selected by default.
 */
function renderMemberCheckboxes() {
    const container = document.getElementById("expense-members");
    if (!container) {
        return;
    }
    container.innerHTML = "";

    if (groupMembers.length === 0) {
        const message = document.createElement("p");
        message.className = "font-body text-body-sm text-on-surface-muted py-xs";
        message.textContent = "No flatmates available to split with.";
        container.appendChild(message);
        return;
    }

    groupMembers.forEach((member) => {
        const label = document.createElement("label");
        label.className =
            "flex items-center gap-sm rounded-md border border-border-subtle bg-surface-card px-md py-sm cursor-pointer hover:bg-surface-hover has-[:checked]:border-primary has-[:checked]:bg-primary-tint";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.name = "participantUserIds";
        checkbox.value = String(member.id);
        checkbox.checked = true;
        checkbox.className = "h-4 w-4 rounded border-border-subtle text-primary accent-primary focus:ring-primary";

        const name = document.createElement("span");
        name.className = "font-body text-body-md text-on-surface truncate";
        name.textContent = member.fullName;

        label.appendChild(checkbox);
        label.appendChild(name);
        container.appendChild(label);
    });
}

/**
 * Loads group members once, or retries when the modal is opened after a failed load.
 */
async function ensureMembersLoaded() {
    if (groupMembers.length > 0) {
        return;
    }

    const membersContainer = document.getElementById("expense-members");
    const payerSelect = document.getElementById("expense-paid-by");
    if (membersContainer) {
        membersContainer.innerHTML =
            '<p class="font-body text-body-sm text-on-surface-muted py-xs">Loading flatmates\u2026</p>';
    }
    if (payerSelect) {
        payerSelect.innerHTML = '<option value="">Loading flatmates\u2026</option>';
    }

    try {
        groupMembers = await fetchGroupMembers(ACTIVE_GROUP_ID);
        renderPayerOptions();
        renderMemberCheckboxes();
        updateSplitPreview();
    } catch (error) {
        console.error("Failed to load group members:", error);
        groupMembers = [];
        if (membersContainer) {
            membersContainer.innerHTML = "";
            const retry = document.createElement("button");
            retry.type = "button";
            retry.className =
                "text-left font-body text-body-sm text-terracotta hover:underline";
            retry.textContent = "Could not load flatmates. Tap to retry.";
            retry.addEventListener("click", () => ensureMembersLoaded());
            membersContainer.appendChild(retry);
        }
        if (payerSelect) {
            payerSelect.innerHTML = '<option value="">Flatmates unavailable</option>';
        }
    }
}

/**
 * Recomputes the live equal-split preview line from the amount and selected checkboxes.
 */
function updateSplitPreview() {
    const preview = document.getElementById("expense-split-preview");
    const amountInput = document.getElementById("expense-amount");
    if (!preview || !amountInput) {
        return;
    }

    const selectedCount = getSelectedParticipantIds().length;
    const amount = Number(amountInput.value);
    const personWord = selectedCount === 1 ? "person" : "people";

    if (selectedCount === 0) {
        preview.textContent = "Select at least one person to see the per-person share.";
        return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
        preview.textContent = `Split equally between ${selectedCount} ${personWord}. Enter an amount to see the share.`;
        return;
    }

    const share = amount / selectedCount;
    preview.textContent = `${formatEuro(share)} per person \u00B7 split between ${selectedCount} ${personWord}.`;
}

/**
 * Returns the checked participant user IDs as numbers.
 *
 * @returns {number[]}
 */
function getSelectedParticipantIds() {
    return Array.from(document.querySelectorAll('input[name="participantUserIds"]:checked')).map(
        (checkbox) => Number(checkbox.value)
    );
}

/**
 * Shows an inline form error message.
 *
 * @param {string} message
 */
function showFormError(message) {
    const errorEl = document.getElementById("expense-form-error");
    if (!errorEl) {
        return;
    }
    errorEl.textContent = message;
    errorEl.classList.remove("hidden");
}

/**
 * Hides the inline form error message.
 */
function clearFormError() {
    const errorEl = document.getElementById("expense-form-error");
    if (!errorEl) {
        return;
    }
    errorEl.textContent = "";
    errorEl.classList.add("hidden");
}

/**
 * Opens the Add Expense modal and resets it to a fresh state.
 */
async function openAddExpenseModal() {
    const modal = document.getElementById("add-expense-modal");
    const form = document.getElementById("add-expense-form");
    const dateInput = document.getElementById("expense-date");
    if (!modal || !form) {
        return;
    }

    form.reset();
    clearFormError();
    if (dateInput) {
        dateInput.value = getTodayInputDate();
    }

    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";

    await ensureMembersLoaded();

    const descriptionInput = document.getElementById("expense-description");
    if (descriptionInput) {
        descriptionInput.focus();
    }
}

/**
 * Closes the Add Expense modal and restores page scrolling.
 */
function closeAddExpenseModal() {
    const modal = document.getElementById("add-expense-modal");
    if (!modal) {
        return;
    }
    modal.classList.add("hidden");
    document.body.style.overflow = "";
    clearFormError();
}

/**
 * Sets the submit button loading state.
 *
 * @param {boolean} submitting
 */
function setSubmitting(submitting) {
    const button = document.getElementById("submit-expense-btn");
    const label = document.getElementById("submit-expense-label");
    if (!button || !label) {
        return;
    }
    button.disabled = submitting;
    label.textContent = submitting ? "Saving\u2026" : "Save Expense";
}

/**
 * Handles Add Expense form validation and submission.
 *
 * @param {SubmitEvent} event
 */
async function handleExpenseSubmit(event) {
    event.preventDefault();
    clearFormError();

    const descriptionInput = document.getElementById("expense-description");
    const amountInput = document.getElementById("expense-amount");
    const dateInput = document.getElementById("expense-date");
    const paidBySelect = document.getElementById("expense-paid-by");

    const description = descriptionInput ? descriptionInput.value.trim() : "";
    const amount = amountInput ? Number(amountInput.value) : NaN;
    const expenseDate = dateInput ? dateInput.value : "";
    const paidByUserId = paidBySelect ? Number(paidBySelect.value) : NaN;
    const participantUserIds = getSelectedParticipantIds();

    if (!description) {
        showFormError("Please enter a description.");
        descriptionInput && descriptionInput.focus();
        return;
    }
    if (!Number.isFinite(amount) || amount <= 0) {
        showFormError("Please enter an amount greater than zero.");
        amountInput && amountInput.focus();
        return;
    }
    if (!expenseDate) {
        showFormError("Please choose the expense date.");
        dateInput && dateInput.focus();
        return;
    }
    if (!Number.isFinite(paidByUserId) || paidByUserId <= 0) {
        showFormError("Please select who paid for the expense.");
        paidBySelect && paidBySelect.focus();
        return;
    }
    if (participantUserIds.length === 0) {
        showFormError("Select at least one person to split the expense with.");
        return;
    }

    const payload = {
        groupId: ACTIVE_GROUP_ID,
        paidByUserId,
        description,
        amount: Math.round(amount * 100) / 100,
        expenseDate,
        participantUserIds,
    };

    setSubmitting(true);
    try {
        await createExpense(payload);
        closeAddExpenseModal();
        await loadExpenses();
        // Let the KPI module (and future balances module) reload their data too.
        document.dispatchEvent(new CustomEvent("expenses:changed"));
    } catch (error) {
        console.error("Failed to create expense:", error);
        showFormError(error.message || "Could not save the expense. Please try again.");
    } finally {
        setSubmitting(false);
    }
}

/**
 * Wires all modal triggers, dismissal paths, live preview and form submission once.
 */
function setupExpenseModal() {
    if (modalWired) {
        return;
    }
    modalWired = true;

    const openButton = document.getElementById("open-add-expense-btn");
    const closeButton = document.getElementById("close-add-expense-btn");
    const cancelButton = document.getElementById("cancel-add-expense-btn");
    const backdrop = document.getElementById("add-expense-backdrop");
    const form = document.getElementById("add-expense-form");
    const amountInput = document.getElementById("expense-amount");
    const membersContainer = document.getElementById("expense-members");

    if (openButton) {
        openButton.addEventListener("click", () => openAddExpenseModal());
    }
    if (closeButton) {
        closeButton.addEventListener("click", closeAddExpenseModal);
    }
    if (cancelButton) {
        cancelButton.addEventListener("click", closeAddExpenseModal);
    }
    if (backdrop) {
        backdrop.addEventListener("click", closeAddExpenseModal);
    }
    if (form) {
        form.addEventListener("submit", handleExpenseSubmit);
    }
    if (amountInput) {
        amountInput.addEventListener("input", updateSplitPreview);
    }
    if (membersContainer) {
        membersContainer.addEventListener("change", (event) => {
            if (event.target.matches('input[name="participantUserIds"]')) {
                updateSplitPreview();
            }
        });
    }

    document.addEventListener("keydown", (event) => {
        const modal = document.getElementById("add-expense-modal");
        if (event.key === "Escape" && modal && !modal.classList.contains("hidden")) {
            closeAddExpenseModal();
        }
    });
}

/**
 * Entry point called automatically by dashboard.js after checking the logged-in user.
 *
 * @param {{id: number, fullName: string, email: string}} user
 */
async function initExpensesSection(user) {
    currentUser = user;
    setupExpenseModal();
    await loadExpenses();
}
