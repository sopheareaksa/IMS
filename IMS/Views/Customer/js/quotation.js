document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('customerQuotationForm');
    const modal = document.getElementById('quotationConfirmation');
    const dialog = modal?.querySelector('[role="dialog"]');
    const okButton = document.getElementById('quotationConfirmationOk');

    if (!form || !modal) return;

    function closeConfirmation() {
        modal.hidden = true;
        document.body.classList.remove('quotation-modal-open');
        form.querySelector('button[type="submit"]')?.focus();
    }

    form.addEventListener('submit', function (event) {
        event.preventDefault();
        if (!form.reportValidity()) return;

        modal.hidden = false;
        document.body.classList.add('quotation-modal-open');
        dialog?.focus();
    });

    okButton?.addEventListener('click', closeConfirmation);
    modal.addEventListener('click', function (event) {
        if (event.target === modal) closeConfirmation();
    });
    document.addEventListener('keydown', function (event) {
        if (modal.hidden) return;

        if (event.key === 'Escape') {
            closeConfirmation();
        } else if (event.key === 'Tab') {
            event.preventDefault();
            okButton?.focus();
        }
    });
});
