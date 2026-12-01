document.addEventListener('DOMContentLoaded', function () {
    const tbody = document.getElementById('insTableBody');
    const emptyRow = document.getElementById('insEmptyRow');
    const recordsBadge = document.getElementById('insRecordsBadge');
    const searchInput = document.getElementById('imsGlobalSearch');

    function filterPolicies() {
        const query = (searchInput?.value || '').trim().toLowerCase();
        const rows = Array.from(tbody?.querySelectorAll('tr.ins-data-row') || []);
        let visibleCount = 0;

        rows.forEach((row) => {
            const text = (row.textContent || '').toLowerCase();
            const matches = !query || text.includes(query);
            row.style.display = matches ? '' : 'none';
            if (matches) visibleCount++;
        });

        if (rows.length > 0 && emptyRow) {
            emptyRow.style.display = visibleCount === 0 ? '' : 'none';
        }
        if (rows.length > 0 && recordsBadge) {
            recordsBadge.textContent = `${visibleCount} ${visibleCount === 1 ? 'record' : 'records'}`;
        }
    }

    searchInput?.addEventListener('input', filterPolicies);
});
