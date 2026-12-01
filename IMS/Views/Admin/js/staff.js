document.addEventListener('DOMContentLoaded', function () {
    const tbody = document.getElementById('staffTableBody');
    const emptyRow = document.getElementById('staffEmptyRow');
    const recordsBadge = document.getElementById('staffRecordsBadge');
    const agencyFilter = document.getElementById('staffAgencyFilter');
    const selectionPill = document.getElementById('staffSelectionPill');

    const btnEdit = document.getElementById('btnEditStaff');
    const btnToggleAlerts = document.getElementById('btnToggleAlerts');
    const btnRemove = document.getElementById('btnRemoveStaff');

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

    const selector = window.IMSGlobal?.createTableSelector({
        tbody: tbody,
        rowSelector: 'tr.staff-data-row',
        selectionPill: selectionPill,
        selectionHint: document.getElementById('staffSelectionHint'),
        defaultPillText: 'No staff selected',
        defaultHintText: 'Select a staff member from the table to perform actions',
        selectedHintText: 'Ready to edit, toggle alerts, or remove staff',
        actionButtons: [btnEdit, btnToggleAlerts, btnRemove],
        getSelectionLabel: function (row) {
            return row.dataset.name || 'Staff selected';
        }
    });

    function applyFilters() {
        const agency = (agencyFilter?.value || 'all').toLowerCase();
        const query = (document.getElementById('imsGlobalSearch')?.value || '').trim().toLowerCase();
        const rows = Array.from(tbody?.querySelectorAll('tr.staff-data-row') || []);

        window.IMSGlobal?.filterCollection({
            items: rows,
            query: query,
            emptyEl: emptyRow,
            countBadgeEl: recordsBadge,
            predicate: function (row, q) {
                const rowCompany = (row.dataset.company || '').toLowerCase();
                const matchesAgency = agency === 'all' || rowCompany === agency;
                const matchesQuery = !q || (row.textContent || '').toLowerCase().includes(q);
                return matchesAgency && matchesQuery;
            }
        });

        const allOption = agencyFilter?.querySelector('option[value="all"]');
        if (allOption) {
            allOption.textContent = `All Companies & Host (${rows.length} Staff)`;
        }
    }

    agencyFilter?.addEventListener('change', applyFilters);
    window.IMSGlobal?.onGlobalSearch(applyFilters);

    addStaffTrigger?.addEventListener('click', function () {
        if (editModeInput) editModeInput.value = 'add';
        if (modalTitle) modalTitle.textContent = 'Add New Staff Member';
        staffForm?.reset();
        if (companyInput) companyInput.value = 'Host Platform';
    });

    btnEdit?.addEventListener('click', function () {
        const selectedRow = selector?.getSelected();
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
        const selectedRow = selector?.getSelected();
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
        const selectedRow = selector?.getSelected();
        if (!selectedRow) return;
        selector?.clear();
        selectedRow.remove();
        applyFilters();
    });

    function buildRowHtml(data) {
        const esc = window.IMSGlobal.escapeHtml;
        const alertBadge = data.alerts === 'Enabled'
            ? 'bg-primary-subtle text-primary'
            : 'bg-secondary-subtle text-secondary';
        const statusBadge = data.status === 'Active'
            ? 'bg-success-subtle text-success'
            : 'bg-secondary-subtle text-secondary';

        return `
            <td class="text-center text-primary">&bull;</td>
            <td data-col="name" class="fw-semibold text-dark">${esc(data.name)}</td>
            <td data-col="email">${esc(data.email)}</td>
            <td data-col="company">${esc(data.company)}</td>
            <td data-col="agent">${esc(data.agent || '—')}</td>
            <td data-col="alerts"><span class="badge ${alertBadge}">${esc(data.alerts)}</span></td>
            <td data-col="status" class="text-end"><span class="badge ${statusBadge}">${esc(data.status)}</span></td>
        `;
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

        const selectedRow = selector?.getSelected();
        if (editModeInput?.value === 'edit' && selectedRow) {
            Object.assign(selectedRow.dataset, data);
            selectedRow.innerHTML = buildRowHtml(data);
            if (selectionPill) selectionPill.textContent = data.name;
        } else {
            const tr = document.createElement('tr');
            tr.className = 'staff-data-row';
            Object.assign(tr.dataset, data);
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

    applyFilters();
});
