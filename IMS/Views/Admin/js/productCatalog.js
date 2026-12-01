document.addEventListener('DOMContentLoaded', function () {
    const tbody = document.getElementById('productTableBody');
    const emptyRow = document.getElementById('prodEmptyRow');
    const totalsBadge = document.getElementById('prodTotalsBadge');
    const selectionPill = document.getElementById('prodSelectionPill');
    const selectionHint = document.getElementById('prodSelectionHint');

    const btnEdit = document.getElementById('btnEditPlan');
    const btnToggleStatus = document.getElementById('btnTogglePlanStatus');
    const btnRemove = document.getElementById('btnRemovePlan');
    const actionButtons = [btnEdit, btnToggleStatus, btnRemove];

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

    let selectedRow = null;

    function updateCounts() {
        const rows = Array.from(tbody?.querySelectorAll('tr.prod-data-row') || []);
        const visibleRows = rows.filter((row) => row.style.display !== 'none');

        if (emptyRow) {
            emptyRow.style.display = visibleRows.length === 0 ? '' : 'none';
        }
        if (totalsBadge) {
            totalsBadge.textContent = `${visibleRows.length} Totals`;
        }
    }

    function setSelectedRow(row) {
        if (selectedRow) {
            selectedRow.classList.remove('is-selected');
        }

        if (!row || selectedRow === row) {
            selectedRow = null;
            if (selectionPill) {
                selectionPill.textContent = 'No plan selected';
                selectionPill.classList.remove('has-selection');
            }
            if (selectionHint) {
                selectionHint.textContent = 'Select an insurance plan from the table to perform actions';
            }
            actionButtons.forEach((btn) => {
                if (btn) btn.disabled = true;
            });
            return;
        }

        selectedRow = row;
        selectedRow.classList.add('is-selected');

        if (selectionPill) {
            selectionPill.textContent = selectedRow.dataset.name || 'Plan selected';
            selectionPill.classList.add('has-selection');
        }
        if (selectionHint) {
            selectionHint.textContent = 'Ready to edit, toggle status, or remove plan';
        }
        actionButtons.forEach((btn) => {
            if (btn) btn.disabled = false;
        });
    }

    function applyFilter() {
        const query = (document.getElementById('imsGlobalSearch')?.value || '').trim().toLowerCase();
        const rows = tbody?.querySelectorAll('tr.prod-data-row') || [];
        rows.forEach((row) => {
            const text = (row.textContent || '').toLowerCase();
            row.style.display = !query || text.includes(query) ? '' : 'none';
        });
        updateCounts();
    }

    tbody?.addEventListener('click', function (event) {
        const row = event.target.closest('tr.prod-data-row');
        if (!row) return;
        setSelectedRow(row);
    });

    document.getElementById('imsGlobalSearch')?.addEventListener('input', applyFilter);

    addTrigger?.addEventListener('click', function () {
        if (editModeInput) editModeInput.value = 'add';
        if (modalTitle) modalTitle.textContent = 'Add Insurance Plan';
        planForm?.reset();
        if (carrierInput) carrierInput.value = 'Host Platform';
    });

    btnEdit?.addEventListener('click', function () {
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
        if (!selectedRow) return;
        const nextStatus = selectedRow.dataset.status === 'Published' ? 'Draft' : 'Published';
        selectedRow.dataset.status = nextStatus;
        const statusCell = selectedRow.querySelector('[data-col="status"]');
        if (statusCell) {
            const badgeClass = nextStatus === 'Published'
                ? 'bg-success-subtle text-success'
                : 'bg-secondary-subtle text-secondary';
            statusCell.innerHTML = `<span class="badge ${badgeClass}">${nextStatus}</span>`;
        }
    });

    btnRemove?.addEventListener('click', function () {
        if (!selectedRow) return;
        const toRemove = selectedRow;
        setSelectedRow(null);
        toRemove.remove();
        updateCounts();
    });

    function escapeHtml(value) {
        const div = document.createElement('div');
        div.textContent = value;
        return div.innerHTML;
    }

    function buildRowHtml(data) {
        const badgeClass = data.status === 'Published'
            ? 'bg-success-subtle text-success'
            : 'bg-secondary-subtle text-secondary';
        const formattedPremium = Number(data.premium || 0).toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

        return `
            <td class="text-center text-primary">&bull;</td>
            <td data-col="name" class="fw-semibold text-dark">${escapeHtml(data.name)}</td>
            <td data-col="category">${escapeHtml(data.category)}</td>
            <td data-col="carrier">${escapeHtml(data.carrier)}</td>
            <td data-col="premium">$${formattedPremium}</td>
            <td data-col="status" class="text-end"><span class="badge ${badgeClass}">${escapeHtml(data.status)}</span></td>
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

        if (editModeInput?.value === 'edit' && selectedRow) {
            selectedRow.dataset.name = data.name;
            selectedRow.dataset.category = data.category;
            selectedRow.dataset.carrier = data.carrier;
            selectedRow.dataset.premium = data.premium;
            selectedRow.dataset.status = data.status;
            selectedRow.innerHTML = buildRowHtml(data);
            if (selectionPill) selectionPill.textContent = data.name;
        } else {
            const tr = document.createElement('tr');
            tr.className = 'prod-data-row';
            tr.dataset.name = data.name;
            tr.dataset.category = data.category;
            tr.dataset.carrier = data.carrier;
            tr.dataset.premium = data.premium;
            tr.dataset.status = data.status;
            tr.innerHTML = buildRowHtml(data);
            tbody.appendChild(tr);
        }

        if (modalEl && typeof bootstrap !== 'undefined') {
            bootstrap.Modal.getInstance(modalEl)?.hide();
        }
        applyFilter();
    });

    updateCounts();
});
