document.addEventListener('DOMContentLoaded', function () {
    const heading = document.getElementById('customerGreeting');
    if (heading) {
        const userName = heading.getAttribute('data-user-name') || 'Customer';
        const period = window.IMSGlobal ? window.IMSGlobal.getGreetingPrefix() : 'Good evening';
        heading.textContent = `${period}, ${userName}`;
    }

    const searchableItems = document.querySelectorAll('.customer-dashboard [data-searchable]');
    window.IMSGlobal?.onGlobalSearch(function (query) {
        searchableItems.forEach(function (item) {
            const searchableText = `${item.getAttribute('data-searchable') || ''} ${item.textContent || ''}`;
            item.classList.toggle('customer-search-dim', Boolean(query) && !searchableText.toLowerCase().includes(query));
        });
    });
});
