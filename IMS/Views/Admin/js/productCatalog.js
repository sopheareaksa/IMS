document.addEventListener('DOMContentLoaded', function () {
    const tbody = document.getElementById('productTableBody');
    const emptyRow = document.getElementById('prodEmptyRow');
    const totalsBadge = document.getElementById('prodTotalsBadge');
    const selectionPill = document.getElementById('prodSelectionPill');

    const btnEdit = document.getElementById('btnEditPlan');
    const btnToggleStatus = document.getElementById('btnTogglePlanStatus');
    const btnRemove = document.getElementById('btnRemovePlan');

    const addTrigger = document.getElementById('btnAddPlanModal');
    const modalEl = document.getElementById('planFormModal');
    const modalTitle = document.getElementById('planFormModalLabel');
    const planForm = document.getElementById('planMemberForm');
    const editModeInput = document.getElementById('planEditMode');
    const nameInput = document.getElementById('planName');
    const categoryInput = document.getElementById('planCategory');
    const carrierInput = document.getElementById('planCarrier');
    const premiumInput = document.getElementById('planPremium');
    const statusSelect = document.getElementById('planStatus');

    const selector = window.IMSGlobal?.createTableSelector({
        tbody: tbody,
        rowSelector: 'tr.prod-data-row',
        selectionPill: selectionPill,
        selectionHint: document.getElementById('prodSelectionHint'),
        defaultPillText: 'No plan selected',
        defaultHintText: 'Select an insurance plan from the table to perform actions',
        selectedHintText: 'Ready to edit, toggle status, or remove plan',
        actionButtons: [btnEdit, btnToggleStatus, btnRemove],
        getSelectionLabel: function (row) {
            return row.dataset.name || 'Plan selected';
        }
    });

    function applyFilter(query) {
        window.IMSGlobal?.filterCollection({
            items: tbody?.querySelectorAll('tr.prod-data-row'),
            query: query || '',
            emptyEl: emptyRow,
            countBadgeEl: totalsBadge,
            countFormat: 'totals'
        });
    }

    window.IMSGlobal?.onGlobalSearch(applyFilter);

    addTrigger?.addEventListener('click', function () {
        if (editModeInput) editModeInput.value = 'add';
        if (modalTitle) modalTitle.textContent = 'Add Insurance Plan';
        planForm?.reset();
        if (carrierInput) carrierInput.value = 'Host Platform';
    });

    btnEdit?.addEventListener('click', function () {
        const selectedRow = selector?.getSelected();
        if (!selectedRow || !modalEl || typeof bootstrap === 'undefined') return;
        if (editModeInput) editModeInput.value = 'edit';
        if (modalTitle) modalTitle.textContent = 'Edit Insurance Plan';
        if (nameInput) nameInput.value = selectedRow.dataset.name || '';
        if (categoryInput) categoryInput.value = selectedRow.dataset.category || '';
        if (carrierInput) carrierInput.value = selectedRow.dataset.carrier || 'Host Platform';
        if (premiumInput) premiumInput.value = selectedRow.dataset.premium || '0';
        if (statusSelect) statusSelect.value = selectedRow.dataset.status || 'Published';

        bootstrap.Modal.getOrCreateInstance(modalEl).show();
    });

    btnToggleStatus?.addEventListener('click', function () {
        const selectedRow = selector?.getSelected();
        if (!selectedRow) return;
        const nextStatus = selectedRow.dataset.status === 'Published' ? 'Draft' : 'Published';
        const badgeClass = nextStatus === 'Published'
            ? 'bg-success-subtle text-success'
            : 'bg-secondary-subtle text-secondary';
        window.IMSGlobal?.setRowStatusBadge(selectedRow, nextStatus, badgeClass);
    });

    btnRemove?.addEventListener('click', function () {
        const selectedRow = selector?.getSelected();
        if (!selectedRow) return;
        selector?.clear();
        selectedRow.remove();
        applyFilter(document.getElementById('imsGlobalSearch')?.value || '');
    });

    function buildRowHtml(data) {
        const esc = window.IMSGlobal.escapeHtml;
        const badgeClass = data.status === 'Published'
            ? 'bg-success-subtle text-success'
            : 'bg-secondary-subtle text-secondary';
        const formattedPremium = Number(data.premium || 0).toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

        return `
            <td class="text-center text-primary">&bull;</td>
            <td data-col="name" class="fw-semibold text-dark">${esc(data.name)}</td>
            <td data-col="category">${esc(data.category)}</td>
            <td data-col="carrier">${esc(data.carrier)}</td>
            <td data-col="premium">$${formattedPremium}</td>
            <td data-col="status" class="text-end"><span class="badge ${badgeClass}">${esc(data.status)}</span></td>
        `;
    }

    planForm?.addEventListener('submit', function (event) {
        event.preventDefault();
        if (!tbody) return;

        const data = {
            name: (nameInput?.value || '').trim(),
            category: (categoryInput?.value || '').trim(),
            carrier: (carrierInput?.value || 'Host Platform').trim(),
            premium: (premiumInput?.value || '0').trim(),
            status: statusSelect?.value || 'Published'
        };

        if (!data.name || !data.category) return;

        const selectedRow = selector?.getSelected();
        if (editModeInput?.value === 'edit' && selectedRow) {
            Object.assign(selectedRow.dataset, data);
            selectedRow.innerHTML = buildRowHtml(data);
            if (selectionPill) selectionPill.textContent = data.name;
        } else {
            const tr = document.createElement('tr');
            tr.className = 'prod-data-row';
            Object.assign(tr.dataset, data);
            tr.innerHTML = buildRowHtml(data);
            tbody.appendChild(tr);
        }

        if (modalEl && typeof bootstrap !== 'undefined') {
            bootstrap.Modal.getInstance(modalEl)?.hide();
        }
        applyFilter(document.getElementById('imsGlobalSearch')?.value || '');
    });

    applyFilter('');
});
