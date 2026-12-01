(function (window, document) {
    'use strict';

    /**
     * Initializes the responsive sidebar drawer toggle, backdrop, Escape key, and resize reset.
     */
    function initSidebar() {
        const sidebar = document.getElementById('imsSidebar');
        const backdrop = document.getElementById('imsSidebarBackdrop');
        const toggleBtn = document.getElementById('imsSidebarToggle');
        const closeBtn = document.getElementById('imsSidebarClose');

        if (!sidebar) return;

        function openSidebar() {
            sidebar.classList.add('is-open');
            backdrop?.classList.add('is-visible');
            toggleBtn?.setAttribute('aria-expanded', 'true');
            document.body.style.overflow = 'hidden';
        }

        function closeSidebar() {
            sidebar.classList.remove('is-open');
            backdrop?.classList.remove('is-visible');
            toggleBtn?.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }

        toggleBtn?.addEventListener('click', function () {
            if (sidebar.classList.contains('is-open')) {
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
    }

    /**
     * Escapes text safely for DOM insertion.
     */
    function escapeHtml(value) {
        const div = document.createElement('div');
        div.textContent = value == null ? '' : String(value);
        return div.innerHTML;
    }

    /**
     * Returns time-of-day greeting prefix.
     */
    function getGreetingPrefix() {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good morning';
        if (hour < 17) return 'Good afternoon';
        return 'Good evening';
    }

    /**
     * Subscribes a handler to the TopBar global search input (#imsGlobalSearch).
     */
    function onGlobalSearch(handler) {
        const searchInput = document.getElementById('imsGlobalSearch');
        if (!searchInput || typeof handler !== 'function') return null;

        const listener = function () {
            handler((searchInput.value || '').trim().toLowerCase(), searchInput.value || '');
        };

        searchInput.addEventListener('input', listener);
        return searchInput;
    }

    /**
     * Filters a collection of DOM items and optionally updates empty-state and count badge elements.
     */
    function filterCollection(options) {
        const items = Array.from(options.items || []);
        const predicate = options.predicate || function (el, q) {
            return !q || (el.textContent || '').toLowerCase().includes(q);
        };
        const query = (options.query || '').trim().toLowerCase();

        let visibleCount = 0;
        items.forEach(function (item) {
            const matches = predicate(item, query);
            item.style.display = matches ? '' : 'none';
            if (matches) visibleCount++;
        });

        if (options.emptyEl) {
            if (options.emptyClass) {
                options.emptyEl.classList.toggle(options.emptyClass, visibleCount > 0);
            } else {
                options.emptyEl.style.display = visibleCount === 0 ? '' : 'none';
            }
        }

        if (options.countBadgeEl) {
            const singular = options.countLabelSingular || 'record';
            const plural = options.countLabelPlural || 'records';
            if (options.countFormat === 'totals') {
                options.countBadgeEl.textContent = visibleCount + ' Totals';
            } else {
                options.countBadgeEl.textContent = visibleCount + ' ' + (visibleCount === 1 ? singular : plural);
            }
        }

        return visibleCount;
    }

    /**
     * Manages single-row table selection, selection pill/hint text, and action button enabled state.
     */
    function createTableSelector(options) {
        const tbody = options.tbody;
        const rowSelector = options.rowSelector;
        const selectionPill = options.selectionPill;
        const selectionHint = options.selectionHint;
        const defaultPillText = options.defaultPillText || 'No item selected';
        const defaultHintText = options.defaultHintText || 'Select a row to execute actions';
        const selectedHintText = options.selectedHintText || 'Ready to execute actions';
        const actionButtons = (options.actionButtons || []).filter(Boolean);
        const getLabel = options.getSelectionLabel || function (row) {
            return row.textContent?.trim() || 'Selected';
        };

        let selectedRow = null;

        function setSelected(row) {
            if (selectedRow) {
                selectedRow.classList.remove('is-selected');
            }

            if (!row || selectedRow === row) {
                selectedRow = null;
                if (selectionPill) {
                    selectionPill.textContent = defaultPillText;
                    selectionPill.classList.remove('has-selection');
                }
                if (selectionHint) {
                    selectionHint.textContent = defaultHintText;
                }
                actionButtons.forEach(function (btn) { btn.disabled = true; });
                if (typeof options.onSelect === 'function') options.onSelect(null);
                return;
            }

            selectedRow = row;
            selectedRow.classList.add('is-selected');
            if (selectionPill) {
                selectionPill.textContent = getLabel(selectedRow);
                selectionPill.classList.add('has-selection');
            }
            if (selectionHint) {
                selectionHint.textContent = selectedHintText;
            }
            actionButtons.forEach(function (btn) { btn.disabled = false; });
            if (typeof options.onSelect === 'function') options.onSelect(selectedRow);
        }

        tbody?.addEventListener('click', function (event) {
            const row = event.target.closest(rowSelector);
            if (!row) return;
            setSelected(row);
        });

        return {
            getSelected: function () { return selectedRow; },
            clear: function () { setSelected(null); },
            select: setSelected
        };
    }

    /**
     * Updates a table row's [data-col="status"] badge cell and data-status attribute.
     */
    function setRowStatusBadge(row, statusLabel, badgeClass) {
        if (!row) return;
        const statusCell = row.querySelector('[data-col="status"]');
        if (statusCell) {
            statusCell.innerHTML = '<span class="badge ' + escapeHtml(badgeClass) + '">' + escapeHtml(statusLabel) + '</span>';
        }
        row.dataset.status = statusLabel;
    }

    /**
     * Binds show/hide password toggle behavior for auth inputs.
     */
    function bindPasswordToggle(options) {
        const buttonEl = options.button;
        const inputEl = options.input;
        const eyeOpenEl = options.eyeOpen;
        const eyeClosedEl = options.eyeClosed;

        if (!buttonEl || !inputEl) return;

        buttonEl.addEventListener('click', function () {
            const showPlain = inputEl.type === 'password';
            inputEl.type = showPlain ? 'text' : 'password';
            buttonEl.setAttribute('aria-pressed', String(showPlain));
            buttonEl.setAttribute('aria-label', showPlain ? 'Hide password' : 'Show password');
            eyeOpenEl?.classList.toggle('is-hidden', showPlain);
            eyeClosedEl?.classList.toggle('is-hidden', !showPlain);
        });
    }

    window.IMSGlobal = {
        initSidebar: initSidebar,
        escapeHtml: escapeHtml,
        getGreetingPrefix: getGreetingPrefix,
        onGlobalSearch: onGlobalSearch,
        filterCollection: filterCollection,
        createTableSelector: createTableSelector,
        setRowStatusBadge: setRowStatusBadge,
        bindPasswordToggle: bindPasswordToggle
    };

    document.addEventListener('DOMContentLoaded', function () {
        initSidebar();
    });
})(window, document);
