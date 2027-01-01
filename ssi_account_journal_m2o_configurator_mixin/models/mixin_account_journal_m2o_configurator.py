# Copyright 2022 OpenSynergy Indonesia
# Copyright 2022 PT. Simetri Sinergi Indonesia
# License AGPL-3.0 or later (http://www.gnu.org/licenses/agpl).

from odoo import fields, models

from odoo.addons.ssi_decorator import ssi_decorator


class MixinAccountJournalM2oConfigurator(models.AbstractModel):
    """Configure which ``account.journal`` records a Many2one may offer.

    Inherit this mixin on a configuration model (typically a document type)
    to let users restrict the selectable journals manually, by domain or by
    Python code.
    """

    _name = "mixin.account_journal_m2o_configurator"
    _inherit = [
        "mixin.decorator",
    ]
    _description = "account.journal Many2one Configurator Mixin"

    _account_journal_m2o_configurator_insert_form_element_ok = False
    _account_journal_m2o_configurator_form_xpath = False

    journal_selection_method = fields.Selection(
        default="domain",
        selection=[("manual", "Manual"), ("domain", "Domain"), ("code", "Python Code")],
        string="Journal Selection Method",
        required=True,
    )
    journal_ids = fields.Many2many(
        comodel_name="account.journal",
        string="Journals",
    )
    journal_domain = fields.Text(default="[]", string="Journal Domain")
    journal_python_code = fields.Text(
        default="result = []", string="Journal Python Code"
    )

    @ssi_decorator.insert_on_form_view()
    def _account_journal_m2o_configurator_insert_form_element(self, view_arch):
        """Insert the journal configurator group into the form view.

        Runs through the ``ssi_decorator`` form view hook and only acts when
        ``_account_journal_m2o_configurator_insert_form_element_ok`` is set;
        the group is placed at
        ``_account_journal_m2o_configurator_form_xpath``.

        :param view_arch: form view architecture to extend
        :return: the (possibly extended) view architecture
        """
        # TODO
        template_xml = "ssi_account_journal_m2o_configurator_mixin."
        template_xml += "account_journal_m2o_configurator_template"
        if self._account_journal_m2o_configurator_insert_form_element_ok:
            view_arch = self._add_view_element(
                view_arch=view_arch,
                qweb_template_xml_id=template_xml,
                xpath=self._account_journal_m2o_configurator_form_xpath,
                position="inside",
            )
        return view_arch
