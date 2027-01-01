# Create Liquidity Journal

> **Module:** `ssi_account_create_liquidity_journal`\
> **Model:** `account.wizard_create_liquidity_journal`\
> **Menu:** Invoicing > Configuration > Accounting > Chart of Accounts\
> **Actor:** user in group _Billing Administrator_

## Pre-Condition

- **Data:** The account to turn into a cash or bank journal exists, its **Odoo Internal
  Type** is **Liquidity**, and no journal uses it yet.
- **Data:** An account to be used as suspense account exists.
- **Access:** User is in the Accounting group _Billing Administrator_
  (`account.group_account_manager`), which allows running the wizard.
- **Access:** User is in group _Show Accounting Features - Readonly_
  (`account.group_account_readonly`), which shows the **Chart of Accounts** menu.
- **Module:** When `ssi_financial_accounting` is installed, the user is also in group
  _Show original accounting top menu_
  (`ssi_financial_accounting.original_accounting_group`), which shows the **Invoicing**
  menu.

## Flow

1. Open the **Invoicing > Configuration > Accounting > Chart of Accounts** menu.
2. Select the checkbox of the account.
3. Click **Action > Create Liquidity Journal**.
4. Fill in the fields of the wizard:
   - **Type** _(required)_: **Cash** or **Bank**.
   - **Need Reconcilliation**: tick it when payments go to the suspense account before
     they are reconciled to the account.
   - **Suspense Account** _(required)_: the suspense account of the journal.
5. Click **Confirm**.
6. Open the **Invoicing > Configuration > Accounting > Journals** menu to review the new
   journal.

## Post-Condition

- A journal named after the account, of the chosen **Type**, appears in the list of
  journals.
- The account is the default account of the journal. The outstanding payment accounts
  are the account itself, or the suspense account when **Need Reconcilliation** is
  ticked.
