# Copyright 2026 OpenSynergy Indonesia
# Copyright 2026 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

# HttpSavepointCase -- NOT HttpCase, which does not set up cls.env in
# setUpClass in 14.0.
from odoo.tests import HttpSavepointCase, tagged


@tagged("post_install", "-at_install")
class TestUiAccountAccount(HttpSavepointCase):
    """Tour tests for the ``account.account`` work instructions.

    IK source: ``docs/account_account/``.
    """

    @classmethod
    def setUpClass(cls):
        """Create the access rights, account type, and account used."""
        super().setUpClass()
        admin = cls.env.ref("base.user_admin")
        admin.write(
            {
                "groups_id": [
                    (4, cls.env.ref("account.group_account_manager").id),
                    (
                        4,
                        cls.env.ref(
                            "ssi_financial_accounting.account_account_group"
                        ).id,
                    ),
                ]
            }
        )
        odoo_type = cls.env.ref("account.data_account_type_current_assets")
        account_type = cls.env["account_type"].create(
            {
                "name": "Tour Overdue Account Type",
                "code": "TOAT",
                "odoo_type_id": odoo_type.id,
            }
        )
        # Codes start with zeros so that the rows are on the first page of
        # the list, which is ordered by code.
        cls.env["account.account"].create(
            {
                "name": "Tour Overdue Edit",
                "code": "000004DE",
                "type_id": account_type.id,
                "user_type_id": odoo_type.id,
            }
        )

    def test_create(self):
        """Run the create tour for an account.

        IK: docs/account_account/01-create.md
        """
        self.start_tour(
            "/web",
            "ssi_account_move_line_day_overdue_account_account_create",
            login="admin",
        )

    def test_edit(self):
        """Run the edit tour for an account.

        IK: docs/account_account/02-edit.md
        """
        self.start_tour(
            "/web",
            "ssi_account_move_line_day_overdue_account_account_edit",
            login="admin",
        )
