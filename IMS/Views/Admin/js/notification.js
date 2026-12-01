document.addEventListener('DOMContentLoaded', function () {
    const items = Array.from(document.querySelectorAll('[data-notif-item]'));
    const emptyState = document.getElementById('notifEmptyState');

    const modalEl = document.getElementById('notifDetailModal');
    const modalTitle = document.getElementById('notifModalTitle');
    const modalMessage = document.getElementById('notifModalMessage');
    const modalTime = document.getElementById('notifModalTime');
    const modalLink = document.getElementById('notifModalActionLink');

    window.IMSGlobal?.onGlobalSearch(function (query) {
        window.IMSGlobal.filterCollection({
            items: items,
            query: query,
            emptyEl: emptyState,
            emptyClass: 'is-hidden'
        });
    });

    items.forEach((item) => {
        item.querySelector('.js-notif-detail')?.addEventListener('click', function () {
            if (!modalEl || typeof bootstrap === 'undefined') return;
            if (modalTitle) modalTitle.textContent = item.dataset.notifTitle || '';
            if (modalMessage) modalMessage.textContent = item.dataset.notifMessage || '';
            if (modalTime) modalTime.textContent = item.dataset.notifTime || '';
            if (modalLink && item.dataset.notifUrl) {
                modalLink.setAttribute('href', item.dataset.notifUrl);
            }
            bootstrap.Modal.getOrCreateInstance(modalEl).show();
        });
    });
});
