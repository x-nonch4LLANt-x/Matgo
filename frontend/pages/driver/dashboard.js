document.addEventListener('DOMContentLoaded', () => {
    // Load User
    const user = JSON.parse(localStorage.getItem('user')) || { email: 'Driver' };
    document.getElementById('driverName').textContent = user.email.split('@')[0];

    // Mock Trips
    const trips = [
        { route: 'Nairobi - Mombasa', time: '08:00 AM', status: 'Active' },
        { route: 'Mombasa - Nairobi', time: '02:00 PM', status: 'Pending' }
    ];

    const tripList = document.getElementById('tripList');
    trips.forEach(trip => {
        const card = document.createElement('div');
        card.className = 'glass glass-card trip-card';
        card.innerHTML = `
            <div>
                <h4>${trip.route}</h4>
                <p>${trip.time}</p>
            </div>
            <span class="trip-status status-${trip.status.toLowerCase()}">${trip.status}</span>
        `;
        tripList.appendChild(card);
    });

    window.logout = () => {
        localStorage.removeItem('user');
        window.location.href = '../../index.html';
    };
});
