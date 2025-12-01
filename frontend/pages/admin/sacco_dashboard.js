document.addEventListener('DOMContentLoaded', () => {
    // Load User
    const user = JSON.parse(localStorage.getItem('user')) || { email: 'Sacco Admin' };
    document.getElementById('adminName').textContent = user.email.split('@')[0];

    // Mock Fleets
    const fleets = [
        { plate: 'KCA 123W', route: 'Nairobi - Mombasa', status: 'Active' },
        { plate: 'KCB 456X', route: 'Nairobi - Kisumu', status: 'Maintenance' },
        { plate: 'KCC 789Y', route: 'Nakuru - Nairobi', status: 'Active' }
    ];

    const fleetList = document.getElementById('fleetList');
    fleets.forEach(fleet => {
        const item = document.createElement('div');
        item.className = 'glass glass-card list-item';
        item.innerHTML = `
            <div>
                <h4>${fleet.plate}</h4>
                <p>${fleet.route}</p>
            </div>
            <span style="color: ${fleet.status === 'Active' ? 'var(--success-color)' : 'var(--warning-color)'}">${fleet.status}</span>
        `;
        fleetList.appendChild(item);
    });

    // Apply for System Admin
    window.applySystemAdmin = () => {
        Toast.show('Application submitted to System Admin', 'success');
    };

    window.logout = () => {
        localStorage.removeItem('user');
        window.location.href = '../../index.html';
    };
});
