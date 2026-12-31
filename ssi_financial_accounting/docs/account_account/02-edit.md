# Edit Account

> **Module:** `ssi_financial_accounting`\
> **Model:** `account.account`\
> **Menu:** Financial Accounting > Configuration > Account > Accounts\
> **Actor:** user in group _Account_\
> **Requires:** `01-create`

## Pre-Condition

- **Record:** The account to be edited exists.
- **Data:** The new **Account Type** and the **Cash Flow Types** to be used exist.
- **Access:** User is in group _Account_
  (`ssi_financial_accounting.account_account_group`).
- **Access:** User is in the Accounting group _Billing Manager_
  (`account.group_account_manager`), which allows editing accounts.

## Flow

1. Open the **Financial Accounting > Configuration > Account > Accounts** menu.
2. Click the row of the account to edit. The row becomes editable.
3. Change the fields in the row:
   - **Account Name**: the account name.
   - **Type**: the Account Type. Selecting another one replaces **Odoo Type**, **Allow
     Reconciliation**, **Direct Cash Flow**, and **Indirect Cash Flow** with its values.
4. Click the **Save** button of the list.
5. Click the **Setup** button on the saved row to open the account form.
6. Click **Edit**.
7. Set the cash flow types:
   - **Direct Cash Flow**: the direct cash flow type of the account.
   - **Indirect Cash Flow**: the indirect cash flow type of the account.
8. Click **Save**.

## Post-Condition

- The account is updated with the new values.
