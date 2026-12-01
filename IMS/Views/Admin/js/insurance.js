document.addEventListener('DOMContentLoaded', function () {
    const tbody = document.getElementById('insTableBody');
    const emptyRow = document.getElementById('insEmptyRow');
    const recordsBadge = document.getElementById('insRecordsBadge');

    window.IMSGlobal?.onGlobalSearch(function (query) {
        const rows = Array.from(tbody?.querySelectorAll('tr.ins-data-row') || []);
        if (rows.length === 0) return;

        window.IMSGlobal.filterCollection({
            items: rows,
            query: query,
            emptyEl: emptyRow,
            countBadgeEl: recordsBadge
        });
    });
});
