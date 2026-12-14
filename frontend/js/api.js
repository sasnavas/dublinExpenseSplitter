/**
 * Shared API client for the Dublin Expense Splitter frontend.
 * All HTTP calls to the Spring Boot backend go through apiRequest().
 */
const API_BASE_URL = "http://localhost:8080/api";
const ACTIVE_GROUP_ID = 1;

/**
 * Sends a fetch request to the backend API and returns parsed JSON.
 *
 * @param {string} endpoint - Relative API path starting with '/' (e.g. '/users').
 * @param {RequestInit} [options={}] - Optional fetch configuration (method, body, headers).
 * @returns {Promise<any>} Parsed JSON response body, or null for 204 No Content.
 */
async function apiRequest(endpoint, options = {}) {
    const config = {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...(options.headers || {}),
        },
    };

    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);

    if (!response.ok) {
        let errorMessage = `Request failed with status ${response.status}`;
        try {
            const errorBody = await response.json();
            if (errorBody && errorBody.message) {
                errorMessage = errorBody.message;
            }
        } catch {
            // Ignore JSON parse errors on non-JSON error responses
        }
        throw new Error(errorMessage);
    }

    if (response.status === 204) {
        return null;
    }

    return response.json();
}

/**
 * Checks whether the Spring Boot backend is online and reachable.
 *
 * @returns {Promise<{status: string, service: string}>}
 */
async function checkApiHealth() {
    try {
        return await apiRequest("/health", { method: "GET" });
    } catch (error) {
        console.error("Health check failed:", error);
        throw error;
    }
}

/**
 * Fetches all registered users from the backend API.
 *
 * @returns {Promise<Array<{id: number, fullName: string, email: string, createdAt: string}>>}
 */
async function fetchUsers() {
    try {
        return await apiRequest("/users", { method: "GET" });
    } catch (error) {
        console.error("Failed to fetch users:", error);
        throw error;
    }
}

/**
 * Fetches all groups from the backend API.
 *
 * @returns {Promise<Array<{id: number, name: string, description: string, createdByUserId: number, createdByName: string, createdAt: string}>>}
 */
async function fetchGroups() {
    return apiRequest("/groups", { method: "GET" });
}

/**
 * Fetches a single group by ID.
 *
 * @param {number} groupId
 */
async function fetchGroupById(groupId) {
    return apiRequest(`/groups/${groupId}`, { method: "GET" });
}

/**
 * Fetches all users belonging to a group.
 *
 * @param {number} groupId
 */
async function fetchGroupMembers(groupId) {
    return apiRequest(`/groups/${groupId}/members`, { method: "GET" });
}

/**
 * Fetches all expenses (including split details) for a group.
 *
 * @param {number} groupId
 */
async function fetchGroupExpenses(groupId) {
    return apiRequest(`/expenses/group/${groupId}`, { method: "GET" });
}

/**
 * Creates a new shared expense and its equal splits.
 *
 * @param {{groupId: number, paidByUserId: number, description: string, amount: number, expenseDate: string, participantUserIds: number[]}} expensePayload
 */
async function createExpense(expensePayload) {
    return apiRequest("/expenses", {
        method: "POST",
        body: JSON.stringify(expensePayload),
    });
}

/**
 * Marks a single expense split as settled.
 *
 * @param {number} splitId
 */
async function settleExpenseSplit(splitId) {
    return apiRequest(`/expenses/splits/${splitId}/settle`, {
        method: "PATCH",
    });
}
