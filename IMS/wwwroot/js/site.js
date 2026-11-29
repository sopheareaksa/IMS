document.addEventListener('DOMContentLoaded', function () {
    const sidebar = document.getElementById('imsSidebar');
    const backdrop = document.getElementById('imsSidebarBackdrop');
    const toggleBtn = document.getElementById('imsSidebarToggle');
    const closeBtn = document.getElementById('imsSidebarClose');

    function openSidebar() {
        if (!sidebar) return;
        sidebar.classList.add('is-open');
        backdrop?.classList.add('is-visible');
        toggleBtn?.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    }

    function closeSidebar() {
        if (!sidebar) return;
        sidebar.classList.remove('is-open');
        backdrop?.classList.remove('is-visible');
        toggleBtn?.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }

    toggleBtn?.addEventListener('click', function () {
        if (sidebar?.classList.contains('is-open')) {
            closeSidebar();
        } else {
            openSidebar();
        }
    });

    closeBtn?.addEventListener('click', closeSidebar);
    backdrop?.addEventListener('click', closeSidebar);

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closeSidebar();
        }
    });

    window.addEventListener('resize', function () {
        if (window.innerWidth >= 992) {
            closeSidebar();
        }
    });
});
