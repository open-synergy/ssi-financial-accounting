# Copyright 2022 OpenSynergy Indonesia
# Copyright 2022 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

from odoo import fields, models

from odoo.addons.ssi_decorator import ssi_decorator


class MixinAccountAccountM2oConfigurator(models.AbstractModel):
    """Configure which ``account.account`` records a document may select.

    Inheriting models gain a selection method (manual list, domain or
    Python code) together with the matching configuration fields.
    """

    _name = "mixin.account_account_m2o_configurator"
    _inherit = [
        "mixin.decorator",
    ]
    _description = "account.account Many2one Configurator Mixin"

    _account_account_m2o_configurator_insert_form_element_ok = False
    _account_account_m2o_configurator_form_xpath = False

    account_selection_method = fields.Selection(
        default="domain",
        selection=[("manual", "Manual"), ("domain", "Domain"), ("code", "Python Code")],
        string="Account Selection Method",
        required=True,
    )
    account_ids = fields.Many2many(
        comodel_name="account.account",
        string="Accounts",
    )
    account_domain = fields.Text(default="[]", string="Account Domain")
    account_python_code = fields.Text(
        default="result = []", string="Account Python Code"
    )

    @ssi_decorator.insert_on_form_view()
    def _account_account_m2o_configurator_insert_form_element(self, view_arch):
        """Insert the account configurator group into a form view.

        The group is added only when the inheriting model enables
        ``_account_account_m2o_configurator_insert_form_element_ok``.

        :param view_arch: parsed arch of the form view being built
        :return: the form view arch, extended when enabled
        """
        # TODO
        template_xml = "ssi_account_account_m2o_configurator_mixin."
        template_xml += "account_account_m2o_configurator_template"
        if self._account_account_m2o_configurator_insert_form_element_ok:
            view_arch = self._add_view_element(
                view_arch=view_arch,
                qweb_template_xml_id=template_xml,
                xpath=self._account_account_m2o_configurator_form_xpath,
                position="inside",
            )
        return view_arch
