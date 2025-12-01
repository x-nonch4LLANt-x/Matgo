document.addEventListener('DOMContentLoaded', () => {
    // Load User Data
    const user = JSON.parse(localStorage.getItem('user')) || { email: 'guest@matgo.co.ke' };
    document.getElementById('profileEmail').textContent = user.email;
    document.getElementById('profileName').textContent = user.email.split('@')[0];

    window.logout = () => {
        localStorage.removeItem('user');
        window.location.href = '../../index.html';
    };
});
