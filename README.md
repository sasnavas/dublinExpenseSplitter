# Dublin Expense Splitter

Shared household expense and bill-splitting web app built with **Vanilla JS + Tailwind CSS**, **Spring Boot**, **MySQL 8**, and **Docker**.

---

## Quick Start (Local Development)

### 1. Start the Database (Docker)
From the project root (`dublinExpenseSplitter/`):
```powershell
docker compose up -d
```
- MySQL 8.0 listens on **`localhost:3307`** (`expense_splitter_db`).
- Schema (`database/01_schema.sql`) and seed data (`database/02_seed.sql`) load automatically on first startup.

### 2. Run the Backend (Spring Boot)
From `backend/`:
```powershell
.\mvnw.cmd spring-boot:run
```
- API runs at **`http://localhost:8080/api`**.
- Verify health check: `GET http://localhost:8080/api/health`.
- Run backend tests (requires MySQL container running):
  ```powershell
  .\mvnw.cmd test
  ```

### 3. Run the Frontend (VS Code Live Server)
- Right-click `frontend/index.html` in VS Code and choose **Open with Live Server** (port `5500`, pre-authorized in `CorsConfig.java`).
- Tap any flatmate under **Quick Demo Access** to sign in and open `dashboard.html`.

---

## 4-Person Team Split

### Backend Team (2 Developers)
All JPA entities (`model/`) and repositories (`repository/`) are already implemented and validated against MySQL.
- **Backend Dev 1 — Groups**:
  - Implement DTOs: `CreateGroupRequestDTO`, `GroupResponseDTO`, `AddGroupMemberRequestDTO`
  - Implement `GroupService` and `GroupController` (`/api/groups`)
- **Backend Dev 2 — Expenses & Splits**:
  - Implement DTOs: `CreateExpenseRequestDTO`, `ExpenseResponseDTO`, `ExpenseSplitResponseDTO`
  - Implement `ExpenseService` and `ExpenseController` (`/api/expenses`)

### Frontend Team (2 Developers)
Shared `apiRequest()` helpers (`frontend/js/api.js`) and `dashboard.html` layout shells are already ready.
- **Frontend Dev 1 — Recent Expenses & Modal**:
  - Work in `frontend/js/expenses.js` + the Add Expense modal block in `frontend/dashboard.html`
  - Render `#expenses-container` from `fetchGroupExpenses(ACTIVE_GROUP_ID)` and submit `createExpense(...)`
- **Frontend Dev 2 — KPI Summary & Balances**:
  - Work in `frontend/js/balances.js`
  - Calculate KPIs (`#kpi-total-spend`, `#kpi-you-are-owed`, `#kpi-you-owe`) and render `#balances-container` + `Settle Up` via `settleExpenseSplit(splitId)`

---

## Shared API Contract

| Method | Endpoint | Owner | Status |
|---|---|---|---|
| `GET` | `/api/health` | Reference | Done |
| `GET` | `/api/users` | Reference | Done |
| `POST` | `/api/users` | Reference | Done |
| `GET` | `/api/groups` | Backend 1 | TODO |
| `GET` | `/api/groups/{groupId}` | Backend 1 | TODO |
| `POST` | `/api/groups` | Backend 1 | TODO |
| `GET` | `/api/groups/{groupId}/members` | Backend 1 | TODO |
| `POST` | `/api/groups/{groupId}/members` | Backend 1 | TODO |
| `GET` | `/api/expenses/group/{groupId}` | Backend 2 | TODO |
| `POST` | `/api/expenses` | Backend 2 | TODO |
| `PATCH` | `/api/expenses/splits/{splitId}/settle` | Backend 2 | TODO |
