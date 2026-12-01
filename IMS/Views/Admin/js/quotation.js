document.addEventListener('DOMContentLoaded', function () {
    const tbody = document.getElementById('quoteTableBody');
    const emptyRow = document.getElementById('quoteEmptyRow');
    const recordsBadge = document.getElementById('quoteRecordsBadge');
    const pendingCountEl = document.getElementById('quotePendingCount');
    const acceptedCountEl = document.getElementById('quoteAcceptedCount');

    const statusButtons = document.querySelectorAll('#quoteStatusFilter .quote-seg-btn');
    const scopeButtons = document.querySelectorAll('#quoteScopeFilter .quote-seg-btn');

    const btnAccept = document.getElementById('btnAcceptQuote');
    const btnDecline = document.getElementById('btnDeclineQuote');
    const btnIssue = document.getElementById('btnIssuePolicy');

    let activeStatus = 'all';
    let activeScope = 'all';

    const selector = window.IMSGlobal?.createTableSelector({
        tbody: tbody,
        rowSelector: 'tr.quote-data-row',
        selectionPill: document.getElementById('quoteSelectionPill'),
        selectionHint: document.getElementById('quoteSelectionHint'),
        defaultPillText: 'No quotation selected',
        defaultHintText: 'Select a quotation from the table to perform underwriting',
        selectedHintText: 'Ready for underwriting review or policy issuance',
        actionButtons: [btnAccept, btnDecline, btnIssue],
        getSelectionLabel: function (row) {
            return row.dataset.ref || 'Quotation selected';
        }
    });

    function applyFilters() {
        const query = (document.getElementById('imsGlobalSearch')?.value || '').trim().toLowerCase();
        const rows = Array.from(tbody?.querySelectorAll('tr.quote-data-row') || []);

        window.IMSGlobal?.filterCollection({
            items: rows,
            query: query,
            emptyEl: emptyRow,
            countBadgeEl: recordsBadge,
            predicate: function (row, q) {
                const rowStatus = (row.dataset.status || '').toLowerCase();
                const rowScope = (row.dataset.scope || '').toLowerCase();
                const matchStatus = activeStatus === 'all' || rowStatus === activeStatus.toLowerCase();
                const matchScope = activeScope === 'all' || rowScope === activeScope.toLowerCase();
                const matchQuery = !q || (row.textContent || '').toLowerCase().includes(q);
                return matchStatus && matchScope && matchQuery;
            }
        });

        if (pendingCountEl) {
            pendingCountEl.textContent = String(rows.filter((r) => r.dataset.status === 'Pending').length);
        }
        if (acceptedCountEl) {
            acceptedCountEl.textContent = String(rows.filter((r) => r.dataset.status === 'Accepted').length);
        }
    }

    statusButtons.forEach((btn) => {
        btn.addEventListener('click', function () {
            activeStatus = btn.dataset.status || 'all';
            statusButtons.forEach((b) => {
                const isActive = b === btn;
                b.classList.toggle('active', isActive);
                b.setAttribute('aria-selected', String(isActive));
            });
            applyFilters();
        });
    });

    scopeButtons.forEach((btn) => {
        btn.addEventListener('click', function () {
            activeScope = btn.dataset.scope || 'all';
            scopeButtons.forEach((b) => {
                const isActive = b === btn;
                b.classList.toggle('active', isActive);
                b.setAttribute('aria-selected', String(isActive));
            });
            applyFilters();
        });
    });

    btnAccept?.addEventListener('click', function () {
        window.IMSGlobal?.setRowStatusBadge(selector?.getSelected(), 'Accepted', 'bg-success-subtle text-success');
        applyFilters();
    });

    btnDecline?.addEventListener('click', function () {
        window.IMSGlobal?.setRowStatusBadge(selector?.getSelected(), 'Rejected', 'bg-danger-subtle text-danger');
        applyFilters();
    });

    btnIssue?.addEventListener('click', function () {
        window.IMSGlobal?.setRowStatusBadge(selector?.getSelected(), 'Issued', 'bg-primary-subtle text-primary');
        applyFilters();
    });

    window.IMSGlobal?.onGlobalSearch(applyFilters);
    applyFilters();
});
