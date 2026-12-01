document.addEventListener('DOMContentLoaded', function () {
    const searchInput = document.getElementById('mpSearchInput');
    const globalSearch = document.getElementById('imsGlobalSearch');
    const categoryFilter = document.getElementById('mpCategoryFilter');
    const packageFilter = document.getElementById('mpPackageFilter');
    const applyBtn = document.getElementById('mpApplyFilterBtn');
    const cards = Array.from(document.querySelectorAll('[data-plan-card]'));
    const emptyState = document.getElementById('mpEmptyState');

    const modalEl = document.getElementById('mpPlanModal');
    const modalLabel = document.getElementById('mpPlanModalLabel');
    const modalCategory = document.getElementById('mpModalCategory');
    const modalPackage = document.getElementById('mpModalPackage');
    const modalTitle = document.getElementById('mpModalPlanTitle');
    const modalProvider = document.getElementById('mpModalProvider');
    const modalDesc = document.getElementById('mpModalDesc');
    const modalPremium = document.getElementById('mpModalPremium');

    function applyFilters() {
        const localQuery = (searchInput?.value || '').trim().toLowerCase();
        const topQuery = (globalSearch?.value || '').trim().toLowerCase();
        const selectedCategory = (categoryFilter?.value || 'all').toLowerCase();
        const selectedPackage = (packageFilter?.value || 'all').toLowerCase();

        let visibleCount = 0;

        cards.forEach((card) => {
            const name = (card.dataset.planName || '').toLowerCase();
            const cat = (card.dataset.category || '').toLowerCase();
            const pkg = (card.dataset.package || '').toLowerCase();
            const text = (card.textContent || '').toLowerCase();

            const matchLocal = !localQuery || name.includes(localQuery) || text.includes(localQuery);
            const matchTop = !topQuery || text.includes(topQuery);
            const matchCat = selectedCategory === 'all' || cat === selectedCategory;
            const matchPkg = selectedPackage === 'all' || pkg === selectedPackage;

            const visible = matchLocal && matchTop && matchCat && matchPkg;
            card.style.display = visible ? '' : 'none';
            if (visible) visibleCount++;
        });

        emptyState?.classList.toggle('is-hidden', visibleCount > 0);
    }

    searchInput?.addEventListener('input', applyFilters);
    globalSearch?.addEventListener('input', applyFilters);
    categoryFilter?.addEventListener('change', applyFilters);
    packageFilter?.addEventListener('change', applyFilters);
    applyBtn?.addEventListener('click', applyFilters);

    function openPlanModal(card, modeTitle) {
        if (!card || !modalEl || typeof bootstrap === 'undefined') return;
        if (modalLabel) modalLabel.textContent = modeTitle;
        if (modalCategory) modalCategory.textContent = card.dataset.category || '';
        if (modalPackage) modalPackage.textContent = card.dataset.package || '';
        if (modalTitle) modalTitle.textContent = card.dataset.planName || '';
        if (modalProvider) modalProvider.textContent = card.dataset.provider || '';
        if (modalDesc) modalDesc.textContent = card.dataset.desc || '';
        if (modalPremium) modalPremium.textContent = card.dataset.premium || '';
        bootstrap.Modal.getOrCreateInstance(modalEl).show();
    }

    cards.forEach((card) => {
        card.querySelector('.js-get-quote')?.addEventListener('click', function () {
            openPlanModal(card, 'Request Insurance Quote');
        });
        card.querySelector('.js-view-detail')?.addEventListener('click', function () {
            openPlanModal(card, 'Insurance Plan Details');
        });
    });
});
