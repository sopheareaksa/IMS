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
        },
        onSelect: function (row) {
            if (!row) return;
            const status = row.dataset.status;
            const isHost = row.dataset.host === 'true';
            btnApprove.disabled = isHost || status === 'Approved';
            btnReject.disabled = isHost || status !== 'Pending';
            btnSuspend.disabled = isHost || status !== 'Approved';
            btnCommission.disabled = isHost;
        }
    });

    function saveStatus(status) {
        const row = selector?.getSelected();
        if (!row) return;
        document.getElementById('statusCompanyId').value = row.dataset.id;
        document.getElementById('statusValue').value = status;
        document.getElementById('statusForm').requestSubmit();
    }

    btnApprove?.addEventListener('click', () => saveStatus('Approved'));
    btnReject?.addEventListener('click', () => saveStatus('Rejected'));
    btnSuspend?.addEventListener('click', () => saveStatus('Suspended'));

    btnCommission?.addEventListener('click', function () {
        const selectedRow = selector?.getSelected();
        if (!selectedRow || !commissionModalEl || typeof bootstrap === 'undefined') return;
        if (commissionCompanyLabel) {
            commissionCompanyLabel.textContent = selectedRow.dataset.companyName || 'Carrier Company';
        }
        if (commissionRateInput) {
            commissionRateInput.value = selectedRow.dataset.commission || '0';
        }
        bootstrap.Modal.getOrCreateInstance(commissionModalEl).show();
    });

    commissionForm?.addEventListener('submit', function (event) {
        const selectedRow = selector?.getSelected();
        if (!selectedRow) {
            event.preventDefault();
            return;
        }
        document.getElementById('commissionCompanyId').value = selectedRow.dataset.id;
    });

    window.IMSGlobal?.onGlobalSearch(function (query) {
        window.IMSGlobal.filterCollection({
            items: tbody?.querySelectorAll('tr.comp-data-row'),
            query: query
        });
    });
});
