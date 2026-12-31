// Copyright 2026 OpenSynergy Indonesia
// Copyright 2026 PT. Simetri Sinergi Indonesia
// License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

odoo.define("ssi_financial_accounting.account_account_tour", function (require) {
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

    // Select an option of a many2one field.
    function selectMany2one(scope, field, value) {
        return [
            {
                content: "Type the value of " + field,
                trigger: scope + " .o_field_many2one[name='" + field + "'] input",
                run: "text " + value,
            },
            {
                content: "Pick " + value,
                trigger: ".ui-autocomplete .ui-menu-item a:contains(" + value + ")",
                in_modal: false,
            },
        ];
    }

    // Save the list row, open the form with Setup, set the cash flow types,
    // and save the form (IK steps 4 to 8, identical for create and edit).
    function saveRowAndSetCashFlow(code) {
        return [].concat(
            [
                {
                    content: "Save the row",
                    trigger: ".o_list_button_save",
                },
                {
                    content: "The row is saved",
                    trigger:
                        ".o_list_view .o_data_row:not(.o_selected_row) .o_data_cell:contains(" +
                        code +
                        ")",
                    run: function () {
                        // Assertion only.
                    },
                },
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
                        ".o_control_panel .breadcrumb-item.active:contains(" +
                        code +
                        ")",
                    extra_trigger: ".o_form_view.o_form_readonly",
                    run: function () {
                        // Assertion only.
                    },
                },
                {
                    content: "Click Edit",
                    trigger: ".o_form_button_edit",
                },
            ],
            selectMany2one(
                ".o_form_view.o_form_editable",
                "direct_cash_flow_type_id",
                "Tour Direct Flow"
            ),
            selectMany2one(
                ".o_form_view.o_form_editable",
                "indirect_cash_flow_type_id",
                "Tour Indirect Flow"
            ),
            [
                {
                    content: "Save the account",
                    trigger: ".o_form_button_save",
                },
                {
                    content: "The account has the direct cash flow type",
                    trigger:
                        ".o_form_view.o_form_readonly [name='direct_cash_flow_type_id']:contains(Tour Direct Flow)",
                    run: function () {
                        // Assertion only.
                    },
                },
                {
                    content: "The account has the indirect cash flow type",
                    trigger:
                        ".o_form_view.o_form_readonly [name='indirect_cash_flow_type_id']:contains(Tour Indirect Flow)",
                    run: function () {
                        // Assertion only.
                    },
                },
            ]
        );
    }

    // IK: docs/account_account/01-create.md
    tour.register(
        "ssi_financial_accounting_account_account_create",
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
                    run: "text 000001TC",
                },
                {
                    content: "Fill in the Account Name",
                    trigger: ".o_selected_row input.o_field_widget[name='name']",
                    run: "text Tour Account Create",
                },
            ],
            selectMany2one(".o_selected_row", "type_id", "Tour Account Type Create"),
            saveRowAndSetCashFlow("000001TC")
        )
    );

    // IK: docs/account_account/02-edit.md
    tour.register(
        "ssi_financial_accounting_account_account_edit",
        {test: true, url: "/web"},
        [].concat(
            openAccountsMenu(),
            [
                {
                    content: "Click the row of the account",
                    trigger:
                        ".o_data_row:contains(000002TE) .o_data_cell:contains(000002TE)",
                    extra_trigger: ".o_list_view",
                },
                {
                    content: "Change the Account Name",
                    trigger: ".o_selected_row input.o_field_widget[name='name']",
                    run: "text Tour Account Edited",
                },
            ],
            selectMany2one(".o_selected_row", "type_id", "Tour Account Type After"),
            saveRowAndSetCashFlow("000002TE")
        )
    );
});
