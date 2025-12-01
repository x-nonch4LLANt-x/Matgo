document.addEventListener('DOMContentLoaded', () => {
    // Load User
    const user = JSON.parse(localStorage.getItem('user')) || { email: 'System Admin' };
    document.getElementById('adminName').textContent = user.email.split('@')[0];

    // Mock Applications
    const applications = [
        { name: 'John Doe', sacco: 'Nairobi Sacco', date: '2023-10-25' },
        { name: 'Jane Smith', sacco: 'Mombasa Sacco', date: '2023-10-26' }
    ];

    const appList = document.getElementById('appList');
    applications.forEach(app => {
        const item = document.createElement('div');
        item.className = 'glass glass-card list-item';
        item.innerHTML = `
            <div>
                <h4>${app.name}</h4>
                <p>${app.sacco}</p>
            </div>
            <div>
                <button class="action-btn btn-approve" onclick="approveApp(this)">✓</button>
                <button class="action-btn btn-decline" onclick="declineApp(this)">✕</button>
            </div>
        `;
        appList.appendChild(item);
    });

    window.approveApp = (btn) => {
        Toast.show('Application Approved', 'success');
        btn.closest('.list-item').remove();
    };

    window.declineApp = (btn) => {
        Toast.show('Application Declined', 'info');
        btn.closest('.list-item').remove();
    };

    window.logout = () => {
        localStorage.removeItem('user');
        window.location.href = '../../index.html';
    };
});
