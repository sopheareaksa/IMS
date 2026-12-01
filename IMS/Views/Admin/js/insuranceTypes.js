document.addEventListener('DOMContentLoaded', function () {
    const grid = document.getElementById('insuranceCategoriesGrid');
    const form = document.getElementById('categoryForm');
    const modalEl = document.getElementById('categoryModal');
    const nameInput = document.getElementById('categoryNameInput');
    const descInput = document.getElementById('categoryDescInput');
    const plansInput = document.getElementById('categoryPlansInput');

    form?.addEventListener('submit', function (event) {
        event.preventDefault();
        if (!grid) return;

        const name = (nameInput?.value || '').trim();
        const desc = (descInput?.value || '').trim();
        const plans = Math.max(0, Number(plansInput?.value || 0));

        if (!name || !desc) return;

        const esc = window.IMSGlobal.escapeHtml;
        const article = document.createElement('article');
        article.className = 'types-card';
        article.setAttribute('data-category-card', '');
        article.innerHTML = `
            <div class="types-card-top">
                <span class="types-card-icon" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z" />
                        <path d="M7 7h.01" />
                    </svg>
                </span>
                <span class="types-plan-badge">${plans} Plans</span>
            </div>
            <h3 class="types-card-title">${esc(name)}</h3>
            <p class="types-card-desc">${esc(desc)}</p>
        `;
        grid.appendChild(article);

        form.reset();
        if (plansInput) plansInput.value = '0';
        if (modalEl && typeof bootstrap !== 'undefined') {
            bootstrap.Modal.getInstance(modalEl)?.hide();
        }
    });

    window.IMSGlobal?.onGlobalSearch(function (query) {
        window.IMSGlobal.filterCollection({
            items: grid?.querySelectorAll('[data-category-card]'),
            query: query
        });
    });
});
