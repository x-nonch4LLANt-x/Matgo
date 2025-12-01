document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        // Mock Authentication Logic
        const credentials = {
            'passenger@gmail.com': { pass: 'Passenger@12345', role: 'passenger', redirect: '../passenger/home.html' },
            'driver@matgo.co.ke': { pass: 'Driver@12345', role: 'driver', redirect: '../driver/dashboard.html' },
            'conductor@matgo.co.ke': { pass: 'Conductor@12345', role: 'conductor', redirect: '../conductor/dashboard.html' },
            'sacco@matgo.co.ke': { pass: 'Sacco@12345', role: 'sacco_admin', redirect: '../admin/sacco_dashboard.html' },
            'admin@matgo.co.ke': { pass: 'Admin@12345', role: 'system_admin', redirect: '../admin/system_dashboard.html' }
        };

        if (credentials[email] && credentials[email].pass === password) {
            Toast.show('Login Successful!', 'success');

            // Store user session
            localStorage.setItem('user', JSON.stringify({
                email: email,
                role: credentials[email].role
            }));

            setTimeout(() => {
                window.location.href = credentials[email].redirect;
            }, 1000);
        } else {
            Toast.show('Invalid credentials', 'error');
        }
    });
});
