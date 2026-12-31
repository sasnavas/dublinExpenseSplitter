/**
 * Login & Quick User Switcher controller for frontend/index.html.
 * Handles backend health status checks, dynamic flatmate buttons, and localStorage session creation.
 */

let loadedUsers = [];

/**
 * Updates the top-right API connection badge based on backend health check state.
 *
 * @param {"checking"|"online"|"offline"} state
 */
function setApiStatusBadge(state) {
    const badge = document.getElementById("api-status-badge");
    const dot = document.getElementById("api-status-dot");
    const text = document.getElementById("api-status-text");

    if (!badge || !dot || !text) {
        return;
    }

    if (state === "online") {
        badge.className = "inline-flex items-center gap-xs rounded-full bg-primary-tint border border-primary/20 px-md py-xs font-label text-label-md text-on-primary-tint shrink-0";
        dot.className = "w-2 h-2 rounded-full bg-primary";
        text.textContent = "API Online";
    } else if (state === "offline") {
        badge.className = "inline-flex items-center gap-xs rounded-full bg-terracotta-tint border border-terracotta/20 px-md py-xs font-label text-label-md text-on-terracotta-tint shrink-0";
        dot.className = "w-2 h-2 rounded-full bg-terracotta";
        text.textContent = "API Offline";
    } else {
        badge.className = "inline-flex items-center gap-xs rounded-full bg-surface-card border border-border-subtle px-md py-xs font-label text-label-md text-on-surface-muted shrink-0";
        dot.className = "w-2 h-2 rounded-full bg-on-surface-muted animate-pulse";
        text.textContent = "Checking API...";
    }
}

/**
 * Computes two-letter uppercase initials from a user's full name.
 *
 * @param {string} fullName
 * @returns {string}
 */
function getInitials(fullName) {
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
 * Persists the selected flatmate to localStorage and redirects to the dashboard.
 *
 * @param {{id: number, fullName: string, email: string}} user
 */
function loginAsUser(user) {
    const sessionUser = {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
    };
    localStorage.setItem("currentUser", JSON.stringify(sessionUser));
    window.location.href = "./dashboard.html";
}

/**
 * Dynamically renders the "Quick Demo Access" flatmate buttons from /api/users.
 *
 * @param {Array<{id: number, fullName: string, email: string}>} users
 */
function renderQuickAccessButtons(users) {
    const container = document.getElementById("flatmate-buttons");
    if (!container) {
        return;
    }

    container.innerHTML = "";

    if (!Array.isArray(users) || users.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "sm:col-span-2 text-center font-body text-body-sm text-on-surface-muted py-md";
        emptyMessage.textContent = "No flatmates found in the database.";
        container.appendChild(emptyMessage);
        return;
    }

    const isOddCount = users.length % 2 !== 0;

    users.forEach((user, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.setAttribute("role", "listitem");

        const spanTwoCols = isOddCount && index === users.length - 1 ? " sm:col-span-2" : "";
        button.className =
            "flatmate-btn text-left rounded-md border border-border-subtle bg-surface-card p-md transition-colors duration-state-change ease-state-change hover:bg-primary-tint hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary flex items-center gap-md" +
            spanTwoCols;

        const avatar = document.createElement("span");
        avatar.className =
            "w-8 h-8 rounded-full bg-surface text-on-surface border border-border-subtle flex items-center justify-center font-label text-label-md shrink-0";
        avatar.textContent = getInitials(user.fullName);

        const textWrap = document.createElement("span");
        textWrap.className = "flex flex-col min-w-0";

        const nameSpan = document.createElement("span");
        nameSpan.className = "font-title text-title-md text-on-surface truncate";
        nameSpan.textContent = user.fullName;

        const emailSpan = document.createElement("span");
        emailSpan.className = "font-body text-body-sm text-on-surface-muted truncate";
        emailSpan.textContent = user.email;

        textWrap.appendChild(nameSpan);
        textWrap.appendChild(emailSpan);
        button.appendChild(avatar);
        button.appendChild(textWrap);

        button.addEventListener("click", () => loginAsUser(user));
        container.appendChild(button);
    });
}

/**
 * Renders an inline error state when /api/users fails to load.
 *
 * @param {string} message
 */
function renderQuickAccessError(message) {
    const container = document.getElementById("flatmate-buttons");
    if (!container) {
        return;
    }

    container.innerHTML = "";
    const errorBox = document.createElement("div");
    errorBox.className = "sm:col-span-2 rounded-md bg-terracotta-tint text-on-terracotta-tint px-md py-sm font-body text-body-sm";
    errorBox.textContent = `Could not load flatmates: ${message}`;
    container.appendChild(errorBox);
}

/**
 * Toggles password visibility in the sign-in form.
 */
function setupPasswordToggle() {
    const toggleBtn = document.getElementById("toggle-password");
    const passwordInput = document.getElementById("login-password");
    const eyeIcon = document.getElementById("password-eye-icon");

    if (!toggleBtn || !passwordInput || !eyeIcon) {
        return;
    }

    toggleBtn.addEventListener("click", () => {
        const isHidden = passwordInput.type === "password";
        passwordInput.type = isHidden ? "text" : "password";
        eyeIcon.textContent = isHidden ? "visibility_off" : "visibility";
        toggleBtn.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
    });
}

/**
 * Handles standard email form submission by matching against loaded users.
 */
function setupLoginForm() {
    const form = document.getElementById("login-form");
    const emailInput = document.getElementById("login-email");
    const errorEl = document.getElementById("login-error");

    if (!form || !emailInput || !errorEl) {
        return;
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        errorEl.classList.add("hidden");

        const typedEmail = emailInput.value.trim().toLowerCase();
        const matchedUser = loadedUsers.find(
            (user) => (user.email || "").toLowerCase() === typedEmail
        );

        if (!matchedUser) {
            errorEl.textContent = "No flatmate matched that email. Try tapping one of the Quick Demo Access buttons below.";
            errorEl.classList.remove("hidden");
            return;
        }

        loginAsUser(matchedUser);
    });
}

/**
 * Initializes the login page by checking API health and loading flatmate accounts.
 */
async function initializeLoginPage() {
    setApiStatusBadge("checking");

    try {
        const health = await checkApiHealth();
        setApiStatusBadge(health && health.status === "UP" ? "online" : "offline");
    } catch {
        setApiStatusBadge("offline");
    }

    try {
        loadedUsers = await fetchUsers();
        renderQuickAccessButtons(loadedUsers);

        // Pre-fill the email input with the first loaded user for fast demo sign-in
        const emailInput = document.getElementById("login-email");
        if (emailInput && !emailInput.value && loadedUsers.length > 0) {
            emailInput.value = loadedUsers[0].email;
        }
    } catch (error) {
        renderQuickAccessError(error.message);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    setupPasswordToggle();
    setupLoginForm();
    initializeLoginPage();
});
