document.addEventListener('DOMContentLoaded', function () {
    const viewButtons = document.querySelectorAll('#reportViewTabs .fin-seg-btn');
    const adminOwnerSection = document.getElementById('adminOwnerSection');
    const partnerPerformanceSection = document.getElementById('partnerPerformanceSection');
    const btnViewOwner = document.getElementById('btnViewAdminOwnerReport');

    const carrierFilter = document.getElementById('partnerCarrierFilter');
    const partnerSearch = document.getElementById('partnerSearchInput');
    const globalSearch = document.getElementById('imsGlobalSearch');
    const tbody = document.getElementById('partnerTableBody');
    const emptyRow = document.getElementById('partnerEmptyRow');

    function setReportView(view) {
        viewButtons.forEach((btn) => {
            const active = btn.dataset.view === view;
            btn.classList.toggle('active', active);
            btn.setAttribute('aria-selected', String(active));
        });

        const showOwner = view === 'full' || view === 'admin';
        const showPartner = view === 'full' || view === 'partner';

        adminOwnerSection?.classList.toggle('is-hidden', !showOwner);
        partnerPerformanceSection?.classList.toggle('is-hidden', !showPartner);
    }

    viewButtons.forEach((btn) => {
        btn.addEventListener('click', function () {
            setReportView(btn.dataset.view || 'full');
        });
    });

    btnViewOwner?.addEventListener('click', function () {
        setReportView('admin');
    });

    function filterPartnerRows() {
        const selectedCarrier = (carrierFilter?.value || 'all').toLowerCase();
        const localQuery = (partnerSearch?.value || '').trim().toLowerCase();
        const topQuery = (globalSearch?.value || '').trim().toLowerCase();
        const rows = Array.from(tbody?.querySelectorAll('tr.fin-data-row') || []);

        let visibleCount = 0;
        rows.forEach((row) => {
            const company = (row.dataset.company || '').toLowerCase();
            const text = (row.textContent || '').toLowerCase();
            const matchesCarrier = selectedCarrier === 'all' || company === selectedCarrier;
            const matchesLocal = !localQuery || text.includes(localQuery);
            const matchesGlobal = !topQuery || text.includes(topQuery);
            const visible = matchesCarrier && matchesLocal && matchesGlobal;
            row.style.display = visible ? '' : 'none';
            if (visible) visibleCount++;
        });

        emptyRow?.classList.toggle('is-hidden', visibleCount > 0);
    }

    carrierFilter?.addEventListener('change', filterPartnerRows);
    partnerSearch?.addEventListener('input', filterPartnerRows);
    globalSearch?.addEventListener('input', filterPartnerRows);
});
