document.addEventListener('DOMContentLoaded', () => {
    // Load User
    const user = JSON.parse(localStorage.getItem('user')) || { email: 'Conductor' };
    document.getElementById('conductorName').textContent = user.email.split('@')[0];

    // Mock Trips
    const trips = [
        { route: 'Nairobi - Mombasa', time: '08:00 AM', status: 'Active', passengers: 45 },
        { route: 'Mombasa - Nairobi', time: '02:00 PM', status: 'Pending', passengers: 0 }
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
            <div style="text-align: right;">
                <span class="trip-status status-${trip.status.toLowerCase()}">${trip.status}</span>
                <p class="mt-1" style="font-size: 0.8rem">${trip.passengers} Pax</p>
            </div>
        `;
        tripList.appendChild(card);
    });

    window.logout = () => {
        localStorage.removeItem('user');
        window.location.href = '../../index.html';
    };
});
