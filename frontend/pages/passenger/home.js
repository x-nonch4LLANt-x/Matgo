// Google Maps & Tracking Logic

let map;
let marker;
let currentRoute = window.ROUTE_DATA["111"].stops["Ngong_to_CBD_SuperMetro"]; // Default route for demo
let currentStopIndex = 0;

function initMap() {
    // Default to Nairobi
    const nairobi = { lat: -1.2921, lng: 36.8219 };

    // Check for dark mode to set map style
    const isDarkMode = document.documentElement.getAttribute('data-theme') === 'dark';
    const mapId = isDarkMode ? '249fbe78df4d2f2a' : '8e0a97af9386fef'; // Example Map IDs or use styles

    // Custom Map Styles for Black/White effect
    const mapStyles = isDarkMode ? [
        { elementType: "geometry", stylers: [{ color: "#212121" }] },
        { elementType: "labels.icon", stylers: [{ visibility: "off" }] },
        { elementType: "labels.text.fill", stylers: [{ color: "#757575" }] },
        { elementType: "labels.text.stroke", stylers: [{ color: "#212121" }] },
        { featureType: "administrative", elementType: "geometry", stylers: [{ color: "#757575" }] },
        { featureType: "road", elementType: "geometry.fill", stylers: [{ color: "#2c2c2c" }] },
        { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#3c3c3c" }] },
        { featureType: "water", elementType: "geometry", stylers: [{ color: "#000000" }] }
    ] : []; // Default light

    map = new google.maps.Map(document.getElementById("map"), {
        zoom: 14,
        center: nairobi,
        mapTypeId: 'terrain', // Requested Terrain
        styles: mapStyles,
        disableDefaultUI: true,
    });

    marker = new google.maps.Marker({
        position: nairobi,
        map: map,
        title: "Your Location",
        icon: {
            path: google.maps.SymbolPath.CIRCLE,
            scale: 10,
            fillColor: "#00d4ff",
            fillOpacity: 1,
            strokeWeight: 2,
            strokeColor: "#ffffff",
        },
    });

    // Simulate Movement
    simulateTracking();
}

function simulateTracking() {
    const nextStopCard = document.getElementById('nextStopCard');
    const nextStopName = document.getElementById('nextStopName');
    const nextStopDistance = document.getElementById('nextStopDistance');
    const stopActionText = document.getElementById('stopActionText');

    if (!nextStopCard) return;

    // Show card
    nextStopCard.classList.remove('hidden');

    // Simulate distance decreasing
    let distance = 2000; // meters

    setInterval(() => {
        distance -= 100;
        if (distance < 0) {
            distance = 2000;
            currentStopIndex = (currentStopIndex + 1) % currentRoute.length;
        }

        const stopName = currentRoute[currentStopIndex];
        nextStopName.textContent = stopName;
        nextStopDistance.textContent = `${distance}m away`;

        // Logic for "Start walking" (2 mins approx 200m walking or just time based)
        // Assuming 2 mins earlier is around 500m for a bus
        if (distance <= 500) {
            stopActionText.textContent = window.i18n.get('start_walking');
            stopActionText.style.color = 'var(--danger-color)';
            // In a real app, we would check if this is the USER'S stop
        } else {
            stopActionText.textContent = window.i18n.get('relax');
            stopActionText.style.color = 'var(--success-color)';
        }

    }, 1000);
}

// Handle Theme Change for Map
window.addEventListener('themeChanged', (e) => {
    if (map) {
        // Re-init map or set options to change style
        initMap();
    }
});

document.addEventListener('DOMContentLoaded', () => {
    // User Greeting
    const user = JSON.parse(localStorage.getItem('user'));
    if (user) {
        document.getElementById('username').textContent = user.name || 'Passenger';
    }
});
