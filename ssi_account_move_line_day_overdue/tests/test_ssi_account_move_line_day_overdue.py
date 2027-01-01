# Copyright 2022 OpenSynergy Indonesia
# Copyright 2022 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

from odoo_yaml_test import YamlTransactionCase

from odoo.tests import tagged


@tagged("post_install", "-at_install")
class TestSsiAccountMoveLineDayOverdue(YamlTransactionCase):
    """Scenario tests for the days overdue of journal items."""

    def test_ssi_account_move_line_day_overdue(self):
        """Run the account flag and days overdue recompute scenarios."""
        self.run_yaml_scenario("test_data_ssi_account_move_line_day_overdue.yaml")
