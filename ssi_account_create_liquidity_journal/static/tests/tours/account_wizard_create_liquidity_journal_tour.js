// Copyright 2027 OpenSynergy Indonesia
// Copyright 2027 PT. Simetri Sinergi Indonesia
// License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

odoo.define(
    "ssi_account_create_liquidity_journal.account_wizard_create_liquidity_journal_tour",
    function (require) {
        "use strict";

        var tour = require("web_tour.tour");

        // IK: docs/account_wizard_create_liquidity_journal/01-create.md
        // "Accounting" (level 3) has children so it is a plain header
        // without a step.
        tour.register(
            "ssi_account_create_liquidity_journal_wizard_create",
            {test: true, url: "/web"},
            [
                tour.stepUtils.showAppsMenuItem(),
                // Step 1
                {
                    content: "Open the Invoicing app",
                    trigger: '.o_app[data-menu-xmlid="account.menu_finance"]',
                },
                {
                    content: "Open the Configuration menu",
                    trigger:
                        '.o_menu_sections [data-menu-xmlid="account.menu_finance_configuration"]',
                },
                {
                    content: "Open the Chart of Accounts menu",
                    trigger:
                        '.o_menu_sections [data-menu-xmlid="account.menu_action_account_form"]',
                },
                // Step 2
                {
                    content: "Select the account",
                    trigger:
                        ".o_data_row:contains(Tour Liquidity Account) .o_list_record_selector input",
                    extra_trigger:
                        ".o_control_panel .breadcrumb-item.active:contains(Chart of Accounts)",
                    run: function () {
                        this.$anchor[0].click();
                    },
                },
                // Step 3
                {
                    content: "Open the Action menu",
                    trigger: ".o_cp_action_menus button:contains(Action)",
                    run: function () {
                        this.$anchor[0].click();
                    },
                },
                {
                    content: "Click Create Liquidity Journal",
                    trigger:
                        ".o_cp_action_menus .o_menu_item a:contains(Create Liquidity Journal)",
                    run: function () {
                        this.$anchor[0].click();
                    },
                },
                // Step 4
                {
                    content: "Select the Type",
                    trigger: "select.o_field_widget[name='liquidity_type']",
                    run: "text Cash",
                },
                {
                    content: "Type the Suspense Account",
                    trigger: ".o_field_many2one[name='suspense_account_id'] input",
                    run: "text Tour Suspense Account",
                },
                {
                    content: "Pick the Suspense Account",
                    trigger:
                        ".ui-autocomplete .ui-menu-item a:contains(Tour Suspense Account)",
                    in_modal: false,
                },
                // Step 5
                {
                    content: "Click Confirm",
                    trigger: ".modal-footer button[name='action_confirm']",
                },
                // Step 6
                {
                    content: "Open the Configuration menu again",
                    trigger:
                        '.o_menu_sections [data-menu-xmlid="account.menu_finance_configuration"]',
                    extra_trigger: "body:not(.modal-open)",
                },
                {
                    content: "Open the Journals menu",
                    trigger:
                        '.o_menu_sections [data-menu-xmlid="account.menu_action_account_journal_form"]',
                },
                // Post-Condition
                {
                    content: "The new journal is listed",
                    trigger: ".o_data_row:contains(Tour Liquidity Account)",
                    extra_trigger:
                        ".o_control_panel .breadcrumb-item.active:contains(Journals)",
                    run: function () {
                        // Assertion only.
                    },
                },
            ]
        );
    }
);
