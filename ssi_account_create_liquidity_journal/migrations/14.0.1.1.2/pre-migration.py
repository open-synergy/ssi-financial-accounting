# Copyright 2027 OpenSynergy Indonesia
# Copyright 2027 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

from openupgradelib import openupgrade


@openupgrade.migrate()
def migrate(env, version):
    """Rename the XML ID of the wizard access right.

    The access right moved from a CSV file to an XML record with a new
    identifier, so the existing record is renamed to be updated in place.

    :param env: Odoo environment.
    :param version: module version installed before the upgrade.
    """
    openupgrade.rename_xmlids(
        env.cr,
        [
            (
                "ssi_account_create_liquidity_journal."
                "access_wizard_create_liquidity_journal_all",
                "ssi_account_create_liquidity_journal."
                "account_wizard_create_liquidity_journal_user_access",
            )
        ],
    )
