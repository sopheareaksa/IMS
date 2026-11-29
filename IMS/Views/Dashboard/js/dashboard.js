document.addEventListener('DOMContentLoaded', function () {
    initGreeting();
    renderPlatformDonut();
    initDashboardSearch();

    function initGreeting() {
        const heading = document.getElementById('dashGreeting');
        if (!heading) return;

        const userName = heading.getAttribute('data-user-name') || 'System Administrator';
        const hour = new Date().getHours();
        let period = 'Good evening';

        if (hour < 12) {
            period = 'Good morning';
        } else if (hour < 17) {
            period = 'Good afternoon';
        }

        heading.textContent = `${period}, ${userName}`;
    }

    function renderPlatformDonut() {
        const svg = document.getElementById('dashSummaryDonut');
        if (!svg) return;

        const segments = [
            { value: Number(svg.dataset.active || 0), color: '#2563eb' },
            { value: Number(svg.dataset.quotations || 0), color: '#10b981' },
            { value: Number(svg.dataset.pending || 0), color: '#f59e0b' },
            { value: Number(svg.dataset.claims || 0), color: '#e11d48' }
        ];

        const total = segments.reduce((sum, item) => sum + item.value, 0);
        const radius = 44;
        const circumference = 2 * Math.PI * radius;
        const gap = 4;

        let offset = 0;

        segments.forEach((seg) => {
            const fraction = total > 0 ? seg.value / total : 1 / segments.length;
            const dashLength = Math.max(0, fraction * circumference - gap);
            if (dashLength <= 0) return;

            const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circle.setAttribute('cx', '60');
            circle.setAttribute('cy', '60');
            circle.setAttribute('r', String(radius));
            circle.setAttribute('fill', 'none');
            circle.setAttribute('stroke', seg.color);
            circle.setAttribute('stroke-width', '14');
            circle.setAttribute('stroke-linecap', 'butt');
            circle.setAttribute('stroke-dasharray', `${dashLength.toFixed(2)} ${circumference.toFixed(2)}`);
            circle.setAttribute('stroke-dashoffset', (-offset).toFixed(2));
            svg.appendChild(circle);

            offset += fraction * circumference;
        });
    }

    function initDashboardSearch() {
        const searchInput = document.getElementById('imsGlobalSearch');
        if (!searchInput) return;

        const searchableItems = document.querySelectorAll('[data-searchable]');
        searchInput.addEventListener('input', function () {
            const query = searchInput.value.trim().toLowerCase();
            searchableItems.forEach((item) => {
                const hay = (item.getAttribute('data-searchable') || '') + ' ' + (item.textContent || '');
                const matches = !query || hay.toLowerCase().includes(query);
                item.classList.toggle('dash-search-dim', !matches);
            });
        });
    }
});
