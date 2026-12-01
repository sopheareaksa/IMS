document.addEventListener('DOMContentLoaded', function () {
    const tbody = document.getElementById('carrierTableBody');
    const btnApprove = document.getElementById('btnApprovePartner');
    const btnReject = document.getElementById('btnRejectPartner');
    const btnSuspend = document.getElementById('btnSuspendPartner');
    const btnCommission = document.getElementById('btnEditCommission');

    const commissionModalEl = document.getElementById('editCommissionModal');
    const commissionForm = document.getElementById('editCommissionForm');
    const commissionCompanyLabel = document.getElementById('commissionCompanyLabel');
    const commissionRateInput = document.getElementById('commissionRateInput');

    const selector = window.IMSGlobal?.createTableSelector({
        tbody: tbody,
        rowSelector: 'tr.comp-data-row',
        selectionPill: document.getElementById('compSelectionPill'),
        selectionHint: document.getElementById('compSelectionHint'),
        defaultPillText: 'No company selected',
        defaultHintText: 'Select a carrier company row to execute actions',
        selectedHintText: 'Ready to execute partner action',
        actionButtons: [btnApprove, btnReject, btnSuspend, btnCommission],
        getSelectionLabel: function (row) {
            return row.dataset.companyName || 'Selected company';
        }
    });

    btnApprove?.addEventListener('click', function () {
        window.IMSGlobal?.setRowStatusBadge(selector?.getSelected(), 'Approved', 'bg-success-subtle text-success');
    });

    btnReject?.addEventListener('click', function () {
        window.IMSGlobal?.setRowStatusBadge(selector?.getSelected(), 'Rejected', 'bg-danger-subtle text-danger');
    });

    btnSuspend?.addEventListener('click', function () {
        window.IMSGlobal?.setRowStatusBadge(selector?.getSelected(), 'Suspended', 'bg-secondary-subtle text-secondary');
    });

    btnCommission?.addEventListener('click', function () {
        const selectedRow = selector?.getSelected();
        if (!selectedRow || !commissionModalEl || typeof bootstrap === 'undefined') return;
        if (commissionCompanyLabel) {
            commissionCompanyLabel.textContent = selectedRow.dataset.companyName || 'Carrier Company';
        }
        if (commissionRateInput) {
            commissionRateInput.value = selectedRow.dataset.commission || '10';
        }
        bootstrap.Modal.getOrCreateInstance(commissionModalEl).show();
    });

    commissionForm?.addEventListener('submit', function (event) {
        event.preventDefault();
        const selectedRow = selector?.getSelected();
        if (!selectedRow || !commissionRateInput) return;

        const rate = parseFloat(commissionRateInput.value);
        if (Number.isNaN(rate) || rate < 0 || rate > 100) return;

        selectedRow.dataset.commission = String(rate);
        const commissionCell = selectedRow.querySelector('[data-col="commission"]');
        if (commissionCell) {
            commissionCell.textContent = `${rate}%`;
        }

        if (commissionModalEl && typeof bootstrap !== 'undefined') {
            bootstrap.Modal.getInstance(commissionModalEl)?.hide();
        }
    });

    window.IMSGlobal?.onGlobalSearch(function (query) {
        window.IMSGlobal.filterCollection({
            items: tbody?.querySelectorAll('tr.comp-data-row'),
            query: query
        });
    });
});
