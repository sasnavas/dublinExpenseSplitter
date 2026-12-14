# ============================================================================
# Expense Splitter Database Seed Script
# Author: Sergio Sanchez
# Date: December 12, 2026
# Description: Populates the expense_splitter_db tables with sample data for
#              local development and testing.
# ============================================================================

USE expense_splitter_db;

# ######################################
# Seed: users (IDs 1 to 5)
# ######################################
INSERT INTO users (full_name, email, password_hash) VALUES
    ('Sergio Sanchez', 'sergio.sanchez@example.com', 'hashed_password_123'),
    ('Silas', 'silas@example.com', 'hashed_password_123'),
    ('Rachel', 'rachel@example.com', 'hashed_password_123'),
    ('Grazziele', 'grazziele@example.com', 'hashed_password_123'),
    ('Erick', 'erick@example.com', 'hashed_password_123');

# ######################################
# Seed: groups_table (ID 1)
# ######################################
INSERT INTO groups_table (name, description, created_by) VALUES
    ('Apartment 4B - Dublin', 'Shared flat bills and groceries in Dublin', 1);

# ######################################
# Seed: group_members (link users 1-5 to group 1)
# ######################################
INSERT INTO group_members (group_id, user_id) VALUES
    (1, 1),
    (1, 2),
    (1, 3),
    (1, 4),
    (1, 5);

# ######################################
# Seed: expenses (IDs 1 and 2)
# ######################################
INSERT INTO expenses (group_id, paid_by_user_id, description, amount, expense_date) VALUES
    (1, 1, 'Tesco Weekly Groceries', 90.00, '2026-12-10'),
    (1, 2, 'Electric Ireland Monthly Bill', 150.00, '2026-12-11');

# ######################################
# Seed: expense_splits
# ######################################
# Splits for expense 1 ('Tesco Weekly Groceries', 90.00 paid by user 1, split across 3 members)
INSERT INTO expense_splits (expense_id, user_id, amount_owed, is_settled) VALUES
    (1, 1, 30.00, TRUE),
    (1, 2, 30.00, FALSE),
    (1, 3, 30.00, FALSE);

# Splits for expense 2 ('Electric Ireland Monthly Bill', 150.00 paid by user 2, split across all 5 members)
INSERT INTO expense_splits (expense_id, user_id, amount_owed, is_settled) VALUES
    (2, 1, 30.00, FALSE),
    (2, 2, 30.00, TRUE),
    (2, 3, 30.00, FALSE),
    (2, 4, 30.00, FALSE),
    (2, 5, 30.00, FALSE);

