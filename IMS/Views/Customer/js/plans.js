document.addEventListener('DOMContentLoaded', function () {
    const search = document.getElementById('customerPlanSearch');
    const category = document.getElementById('customerPlanCategory');
    const packageFilter = document.getElementById('customerPlanPackage');
    const cards = Array.from(document.querySelectorAll('[data-plan-card]'));
    const emptyState = document.getElementById('customerPlansEmpty');
    const filterButton = document.getElementById('customerPlanFilterButton');

    function filterPlans() {
        const query = (search?.value || '').trim().toLowerCase();
        const selectedCategory = category?.value || '';
        const selectedPackage = packageFilter?.value || '';
        let visibleCount = 0;

        cards.forEach(function (card) {
            const matchesQuery = !query || (card.getAttribute('data-search') || '').toLowerCase().includes(query);
            const matchesCategory = !selectedCategory || card.getAttribute('data-category') === selectedCategory;
            const matchesPackage = !selectedPackage || card.getAttribute('data-package') === selectedPackage;
            const isVisible = matchesQuery && matchesCategory && matchesPackage;
            card.hidden = !isVisible;
            if (isVisible) visibleCount += 1;
        });

        if (emptyState) emptyState.style.display = visibleCount === 0 ? 'block' : 'none';
    }

    search?.addEventListener('input', filterPlans);
    category?.addEventListener('change', filterPlans);
    packageFilter?.addEventListener('change', filterPlans);
    filterButton?.addEventListener('click', filterPlans);
});
