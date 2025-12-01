document.addEventListener('DOMContentLoaded', () => {
    // Mock QR Scan
    const cameraView = document.getElementById('cameraView');
    setTimeout(() => {
        cameraView.innerHTML = '<p style="color: white;">QR Code Detected!</p>';
        document.getElementById('fleetNumber').value = 'KCA 123W';
        Toast.show('Fleet Detected: KCA 123W', 'success');
    }, 3000);

    // Payment Method Selection
    const methods = document.querySelectorAll('.payment-method');
    let selectedMethod = '';

    methods.forEach(m => {
        m.addEventListener('click', () => {
            methods.forEach(x => x.classList.remove('selected'));
            m.classList.add('selected');
            selectedMethod = m.dataset.method;
        });
    });

    // Pay Action
    window.processPayment = () => {
        const fleet = document.getElementById('fleetNumber').value;
        const amount = document.getElementById('amount').value;

        if (!fleet || !amount || !selectedMethod) {
            Toast.show('Please fill all details', 'error');
            return;
        }

        Toast.show('Processing Payment...', 'info');
        setTimeout(() => {
            Toast.show('Payment Successful!', 'success');
            showReceipt(fleet, amount, selectedMethod);
        }, 2000);
    };

    function showReceipt(fleet, amount, method) {
        const container = document.querySelector('.passenger-container');
        container.innerHTML = `
            <div class="glass glass-card receipt-card animate-slide-up">
                <div class="receipt-header">
                    <h3>MATGO PAY</h3>
                    <p>Payment Receipt</p>
                </div>
                <div class="receipt-details">
                    <p><strong>Fleet:</strong> ${fleet}</p>
                    <p><strong>Amount:</strong> KES ${amount}</p>
                    <p><strong>Method:</strong> ${method}</p>
                    <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
                    <p><strong>Route:</strong> CBD - Westlands</p>
                </div>
                <div class="qr-code">[QR]</div>
                <button class="btn btn-primary w-full mt-4" onclick="window.location.reload()">New Payment</button>
                <a href="home.html" class="btn btn-secondary w-full mt-2">Home</a>
            </div>
        `;
    }
});
