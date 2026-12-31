# Create Account

> **Module:** `ssi_financial_accounting`\
> **Model:** `account.account`\
> **Menu:** Financial Accounting > Configuration > Account > Accounts\
> **Actor:** user in group _Account_

## Pre-Condition

- **Data:** An **Account Type** exists (Financial Accounting > Configuration > Account >
  Account Types), with its **Odoo Internal Type** set.
- **Data:** A **Cash Flow Type** of kind **Direct** and one of kind **Indirect** exist,
  if the cash flow types will be set.
- **Access:** User is in group _Account_
  (`ssi_financial_accounting.account_account_group`).
- **Access:** User is in the Accounting group _Billing Manager_
  (`account.group_account_manager`), which allows creating accounts.

## Flow

1. Open the **Financial Accounting > Configuration > Account > Accounts** menu.
2. Click the **New** button. **(14.0: "Create")** An editable row is added at the top of
   the list.
3. Fill in the fields in the new row:
   - **Code**: the account code. It must be unique per company.
   - **Account Name**: the account name.
   - **Type**: the Account Type. **Odoo Type**, **Allow Reconciliation**, **Direct Cash
     Flow**, and **Indirect Cash Flow** are filled from it. The two cash flow columns
     are hidden by default.
4. Click the **Save** button of the list.
5. Click the **Setup** button on the saved row to open the account form.
6. Click **Edit**.
7. Set the cash flow types. Change them only if the values taken from **Type** are not
   the wanted ones:
   - **Direct Cash Flow**: the direct cash flow type of the account.
   - **Indirect Cash Flow**: the indirect cash flow type of the account.
8. Click **Save**.

## Post-Condition

- A new account is created with the selected **Type**, **Direct Cash Flow**, and
  **Indirect Cash Flow**.
