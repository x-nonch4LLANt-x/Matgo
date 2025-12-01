document.addEventListener('DOMContentLoaded', () => {
    window.sendDistressSignal = () => {
        // Mock Distress Signal
        const btn = document.querySelector('.sos-btn-large');
        btn.innerHTML = 'SENDING...';

        // Simulate geolocation
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(() => {
                // Success
            }, () => {
                // Error (ignore for mock)
            });
        }

        setTimeout(() => {
            btn.innerHTML = 'SENT!';
            btn.style.background = 'var(--success-color)';
            btn.style.boxShadow = '0 0 50px var(--success-color)';
            Toast.show('Distress Signal Sent to All Authorities!', 'success');

            setTimeout(() => {
                btn.innerHTML = 'SOS';
                btn.style.background = '';
                btn.style.boxShadow = '';
            }, 3000);
        }, 2000);
    };

    window.callContact = (name, number) => {
        Toast.show(`Calling ${name} (${number})...`, 'info');
        // window.location.href = `tel:${number}`; // Uncomment for real call
    };
});
