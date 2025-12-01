document.addEventListener('DOMContentLoaded', () => {
    const signupForm = document.getElementById('signupForm');

    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const role = document.getElementById('role').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        if (password !== confirmPassword) {
            Toast.show('Passwords do not match', 'error');
            return;
        }

        // Mock Registration Logic
        Toast.show('Account created successfully! Redirecting to login...', 'success');

        setTimeout(() => {
            window.location.href = '../login/login.html';
        }, 2000);
    });
});
