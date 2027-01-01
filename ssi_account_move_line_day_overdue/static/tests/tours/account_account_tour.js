// Copyright 2026 OpenSynergy Indonesia
// Copyright 2026 PT. Simetri Sinergi Indonesia
// License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

odoo.define("ssi_account_move_line_day_overdue.account_account_tour", function (
    require
) {
    "use strict";

    var tour = require("web_tour.tour");

    // Financial Accounting > Configuration > Account > Accounts. "Account"
    // (level 3) has children so it renders as a plain header without a step.
    function openAccountsMenu() {
        return [
            tour.stepUtils.showAppsMenuItem(),
            {
                content: "Open the Financial Accounting app",
                trigger:
                    '.o_app[data-menu-xmlid="ssi_financial_accounting.menu_root_financial_accounting"]',
            },
            {
                content: "Open the Configuration menu",
                trigger:
                    '.o_menu_sections [data-menu-xmlid="ssi_financial_accounting.menu_financial_accounting_configuration"]',
            },
            {
                content: "Open the Accounts menu",
                trigger:
                    '.o_menu_sections [data-menu-xmlid="ssi_financial_accounting.account_account_menu"]',
            },
            {
                content: "Chart of Accounts list is displayed",
                trigger:
                    ".o_control_panel .breadcrumb-item.active:contains(Chart of Accounts)",
                extra_trigger: ".o_list_view",
                run: function () {
                    // Assertion only.
                },
            },
        ];
    }

    // Open the form with Setup, check the additional field, and save.
    function setComputeDaysOverdue(code) {
        return [
            {
                content: "Click Setup on the row",
                trigger:
                    ".o_data_row:contains(" +
                    code +
                    ") button[name='action_read_account']",
            },
            {
                content: "The account form is displayed",
                trigger:
                    ".o_control_panel .breadcrumb-item.active:contains(" + code + ")",
                extra_trigger: ".o_form_view.o_form_readonly",
                run: function () {
                    // Assertion only.
                },
            },
            {
                content: "Click Edit",
                trigger: ".o_form_button_edit",
            },
            {
                content: "Check Compute Days Overdue",
                trigger:
                    ".o_form_view.o_form_editable .o_field_boolean[name='compute_days_overdue'] input",
            },
            {
                content: "Save the account",
                trigger: ".o_form_button_save",
            },
            {
                content: "Compute Days Overdue is checked",
                trigger:
                    ".o_form_view.o_form_readonly .o_field_boolean[name='compute_days_overdue'] input:checked",
                run: function () {
                    // Assertion only.
                },
            },
        ];
    }

    // IK: docs/account_account/01-create.md
    tour.register(
        "ssi_account_move_line_day_overdue_account_account_create",
        {test: true, url: "/web"},
        [].concat(
            openAccountsMenu(),
            [
                {
                    content: "Click Create",
                    trigger: ".o_list_button_add",
                    extra_trigger: ".o_list_view",
                },
                {
                    content: "Fill in the Code",
                    trigger: ".o_selected_row input.o_field_widget[name='code']",
                    run: "text 000003DC",
                },
                {
                    content: "Fill in the Account Name",
                    trigger: ".o_selected_row input.o_field_widget[name='name']",
                    run: "text Tour Overdue Create",
                },
                {
                    content: "Type the Account Type",
                    trigger: ".o_selected_row .o_field_many2one[name='type_id'] input",
                    run: "text Tour Overdue Account Type",
                },
                {
                    content: "Pick the Account Type",
                    trigger:
                        ".ui-autocomplete .ui-menu-item a:contains(Tour Overdue Account Type)",
                    in_modal: false,
                },
                {
                    content: "Save the row",
                    trigger: ".o_list_button_save",
                },
                {
                    content: "The row is saved",
                    trigger:
                        ".o_list_view .o_data_row:not(.o_selected_row) .o_data_cell:contains(000003DC)",
                    run: function () {
                        // Assertion only.
                    },
                },
            ],
            setComputeDaysOverdue("000003DC")
        )
    );

    // IK: docs/account_account/02-edit.md
    tour.register(
        "ssi_account_move_line_day_overdue_account_account_edit",
        {test: true, url: "/web"},
        [].concat(openAccountsMenu(), setComputeDaysOverdue("000004DE"))
    );
});
