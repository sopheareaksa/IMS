document.addEventListener('DOMContentLoaded', function () {
    const tbody = document.getElementById('staffTableBody');
    const emptyRow = document.getElementById('staffEmptyRow');
    const recordsBadge = document.getElementById('staffRecordsBadge');
    const agencyFilter = document.getElementById('staffAgencyFilter');
    const selectionPill = document.getElementById('staffSelectionPill');
    const selectionHint = document.getElementById('staffSelectionHint');

    const btnEdit = document.getElementById('btnEditStaff');
    const btnToggleAlerts = document.getElementById('btnToggleAlerts');
    const btnRemove = document.getElementById('btnRemoveStaff');
    const actionButtons = [btnEdit, btnToggleAlerts, btnRemove];

    const addStaffTrigger = document.getElementById('btnAddStaffModal');
    const modalEl = document.getElementById('staffFormModal');
    const modalTitle = document.getElementById('staffFormModalLabel');
    const staffForm = document.getElementById('staffMemberForm');
    const editModeInput = document.getElementById('staffEditMode');
    const fullNameInput = document.getElementById('staffFullName');
    const emailInput = document.getElementById('staffEmail');
    const companyInput = document.getElementById('staffCompany');
    const agentInput = document.getElementById('staffAgent');
    const alertsSelect = document.getElementById('staffAlerts');
    const statusSelect = document.getElementById('staffStatus');

    let selectedRow = null;

    function updateCounts() {
        const rows = Array.from(tbody?.querySelectorAll('tr.staff-data-row') || []);
        const visibleRows = rows.filter((row) => row.style.display !== 'none');

        if (emptyRow) {
            emptyRow.style.display = visibleRows.length === 0 ? '' : 'none';
        }
        if (recordsBadge) {
            recordsBadge.textContent = `${visibleRows.length} ${visibleRows.length === 1 ? 'record' : 'records'}`;
        }

        const allOption = agencyFilter?.querySelector('option[value="all"]');
        if (allOption) {
            allOption.textContent = `All Companies & Host (${rows.length} Staff)`;
        }
    }

    function setSelectedRow(row) {
        if (selectedRow) {
            selectedRow.classList.remove('is-selected');
        }

        if (!row || selectedRow === row) {
            selectedRow = null;
            if (selectionPill) {
                selectionPill.textContent = 'No staff selected';
                selectionPill.classList.remove('has-selection');
            }
            if (selectionHint) {
                selectionHint.textContent = 'Select a staff member from the table to perform actions';
            }
            actionButtons.forEach((btn) => {
                if (btn) btn.disabled = true;
            });
            return;
        }

        selectedRow = row;
        selectedRow.classList.add('is-selected');

        if (selectionPill) {
            selectionPill.textContent = selectedRow.dataset.name || 'Staff selected';
            selectionPill.classList.add('has-selection');
        }
        if (selectionHint) {
            selectionHint.textContent = 'Ready to edit, toggle alerts, or remove staff';
        }
        actionButtons.forEach((btn) => {
            if (btn) btn.disabled = false;
        });
    }

    function applyFilters() {
        const agency = (agencyFilter?.value || 'all').toLowerCase();
        const query = (document.getElementById('imsGlobalSearch')?.value || '').trim().toLowerCase();
        const rows = tbody?.querySelectorAll('tr.staff-data-row') || [];

        rows.forEach((row) => {
            const rowCompany = (row.dataset.company || '').toLowerCase();
            const rowText = (row.textContent || '').toLowerCase();
            const matchesAgency = agency === 'all' || rowCompany === agency;
            const matchesQuery = !query || rowText.includes(query);
            row.style.display = matchesAgency && matchesQuery ? '' : 'none';
        });

        updateCounts();
    }

    tbody?.addEventListener('click', function (event) {
        const row = event.target.closest('tr.staff-data-row');
        if (!row) return;
        setSelectedRow(row);
    });

    agencyFilter?.addEventListener('change', applyFilters);
    document.getElementById('imsGlobalSearch')?.addEventListener('input', applyFilters);

    addStaffTrigger?.addEventListener('click', function () {
        if (editModeInput) editModeInput.value = 'add';
        if (modalTitle) modalTitle.textContent = 'Add New Staff Member';
        staffForm?.reset();
        if (companyInput) companyInput.value = 'Host Platform';
    });

    btnEdit?.addEventListener('click', function () {
        if (!selectedRow || !modalEl || typeof bootstrap === 'undefined') return;
        if (editModeInput) editModeInput.value = 'edit';
        if (modalTitle) modalTitle.textContent = 'Edit Staff Member';
        if (fullNameInput) fullNameInput.value = selectedRow.dataset.name || '';
        if (emailInput) emailInput.value = selectedRow.dataset.email || '';
        if (companyInput) companyInput.value = selectedRow.dataset.company || 'Host Platform';
        if (agentInput) agentInput.value = selectedRow.dataset.agent || '';
        if (alertsSelect) alertsSelect.value = selectedRow.dataset.alerts || 'Enabled';
        if (statusSelect) statusSelect.value = selectedRow.dataset.status || 'Active';

        bootstrap.Modal.getOrCreateInstance(modalEl).show();
    });

    btnToggleAlerts?.addEventListener('click', function () {
        if (!selectedRow) return;
        const nextAlerts = selectedRow.dataset.alerts === 'Enabled' ? 'Paused' : 'Enabled';
        selectedRow.dataset.alerts = nextAlerts;
        const alertCell = selectedRow.querySelector('[data-col="alerts"]');
        if (alertCell) {
            const badgeClass = nextAlerts === 'Enabled'
                ? 'bg-primary-subtle text-primary'
                : 'bg-secondary-subtle text-secondary';
            alertCell.innerHTML = `<span class="badge ${badgeClass}">${nextAlerts}</span>`;
        }
    });

    btnRemove?.addEventListener('click', function () {
        if (!selectedRow) return;
        const toRemove = selectedRow;
        setSelectedRow(null);
        toRemove.remove();
        updateCounts();
    });

    function buildRowHtml(data) {
        const alertBadge = data.alerts === 'Enabled'
            ? 'bg-primary-subtle text-primary'
            : 'bg-secondary-subtle text-secondary';
        const statusBadge = data.status === 'Active'
            ? 'bg-success-subtle text-success'
            : 'bg-secondary-subtle text-secondary';

        return `
            <td class="text-center text-primary">&bull;</td>
            <td data-col="name" class="fw-semibold text-dark">${escapeHtml(data.name)}</td>
            <td data-col="email">${escapeHtml(data.email)}</td>
            <td data-col="company">${escapeHtml(data.company)}</td>
            <td data-col="agent">${escapeHtml(data.agent || '—')}</td>
            <td data-col="alerts"><span class="badge ${alertBadge}">${escapeHtml(data.alerts)}</span></td>
            <td data-col="status" class="text-end"><span class="badge ${statusBadge}">${escapeHtml(data.status)}</span></td>
        `;
    }

    function escapeHtml(value) {
        const div = document.createElement('div');
        div.textContent = value;
        return div.innerHTML;
    }

    staffForm?.addEventListener('submit', function (event) {
        event.preventDefault();
        if (!tbody) return;

        const data = {
            name: (fullNameInput?.value || '').trim(),
            email: (emailInput?.value || '').trim(),
            company: (companyInput?.value || 'Host Platform').trim(),
            agent: (agentInput?.value || '').trim(),
            alerts: alertsSelect?.value || 'Enabled',
            status: statusSelect?.value || 'Active'
        };

        if (!data.name || !data.email) return;

        if (editModeInput?.value === 'edit' && selectedRow) {
            selectedRow.dataset.name = data.name;
            selectedRow.dataset.email = data.email;
            selectedRow.dataset.company = data.company;
            selectedRow.dataset.agent = data.agent;
            selectedRow.dataset.alerts = data.alerts;
            selectedRow.dataset.status = data.status;
            selectedRow.innerHTML = buildRowHtml(data);
            if (selectionPill) selectionPill.textContent = data.name;
        } else {
            const tr = document.createElement('tr');
            tr.className = 'staff-data-row';
            tr.dataset.name = data.name;
            tr.dataset.email = data.email;
            tr.dataset.company = data.company;
            tr.dataset.agent = data.agent;
            tr.dataset.alerts = data.alerts;
            tr.dataset.status = data.status;
            tr.innerHTML = buildRowHtml(data);
            tbody.appendChild(tr);

            if (agencyFilter && !Array.from(agencyFilter.options).some((opt) => opt.value === data.company)) {
                const opt = document.createElement('option');
                opt.value = data.company;
                opt.textContent = data.company;
                agencyFilter.appendChild(opt);
            }
        }

        if (modalEl && typeof bootstrap !== 'undefined') {
            bootstrap.Modal.getInstance(modalEl)?.hide();
        }
        applyFilters();
    });

    updateCounts();
});
