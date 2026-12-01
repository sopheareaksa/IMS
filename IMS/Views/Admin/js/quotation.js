document.addEventListener('DOMContentLoaded', function () {
    const tbody = document.getElementById('quoteTableBody');
    const emptyRow = document.getElementById('quoteEmptyRow');
    const recordsBadge = document.getElementById('quoteRecordsBadge');
    const pendingCountEl = document.getElementById('quotePendingCount');
    const acceptedCountEl = document.getElementById('quoteAcceptedCount');

    const statusButtons = document.querySelectorAll('#quoteStatusFilter .quote-seg-btn');
    const scopeButtons = document.querySelectorAll('#quoteScopeFilter .quote-seg-btn');

    const selectionPill = document.getElementById('quoteSelectionPill');
    const selectionHint = document.getElementById('quoteSelectionHint');
    const btnAccept = document.getElementById('btnAcceptQuote');
    const btnDecline = document.getElementById('btnDeclineQuote');
    const btnIssue = document.getElementById('btnIssuePolicy');
    const actionButtons = [btnAccept, btnDecline, btnIssue];

    let activeStatus = 'all';
    let activeScope = 'all';
    let selectedRow = null;

    function updateCounts() {
        const rows = Array.from(tbody?.querySelectorAll('tr.quote-data-row') || []);
        const visibleRows = rows.filter((row) => row.style.display !== 'none');

        if (emptyRow) {
            emptyRow.style.display = visibleRows.length === 0 ? '' : 'none';
        }
        if (recordsBadge) {
            recordsBadge.textContent = `${visibleRows.length} ${visibleRows.length === 1 ? 'record' : 'records'}`;
        }
        if (pendingCountEl) {
            pendingCountEl.textContent = String(rows.filter((r) => r.dataset.status === 'Pending').length);
        }
        if (acceptedCountEl) {
            acceptedCountEl.textContent = String(rows.filter((r) => r.dataset.status === 'Accepted').length);
        }
    }

    function applyFilters() {
        const query = (document.getElementById('imsGlobalSearch')?.value || '').trim().toLowerCase();
        const rows = tbody?.querySelectorAll('tr.quote-data-row') || [];

        rows.forEach((row) => {
            const rowStatus = (row.dataset.status || '').toLowerCase();
            const rowScope = (row.dataset.scope || '').toLowerCase();
            const rowText = (row.textContent || '').toLowerCase();

            const matchStatus = activeStatus === 'all' || rowStatus === activeStatus.toLowerCase();
            const matchScope = activeScope === 'all' || rowScope === activeScope.toLowerCase();
            const matchQuery = !query || rowText.includes(query);

            row.style.display = matchStatus && matchScope && matchQuery ? '' : 'none';
        });

        updateCounts();
    }

    function setSelectedRow(row) {
        if (selectedRow) {
            selectedRow.classList.remove('is-selected');
        }

        if (!row || selectedRow === row) {
            selectedRow = null;
            if (selectionPill) {
                selectionPill.textContent = 'No quotation selected';
                selectionPill.classList.remove('has-selection');
            }
            if (selectionHint) {
                selectionHint.textContent = 'Select a quotation from the table to perform underwriting';
            }
            actionButtons.forEach((btn) => {
                if (btn) btn.disabled = true;
            });
            return;
        }

        selectedRow = row;
        selectedRow.classList.add('is-selected');

        if (selectionPill) {
            selectionPill.textContent = selectedRow.dataset.ref || 'Quotation selected';
            selectionPill.classList.add('has-selection');
        }
        if (selectionHint) {
            selectionHint.textContent = 'Ready for underwriting review or policy issuance';
        }
        actionButtons.forEach((btn) => {
            if (btn) btn.disabled = false;
        });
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

    tbody?.addEventListener('click', function (event) {
        const row = event.target.closest('tr.quote-data-row');
        if (!row) return;
        setSelectedRow(row);
    });

    function setRowStatus(newStatus, badgeClass) {
        if (!selectedRow) return;
        selectedRow.dataset.status = newStatus;
        const statusCell = selectedRow.querySelector('[data-col="status"]');
        if (statusCell) {
            statusCell.innerHTML = `<span class="badge ${badgeClass}">${newStatus}</span>`;
        }
        applyFilters();
    }

    btnAccept?.addEventListener('click', function () {
        setRowStatus('Accepted', 'bg-success-subtle text-success');
    });

    btnDecline?.addEventListener('click', function () {
        setRowStatus('Rejected', 'bg-danger-subtle text-danger');
    });

    btnIssue?.addEventListener('click', function () {
        setRowStatus('Issued', 'bg-primary-subtle text-primary');
    });

    document.getElementById('imsGlobalSearch')?.addEventListener('input', applyFilters);

    updateCounts();
});
