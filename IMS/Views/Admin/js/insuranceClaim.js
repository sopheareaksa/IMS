document.addEventListener('DOMContentLoaded', function () {
    const tbody = document.getElementById('claimTableBody');
    const btnApprove = document.getElementById('btnApproveClaims');
    const btnReject = document.getElementById('btnRejectClaim');
    const btnMarkPaid = document.getElementById('btnMarkPaid');
    const btnMarkReview = document.getElementById('btnMarkReview');

    const selector = window.IMSGlobal?.createTableSelector({
        tbody: tbody,
        rowSelector: 'tr.claim-data-row',
        selectionPill: document.getElementById('claimSelectionPill'),
        selectionHint: document.getElementById('claimSelectionHint'),
        defaultPillText: 'No claims selected',
        defaultHintText: 'Select a claim row to execute actions',
        selectedHintText: 'Ready for adjudication action',
        actionButtons: [btnApprove, btnReject, btnMarkPaid, btnMarkReview],
        getSelectionLabel: function (row) {
            return row.dataset.claimId || 'Claim selected';
        }
    });

    btnApprove?.addEventListener('click', function () {
        window.IMSGlobal?.setRowStatusBadge(selector?.getSelected(), 'Approved', 'bg-success-subtle text-success');
    });

    btnReject?.addEventListener('click', function () {
        window.IMSGlobal?.setRowStatusBadge(selector?.getSelected(), 'Rejected', 'bg-danger-subtle text-danger');
    });

    btnMarkPaid?.addEventListener('click', function () {
        window.IMSGlobal?.setRowStatusBadge(selector?.getSelected(), 'Paid', 'bg-primary-subtle text-primary');
    });

    btnMarkReview?.addEventListener('click', function () {
        window.IMSGlobal?.setRowStatusBadge(selector?.getSelected(), 'In Review', 'bg-warning-subtle text-warning-emphasis');
    });

    window.IMSGlobal?.onGlobalSearch(function (query) {
        window.IMSGlobal.filterCollection({
            items: tbody?.querySelectorAll('tr.claim-data-row'),
            query: query
        });
    });
});
