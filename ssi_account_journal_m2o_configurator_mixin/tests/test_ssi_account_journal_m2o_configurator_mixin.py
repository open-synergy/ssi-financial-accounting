# Copyright 2023 OpenSynergy Indonesia
# Copyright 2023 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

from odoo_yaml_test import YamlTransactionCase

from odoo.tests import tagged


@tagged("post_install", "-at_install")
class TestSsiAccountJournalM2oConfiguratorMixin(YamlTransactionCase):
    """Scenario tests for ``mixin.account_journal_m2o_configurator``."""

    def test_mixin_account_journal_m2o_configurator(self):
        """Run the registration scenarios of the configurator mixin."""
        self.run_yaml_scenario("test_data_mixin_account_journal_m2o_configurator.yaml")
