// Profile Sub-pages Logic

document.addEventListener('DOMContentLoaded', () => {
    // Edit Profile Logic
    const editForm = document.getElementById('editProfileForm');
    if (editForm) {
        // Load current user data
        const user = JSON.parse(localStorage.getItem('user')) || {};
        document.getElementById('fullName').value = user.name || '';
        document.getElementById('email').value = user.email || '';
        document.getElementById('phone').value = user.phone || '';
        document.getElementById('address').value = user.address || '';

        editForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Save updates
            const updatedUser = {
                ...user,
                name: document.getElementById('fullName').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                address: document.getElementById('address').value
            };
            localStorage.setItem('user', JSON.stringify(updatedUser));

            // Show success toast
            showToast('Profile updated successfully!', 'success');

            // Redirect back after delay
            setTimeout(() => {
                window.location.href = 'profile.html';
            }, 1500);
        });
    }

    // Payment Methods Logic
    const paymentCards = document.querySelectorAll('.payment-method-card');
    if (paymentCards.length > 0) {
        const savedMethod = localStorage.getItem('paymentMethod') || 'mpesa';

        // Set initial selection
        paymentCards.forEach(card => {
            if (card.dataset.method === savedMethod) {
                card.classList.add('selected');
            }

            card.addEventListener('click', () => {
                // Remove selected from all
                paymentCards.forEach(c => c.classList.remove('selected'));
                // Add to clicked
                card.classList.add('selected');
                // Save
                localStorage.setItem('paymentMethod', card.dataset.method);
                showToast(`Payment method set to ${card.querySelector('h3').textContent}`, 'success');
            });
        });
    }

    // Trip History Logic
    const tripList = document.getElementById('tripList');
    if (tripList) {
        // Mock Data
        const trips = [
            { id: 'TRIP-001', date: '27 Nov, 10:30 AM', route: 'Ngong - CBD', from: 'Ngong Stage', to: 'Kenya Archives', cost: '100 KES', fleet: 'KCD 123A', driver: 'John Doe', conductor: 'Jane Smith', method: 'M-Pesa' },
            { id: 'TRIP-002', date: '26 Nov, 05:15 PM', route: 'CBD - Ngong', from: 'Agro House', to: 'Milele Mall', cost: '120 KES', fleet: 'KBA 456B', driver: 'Mike Ross', conductor: 'Rachel Zane', method: 'Cash' },
            { id: 'TRIP-003', date: '25 Nov, 08:00 AM', route: 'Ngong - CBD', from: 'Karen', to: 'Uchumi', cost: '80 KES', fleet: 'KCD 789C', driver: 'Harvey Specter', conductor: 'Louis Litt', method: 'Airtel Money' },
        ];

        // Render List
        trips.forEach(trip => {
            const card = document.createElement('div');
            card.className = 'glass glass-card trip-card animate-slide-up';
            card.innerHTML = `
                <div class="trip-summary">
                    <div class="trip-route">${trip.route}</div>
                    <div class="trip-date">${trip.date}</div>
                </div>
                <div class="trip-cost" style="font-weight: bold; color: var(--success-color);">${trip.cost}</div>
            `;
            card.addEventListener('click', () => openTripModal(trip));
            tripList.appendChild(card);
        });
    }
});

// Modal Logic
function openTripModal(trip) {
    const modal = document.getElementById('tripModal');
    const content = document.getElementById('modalContent');

    // Populate Data
    document.getElementById('receiptId').textContent = trip.id;
    document.getElementById('receiptDate').textContent = trip.date;
    document.getElementById('receiptRoute').textContent = trip.route;
    document.getElementById('receiptFrom').textContent = trip.from;
    document.getElementById('receiptTo').textContent = trip.to;
    document.getElementById('receiptFleet').textContent = trip.fleet;
    document.getElementById('receiptDriver').textContent = trip.driver;
    document.getElementById('receiptConductor').textContent = trip.conductor;
    document.getElementById('receiptMethod').textContent = trip.method;
    document.getElementById('receiptCost').textContent = trip.cost;

    modal.classList.add('active');
}

function closeTripModal() {
    document.getElementById('tripModal').classList.remove('active');
}

// Close on outside click
window.onclick = function (event) {
    const modal = document.getElementById('tripModal');
    if (event.target === modal) {
        closeTripModal();
    }
}

// Toast Helper (if not already in main.js or needs specific implementation)
function showToast(message, type = 'info') {
    if (window.showToast) {
        window.showToast(message, type);
    } else {
        alert(message);
    }
}
