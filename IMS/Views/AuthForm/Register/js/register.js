document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('registerForm');
    const typeButtons = document.querySelectorAll('.reg-type-btn');
    const accountTypeInput = document.getElementById('accountTypeInput');
    const customerFields = document.getElementById('customerFields');
    const partnerFields = document.getElementById('partnerFields');
    const titleEl = document.getElementById('regHeadingTitle');
    const subtitleEl = document.getElementById('regHeadingSubtitle');
    const submitLabelEl = document.getElementById('regSubmitLabel');
    const submitIconCustomer = document.getElementById('regSubmitIconCustomer');
    const submitIconPartner = document.getElementById('regSubmitIconPartner');
    const clientErrorEl = document.getElementById('regClientError');

    const usernameInput = document.getElementById('regUsername');
    const usernameLabelText = document.getElementById('regUsernameLabelText');
    const usernameReq = document.getElementById('regUsernameReq');

    const emailInput = document.getElementById('regEmail');
    const emailLabelText = document.getElementById('regEmailLabelText');
    const emailReq = document.getElementById('regEmailReq');

    const passwordInput = document.getElementById('regPassword');
    const passwordReq = document.getElementById('regPasswordReq');
    const toggleBtn = document.getElementById('toggleRegPasswordBtn');
    const eyeOpen = document.getElementById('regEyeOpen');
    const eyeClosed = document.getElementById('regEyeClosed');
    const dobInput = document.getElementById('regDob');

    function setAccountType(type) {
        const isPartner = type === 'Partner';
        if (accountTypeInput) accountTypeInput.value = isPartner ? 'Partner' : 'Customer';

        typeButtons.forEach((btn) => {
            const active = btn.dataset.accountType === type;
            btn.classList.toggle('active', active);
            btn.setAttribute('aria-selected', String(active));
        });

        customerFields?.classList.toggle('is-hidden', isPartner);
        partnerFields?.classList.toggle('is-hidden', !isPartner);

        if (titleEl) {
            titleEl.textContent = isPartner ? 'Partner Agency Onboarding' : 'Create Customer Account';
        }
        if (subtitleEl) {
            subtitleEl.textContent = isPartner
                ? 'Register your insurance company or brokerage firm'
                : 'Sign up as personal policyholder to get started';
        }

        if (usernameLabelText) {
            usernameLabelText.textContent = isPartner ? 'Agency Username' : 'Username';
        }
        if (usernameInput) {
            usernameInput.placeholder = isPartner ? 'e.g apex_agency' : 'e.g john_doe';
        }
        usernameReq?.classList.toggle('is-hidden', !isPartner);

        if (emailLabelText) {
            emailLabelText.textContent = isPartner ? 'Lead Admin Email' : 'Email Address';
        }
        if (emailInput) {
            emailInput.placeholder = isPartner ? 'admin@agency.com' : 'name@example.com';
        }
        emailReq?.classList.toggle('is-hidden', !isPartner);
        passwordReq?.classList.toggle('is-hidden', !isPartner);

        if (submitLabelEl) {
            submitLabelEl.textContent = isPartner ? 'Submit Partner Application' : 'Create Customer Account';
        }
        submitIconCustomer?.classList.toggle('is-hidden', isPartner);
        submitIconPartner?.classList.toggle('is-hidden', !isPartner);

        if (clientErrorEl) clientErrorEl.textContent = '';
        form?.querySelectorAll('.is-invalid').forEach((el) => el.classList.remove('is-invalid'));
    }

    typeButtons.forEach((btn) => {
        btn.addEventListener('click', function () {
            setAccountType(btn.dataset.accountType || 'Customer');
        });
    });

    if (toggleBtn && passwordInput) {
        toggleBtn.addEventListener('click', function () {
            const isPassword = passwordInput.type === 'password';
            passwordInput.type = isPassword ? 'text' : 'password';
            toggleBtn.setAttribute('aria-pressed', String(isPassword));
            toggleBtn.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
            eyeOpen?.classList.toggle('is-hidden', isPassword);
            eyeClosed?.classList.toggle('is-hidden', !isPassword);
        });
    }

    if (dobInput) {
        dobInput.addEventListener('focus', function () {
            dobInput.type = 'date';
        });
        dobInput.addEventListener('blur', function () {
            if (!dobInput.value) {
                dobInput.type = 'text';
            }
        });
    }

    form?.querySelectorAll('.reg-input').forEach((input) => {
        input.addEventListener('input', function () {
            input.classList.remove('is-invalid');
            if (clientErrorEl) clientErrorEl.textContent = '';
        });
    });

    form?.addEventListener('submit', function (event) {
        const activeType = accountTypeInput?.value === 'Partner' ? 'Partner' : 'Customer';
        const requiredFields = [usernameInput, emailInput, passwordInput];

        form.querySelectorAll(`[data-required-group="${activeType}"]`).forEach((field) => {
            requiredFields.push(field);
        });

        let firstInvalid = null;
        let errorMessage = '';

        requiredFields.forEach((field) => {
            if (!field) return;
            const val = field.value.trim();
            if (!val) {
                field.classList.add('is-invalid');
                if (!firstInvalid) {
                    firstInvalid = field;
                    errorMessage = 'Please fill in all required registration fields.';
                }
            }
        });

        if (passwordInput && passwordInput.value && passwordInput.value.length < 6) {
            passwordInput.classList.add('is-invalid');
            if (!firstInvalid) {
                firstInvalid = passwordInput;
            }
            errorMessage = 'Password must be at least 6 characters.';
        }

        if (firstInvalid) {
            event.preventDefault();
            if (clientErrorEl) clientErrorEl.textContent = errorMessage;
            firstInvalid.focus();
        }
    });
});
