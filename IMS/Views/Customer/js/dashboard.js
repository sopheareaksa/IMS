document.addEventListener('DOMContentLoaded', function () {
    const heading = document.getElementById('customerGreeting');
    if (heading) {
        const userName = heading.getAttribute('data-user-name') || 'Customer';
        const hour = new Date().getHours();
        const period = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
        heading.textContent = `${period}, ${userName}`;
    }

    const searchInput = document.getElementById('imsGlobalSearch');
    if (!searchInput) return;

    const searchableItems = document.querySelectorAll('.customer-dashboard [data-searchable]');
    searchInput.addEventListener('input', function () {
        const query = searchInput.value.trim().toLowerCase();
        searchableItems.forEach(function (item) {
            const searchableText = `${item.getAttribute('data-searchable') || ''} ${item.textContent || ''}`;
            item.classList.toggle('customer-search-dim', Boolean(query) && !searchableText.toLowerCase().includes(query));
        });
    });
});
