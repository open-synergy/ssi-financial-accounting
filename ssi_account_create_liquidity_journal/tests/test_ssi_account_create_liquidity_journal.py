# Copyright 2022 OpenSynergy Indonesia
# Copyright 2022 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

from odoo_yaml_test import YamlTransactionCase

from odoo.tests import tagged


@tagged("post_install", "-at_install")
class TestSsiAccountCreateLiquidityJournal(YamlTransactionCase):
    """Scenario tests of the create liquidity journal wizard."""

    def test_create_liquidity_journal(self):
        """Run the wizard scenarios."""
        self.run_yaml_scenario("test_ssi_account_create_liquidity_journal.yaml")
