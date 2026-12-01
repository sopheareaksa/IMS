document.addEventListener('DOMContentLoaded', function () {
    const tbody = document.getElementById('claimTableBody');
    const selectionPill = document.getElementById('claimSelectionPill');
    const selectionHint = document.getElementById('claimSelectionHint');

    const btnApprove = document.getElementById('btnApproveClaims');
    const btnReject = document.getElementById('btnRejectClaim');
    const btnMarkPaid = document.getElementById('btnMarkPaid');
    const btnMarkReview = document.getElementById('btnMarkReview');
    const actionButtons = [btnApprove, btnReject, btnMarkPaid, btnMarkReview];

    let selectedRow = null;

    function updateSelectionState(row) {
        if (selectedRow) {
            selectedRow.classList.remove('is-selected');
        }

        if (!row || selectedRow === row) {
            selectedRow = null;
            if (selectionPill) {
                selectionPill.textContent = 'No claims selected';
                selectionPill.classList.remove('has-selection');
            }
            if (selectionHint) {
                selectionHint.textContent = 'Select a claim row to execute actions';
            }
            actionButtons.forEach((btn) => {
                if (btn) btn.disabled = true;
            });
            return;
        }

        selectedRow = row;
        selectedRow.classList.add('is-selected');

        const claimId = selectedRow.dataset.claimId || 'Claim selected';
        if (selectionPill) {
            selectionPill.textContent = claimId;
            selectionPill.classList.add('has-selection');
        }
        if (selectionHint) {
            selectionHint.textContent = 'Ready for adjudication action';
        }
        actionButtons.forEach((btn) => {
            if (btn) btn.disabled = false;
        });
    }

    tbody?.addEventListener('click', function (event) {
        const row = event.target.closest('tr.claim-data-row');
        if (!row) return;
        updateSelectionState(row);
    });

    function setClaimStatus(statusLabel, badgeClass) {
        if (!selectedRow) return;
        const statusCell = selectedRow.querySelector('[data-col="status"]');
        if (statusCell) {
            statusCell.innerHTML = `<span class="badge ${badgeClass}">${statusLabel}</span>`;
        }
        selectedRow.dataset.status = statusLabel;
    }

    btnApprove?.addEventListener('click', function () {
        setClaimStatus('Approved', 'bg-success-subtle text-success');
    });

    btnReject?.addEventListener('click', function () {
        setClaimStatus('Rejected', 'bg-danger-subtle text-danger');
    });

    btnMarkPaid?.addEventListener('click', function () {
        setClaimStatus('Paid', 'bg-primary-subtle text-primary');
    });

    btnMarkReview?.addEventListener('click', function () {
        setClaimStatus('In Review', 'bg-warning-subtle text-warning-emphasis');
    });

    const searchInput = document.getElementById('imsGlobalSearch');
    searchInput?.addEventListener('input', function () {
        const query = searchInput.value.trim().toLowerCase();
        const rows = tbody?.querySelectorAll('tr.claim-data-row') || [];
        rows.forEach((row) => {
            const text = (row.textContent || '').toLowerCase();
            row.style.display = !query || text.includes(query) ? '' : 'none';
        });
    });
});
