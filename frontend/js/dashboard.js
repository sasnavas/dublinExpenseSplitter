/**
 * Dashboard shell controller for frontend/dashboard.html.
 * Responsible ONLY for session guard, displaying the logged-in user, mobile navigation,
 * handling logout, and invoking the modular expenses & balances sections.
 */

/**
 * Computes two-letter uppercase initials from a user's full name.
 *
 * @param {string} fullName
 * @returns {string}
 */
function getUserInitials(fullName) {
    const parts = (fullName || "").trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) {
        return "?";
    }
    if (parts.length === 1) {
        return parts[0].slice(0, 2).toUpperCase();
    }
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/**
 * Reads the authenticated user from localStorage or redirects to index.html.
 *
 * @returns {{id: number, fullName: string, email: string}|null}
 */
function getAuthenticatedUser() {
    const rawUser = localStorage.getItem("currentUser");
    if (!rawUser) {
        window.location.replace("./index.html");
        return null;
    }

    try {
        const parsedUser = JSON.parse(rawUser);
        if (!parsedUser || !parsedUser.id || !parsedUser.fullName) {
            localStorage.removeItem("currentUser");
            window.location.replace("./index.html");
            return null;
        }
        return parsedUser;
    } catch {
        localStorage.removeItem("currentUser");
        window.location.replace("./index.html");
        return null;
    }
}

/**
 * Populates the sidebar user profile with the logged-in flatmate's details.
 *
 * @param {{id: number, fullName: string, email: string}} user
 */
function renderLoggedInUser(user) {
    const avatarEl = document.getElementById("current-user-avatar");
    const nameEl = document.getElementById("current-user-name");
    const emailEl = document.getElementById("current-user-email");

    if (avatarEl) {
        avatarEl.textContent = getUserInitials(user.fullName);
    }
    if (nameEl) {
        nameEl.textContent = user.fullName;
    }
    if (emailEl) {
        emailEl.textContent = user.email || "Signed in";
    }
}

/**
 * Clears the local session and navigates back to the sign-in screen.
 */
function handleLogout() {
    localStorage.removeItem("currentUser");
    window.location.href = "./index.html";
}

/**
 * Loads the active group details and binds them to the page header and sidebar.
 * The static HTML copy stays in place if the group endpoint is unavailable.
 */
async function initGroupHeader() {
    try {
        const group = await fetchGroupById(ACTIVE_GROUP_ID);
        if (!group) {
            return;
        }

        const titleEl = document.getElementById("active-group-title");
        const descriptionEl = document.getElementById("active-group-description");
        const sidebarNameEl = document.getElementById("sidebar-active-group-name");

        if (titleEl && group.name) {
            titleEl.textContent = group.name;
            document.title = `${group.name} - Dublin Expense Splitter`;
        }

        if (descriptionEl) {
            const description = group.description || "Shared flat bills and groceries in Dublin";
            descriptionEl.textContent = `${description} \u00B7 All amounts in Euro (\u20AC)`;
        }

        if (sidebarNameEl && group.name) {
            // Group names follow the "Short Name - City" pattern; the sidebar only shows the short part.
            sidebarNameEl.textContent = group.name.split(" - ")[0].trim() || group.name;
        }
    } catch (error) {
        console.error("Failed to load active group header:", error);
    }
}

/**
 * Wires mobile sidebar drawer open/close buttons.
 */
function setupMobileDrawer() {
    const sidebar = document.getElementById("sidebar-nav");
    const openBtn = document.getElementById("mobile-menu-open");
    const closeBtn = document.getElementById("mobile-menu-close");

    if (!sidebar || !openBtn || !closeBtn) {
        return;
    }

    openBtn.addEventListener("click", () => {
        sidebar.classList.remove("hidden");
        sidebar.classList.add("fixed", "inset-y-0", "left-0", "z-30", "w-64", "flex", "flex-col", "shadow-xl");
    });

    closeBtn.addEventListener("click", () => {
        sidebar.classList.add("hidden");
        sidebar.classList.remove("fixed", "inset-y-0", "left-0", "z-30", "shadow-xl");
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const currentUser = getAuthenticatedUser();
    if (!currentUser) {
        return;
    }

    renderLoggedInUser(currentUser);
    setupMobileDrawer();
    initGroupHeader();

    const logoutBtn = document.getElementById("logout-btn");
    const mobileLogoutBtn = document.getElementById("mobile-logout-btn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", handleLogout);
    }
    if (mobileLogoutBtn) {
        mobileLogoutBtn.addEventListener("click", handleLogout);
    }

    if (typeof initExpensesSection === "function") {
        initExpensesSection(currentUser);
    }
    if (typeof initBalancesSection === "function") {
        initBalancesSection(currentUser);
    }
});
