document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('loginForm');
    const identifierInput = document.getElementById('loginIdentifier');
    const passwordInput = document.getElementById('loginPassword');
    const identifierError = document.getElementById('identifierError');
    const passwordError = document.getElementById('passwordError');

    window.IMSGlobal?.bindPasswordToggle({
        button: document.getElementById('togglePasswordBtn'),
        input: passwordInput,
        eyeOpen: document.getElementById('eyeIconOpen'),
        eyeClosed: document.getElementById('eyeIconClosed')
    });

    function clearError(input, errorEl) {
        input?.classList.remove('is-invalid');
        if (errorEl) errorEl.textContent = '';
    }

    identifierInput?.addEventListener('input', function () {
        clearError(identifierInput, identifierError);
    });

    passwordInput?.addEventListener('input', function () {
        clearError(passwordInput, passwordError);
    });

    form?.addEventListener('submit', function (event) {
        let hasError = false;

        if (!identifierInput || !identifierInput.value.trim()) {
            identifierInput?.classList.add('is-invalid');
            if (identifierError) identifierError.textContent = 'Please enter your email or username.';
            hasError = true;
        }

        if (!passwordInput || !passwordInput.value) {
            passwordInput?.classList.add('is-invalid');
            if (passwordError) passwordError.textContent = 'Please enter your password.';
            hasError = true;
        }

        if (hasError) {
            event.preventDefault();
            if (identifierInput && !identifierInput.value.trim()) {
                identifierInput.focus();
            } else {
                passwordInput?.focus();
            }
        }
    });
});
