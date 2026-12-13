document.addEventListener('DOMContentLoaded', function () {
    const emailForm = document.querySelector('.reset-form[action*="ForgotPassword"]');
    const emailInput = document.getElementById('resetEmail');
    const emailError = document.getElementById('resetEmailError');

    emailForm?.addEventListener('submit', function (event) {
        const email = emailInput?.value.trim() || '';
        if (!email || !email.includes('@')) {
            event.preventDefault();
            emailInput?.classList.add('is-invalid');
            if (emailError) emailError.textContent = 'Please enter a valid registered email address.';
            emailInput?.focus();
        }
    });

    emailInput?.addEventListener('input', function () {
        emailInput.classList.remove('is-invalid');
        if (emailError) emailError.textContent = '';
    });

    const otpInputs = Array.from(document.querySelectorAll('.otp-input'));
    const otpValue = document.getElementById('verifyCodeValue');
    const otpForm = document.getElementById('verifyCodeForm');
    const otpError = document.getElementById('otpError');

    function updateOtpValue() {
        if (otpValue) otpValue.value = otpInputs.map(function (input) { return input.value; }).join('');
    }

    otpInputs.forEach(function (input, index) {
        input.addEventListener('input', function () {
            input.value = input.value.replace(/\D/g, '').slice(-1);
            if (input.value && otpInputs[index + 1]) otpInputs[index + 1].focus();
            updateOtpValue();
        });

        input.addEventListener('keydown', function (event) {
            if (event.key === 'Backspace' && !input.value && otpInputs[index - 1]) {
                otpInputs[index - 1].focus();
            }
        });

        input.addEventListener('paste', function (event) {
            const pasted = (event.clipboardData?.getData('text') || '').replace(/\D/g, '').slice(0, 6);
            if (!pasted) return;
            event.preventDefault();
            pasted.split('').forEach(function (digit, digitIndex) {
                if (otpInputs[digitIndex]) otpInputs[digitIndex].value = digit;
            });
            updateOtpValue();
            otpInputs[Math.min(pasted.length, 6) - 1]?.focus();
        });
    });

    otpForm?.addEventListener('submit', function (event) {
        updateOtpValue();
        if (!/^\d{6}$/.test(otpValue?.value || '')) {
            event.preventDefault();
            if (otpError) otpError.textContent = 'Please enter all 6 digits.';
            otpInputs[0]?.focus();
        }
    });

    document.getElementById('resendCodeBtn')?.addEventListener('click', function () {
        otpInputs.forEach(function (input) { input.value = ''; });
        updateOtpValue();
        if (otpError) otpError.textContent = 'A new 6-digit demo code is ready: 123456';
        otpInputs[0]?.focus();
    });

    document.querySelectorAll('[data-password-toggle]').forEach(function (button) {
        button.addEventListener('click', function () {
            const input = document.getElementById(button.dataset.passwordToggle);
            if (!input) return;
            const showPlain = input.type === 'password';
            input.type = showPlain ? 'text' : 'password';
            button.setAttribute('aria-pressed', String(showPlain));
            button.setAttribute('aria-label', showPlain ? 'Hide password' : 'Show password');
            button.querySelector('.eye-open')?.classList.toggle('is-hidden', showPlain);
            button.querySelector('.eye-closed')?.classList.toggle('is-hidden', !showPlain);
        });
    });

    const newPassword = document.getElementById('newPassword');
    const confirmPassword = document.getElementById('confirmPassword');
    const strengthBar = document.getElementById('strengthBar');
    const strengthLabel = document.getElementById('strengthLabel');
    const matchError = document.getElementById('passwordMatchError');
    const passwordForm = document.getElementById('newPasswordForm');

    newPassword?.addEventListener('input', function () {
        const value = newPassword.value;
        let strength = 0;
        if (value.length >= 6) strength++;
        if (/[A-Z]/.test(value) && /[a-z]/.test(value)) strength++;
        if (/\d/.test(value)) strength++;
        if (/[^A-Za-z0-9]/.test(value)) strength++;

        const labels = ['None', 'Weak', 'Fair', 'Good', 'Strong'];
        const fills = ['0%', '25%', '50%', '75%', '100%'];
        if (strengthLabel) strengthLabel.textContent = labels[strength];
        if (strengthBar) strengthBar.style.background = 'linear-gradient(90deg, #2563eb ' + fills[strength] + ', #eaf0f7 ' + fills[strength] + ')';
    });

    passwordForm?.addEventListener('submit', function (event) {
        const password = newPassword?.value || '';
        const confirmation = confirmPassword?.value || '';
        if (password.length < 6) {
            event.preventDefault();
            if (matchError) matchError.textContent = 'Your password must be at least 6 characters.';
            newPassword?.focus();
        } else if (password !== confirmation) {
            event.preventDefault();
            if (matchError) matchError.textContent = 'The passwords do not match.';
            confirmPassword?.focus();
        }
    });
});
