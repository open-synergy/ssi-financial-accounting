# Create Account

> **Module:** `ssi_account_move_line_day_overdue`\
> **Extends:** ssi_financial_accounting — model `account_account`, action `01-create`

## Additional Pre-Condition

- **Module:** `ssi_account_move_line_day_overdue` is installed.

## Additional Fields

- Anchor: after Flow step 6 (**Edit**) of the base instruction. The field is on the
  account form only, not in the list row.
- **Compute Days Overdue**: optional, unchecked by default. Check it if the scheduled
  action **Compute Days Overdue** must keep **Days Overdue** up to date on the open
  journal items of this account. It only applies to an account that allows
  reconciliation.

## Additional Post-Condition

- When **Compute Days Overdue** is checked and the scheduled action **Compute Days
  Overdue** is active (it is inactive after installation), **Days Overdue** of the
  unreconciled journal items of the account is updated once a day.
