document.addEventListener('DOMContentLoaded', function () {
    const tbody = document.getElementById('carrierTableBody');
    const selectionPill = document.getElementById('compSelectionPill');
    const selectionHint = document.getElementById('compSelectionHint');

    const btnApprove = document.getElementById('btnApprovePartner');
    const btnReject = document.getElementById('btnRejectPartner');
    const btnSuspend = document.getElementById('btnSuspendPartner');
    const btnCommission = document.getElementById('btnEditCommission');
    const actionButtons = [btnApprove, btnReject, btnSuspend, btnCommission];

    const commissionModalEl = document.getElementById('editCommissionModal');
    const commissionForm = document.getElementById('editCommissionForm');
    const commissionCompanyLabel = document.getElementById('commissionCompanyLabel');
    const commissionRateInput = document.getElementById('commissionRateInput');

    let selectedRow = null;

    function updateSelectionState(row) {
        if (selectedRow) {
            selectedRow.classList.remove('is-selected');
        }

        if (selectedRow === row || !row) {
            selectedRow = null;
            if (selectionPill) {
                selectionPill.textContent = 'No company selected';
                selectionPill.classList.remove('has-selection');
            }
            if (selectionHint) {
                selectionHint.textContent = 'Select a carrier company row to execute actions';
            }
            actionButtons.forEach((btn) => {
                if (btn) btn.disabled = true;
            });
            return;
        }

        selectedRow = row;
        selectedRow.classList.add('is-selected');

        const companyName = selectedRow.dataset.companyName || 'Selected company';
        if (selectionPill) {
            selectionPill.textContent = companyName;
            selectionPill.classList.add('has-selection');
        }
        if (selectionHint) {
            selectionHint.textContent = 'Ready to execute partner action';
        }
        actionButtons.forEach((btn) => {
            if (btn) btn.disabled = false;
        });
    }

    tbody?.addEventListener('click', function (event) {
        const row = event.target.closest('tr.comp-data-row');
        if (!row) return;
        updateSelectionState(row);
    });

    function setRowStatus(statusLabel, badgeClass) {
        if (!selectedRow) return;
        const statusCell = selectedRow.querySelector('[data-col="status"]');
        if (statusCell) {
            statusCell.innerHTML = `<span class="badge ${badgeClass}">${statusLabel}</span>`;
        }
        selectedRow.dataset.status = statusLabel;
    }

    btnApprove?.addEventListener('click', function () {
        setRowStatus('Approved', 'bg-success-subtle text-success');
    });

    btnReject?.addEventListener('click', function () {
        setRowStatus('Rejected', 'bg-danger-subtle text-danger');
    });

    btnSuspend?.addEventListener('click', function () {
        setRowStatus('Suspended', 'bg-secondary-subtle text-secondary');
    });

    btnCommission?.addEventListener('click', function () {
        if (!selectedRow || !commissionModalEl || typeof bootstrap === 'undefined') return;
        if (commissionCompanyLabel) {
            commissionCompanyLabel.textContent = selectedRow.dataset.companyName || 'Carrier Company';
        }
        if (commissionRateInput) {
            commissionRateInput.value = selectedRow.dataset.commission || '10';
        }
        const modal = bootstrap.Modal.getOrCreateInstance(commissionModalEl);
        modal.show();
    });

    commissionForm?.addEventListener('submit', function (event) {
        event.preventDefault();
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

    const searchInput = document.getElementById('imsGlobalSearch');
    searchInput?.addEventListener('input', function () {
        const query = searchInput.value.trim().toLowerCase();
        const rows = tbody?.querySelectorAll('tr.comp-data-row') || [];
        rows.forEach((row) => {
            const text = (row.textContent || '').toLowerCase();
            row.style.display = !query || text.includes(query) ? '' : 'none';
        });
    });
});
