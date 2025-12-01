// Dummy Notifications Data
const dummyNotifications = [
    {
        id: 1,
        title: "Trip Started",
        message: "Your trip to Nairobi CBD has successfully started.",
        time: "2 mins ago",
        type: "info",
        icon: "🚌",
        read: false
    },
    {
        id: 2,
        title: "Payment Received",
        message: "Received KES 150 from John Doe via M-Pesa.",
        time: "15 mins ago",
        type: "success",
        icon: "💰",
        read: false
    },
    {
        id: 3,
        title: "System Update",
        message: "Matgo system maintenance scheduled for tonight at 2 AM.",
        time: "2 hours ago",
        type: "warning",
        icon: "⚠️",
        read: true
    },
    {
        id: 4,
        title: "New Route Assigned",
        message: "You have been assigned to the Thika Road route for tomorrow.",
        time: "5 hours ago",
        type: "info",
        icon: "🗺️",
        read: true
    }
];

// Load notifications from local storage or use dummy data
let notifications = JSON.parse(localStorage.getItem('matgo_notifications')) || dummyNotifications;

const notificationList = document.getElementById('notificationList');

function renderNotifications() {
    notificationList.innerHTML = '';

    if (notifications.length === 0) {
        notificationList.innerHTML = `
            <div class="glass glass-card text-center" style="padding: 40px;">
                <div style="font-size: 3rem; margin-bottom: 10px;">📭</div>
                <p style="opacity: 0.7;">No notifications yet</p>
            </div>
        `;
        return;
    }

    notifications.forEach((notif, index) => {
        const card = document.createElement('div');
        card.className = `glass notification-card ${notif.read ? '' : 'unread'}`;
        card.style.animationDelay = `${index * 0.1}s`;
        card.classList.add('animate-slide-up'); // Add entry animation

        card.innerHTML = `
            <div class="notification-icon">
                ${notif.icon}
            </div>
            <div class="notification-content">
                <div class="notification-title">${notif.title}</div>
                <div class="notification-message">${notif.message}</div>
                <span class="notification-time">${notif.time}</span>
            </div>
            ${!notif.read ? '<div style="width: 8px; height: 8px; background: var(--primary-color); border-radius: 50%; margin-top: 6px;"></div>' : ''}
        `;

        // Click to mark as read
        card.addEventListener('click', () => {
            if (!notif.read) {
                notif.read = true;
                saveNotifications();
                renderNotifications();
            }
        });

        notificationList.appendChild(card);
    });
}

function markAllRead() {
    notifications.forEach(n => n.read = true);
    saveNotifications();
    renderNotifications();

    // Show toast
    showToast('All notifications marked as read', 'success');
}

function saveNotifications() {
    localStorage.setItem('matgo_notifications', JSON.stringify(notifications));
}

// Toast Helper (reused from main.js logic if available, or simple implementation)
function showToast(message, type = 'info') {
    // Check if toast container exists, if not create it
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease-in forwards';
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

// Initialize
document.addEventListener('DOMContentLoaded', renderNotifications);
