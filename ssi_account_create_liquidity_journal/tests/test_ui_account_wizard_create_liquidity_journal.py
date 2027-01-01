# Copyright 2027 OpenSynergy Indonesia
# Copyright 2027 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

# HttpSavepointCase -- NOT HttpCase: HttpCase in 14.0 does not set up cls.env
# in setUpClass.
from odoo.tests import HttpSavepointCase, tagged


@tagged("post_install", "-at_install")
class TestUiAccountWizardCreateLiquidityJournal(HttpSavepointCase):
    """Tour tests for the create liquidity journal work instruction."""

    @classmethod
    def setUpClass(cls):
        """Create the accounts and grant the tour user its groups."""
        super().setUpClass()
        groups = cls.env.ref("account.group_account_manager")
        groups |= cls.env.ref("account.group_account_readonly")
        original_menu_group = cls.env.ref(
            "ssi_financial_accounting.original_accounting_group",
            raise_if_not_found=False,
        )
        if original_menu_group:
            groups |= original_menu_group
        cls.env.ref("base.user_admin").write(
            {"groups_id": [(4, group.id) for group in groups]}
        )
        account_type = cls.env.ref("account.data_account_type_liquidity")
        # Codes start with zeros so that the rows are on the first page of
        # the list, which is ordered by code.
        cls.env["account.account"].create(
            {
                "name": "Tour Liquidity Account",
                "code": "000001LJ",
                "user_type_id": account_type.id,
            }
        )
        cls.env["account.account"].create(
            {
                "name": "Tour Suspense Account",
                "code": "000001LS",
                "user_type_id": account_type.id,
            }
        )

    def test_create(self):
        """Run the create tour for a liquidity journal.

        IK: docs/account_wizard_create_liquidity_journal/01-create.md
        """
        self.start_tour(
            "/web",
            "ssi_account_create_liquidity_journal_wizard_create",
            login="admin",
        )
