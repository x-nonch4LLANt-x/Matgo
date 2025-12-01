document.addEventListener('DOMContentLoaded', () => {
    let currentStep = 1;
    const totalSteps = 4;
    let bookingData = {};

    // Navigation Logic
    window.nextStep = (step) => {
        if (step === 1) {
            const from = document.getElementById('from').value;
            const to = document.getElementById('to').value;
            if (!from || !to) {
                Toast.show('Please select route', 'error');
                return;
            }
            if (from === to) {
                Toast.show('Origin and Destination cannot be the same', 'error');
                return;
            }
            bookingData.route = `${from} to ${to}`;
            generateSeats();
        } else if (step === 2) {
            const selected = document.querySelectorAll('.seat.selected');
            if (selected.length === 0) {
                Toast.show('Please select a seat', 'error');
                return;
            }
            bookingData.seats = Array.from(selected).map(s => s.dataset.seat);
            bookingData.amount = bookingData.seats.length * 1500; // Mock price
            document.getElementById('payAmount').textContent = `KES ${bookingData.amount}`;
        } else if (step === 3) {
            // Mock Payment
            Toast.show('Processing Payment...', 'info');
            setTimeout(() => {
                Toast.show('Payment Successful!', 'success');
                generateReceipt();
                showStep(4);
            }, 2000);
            return;
        }

        showStep(step + 1);
    };

    function showStep(step) {
        document.querySelectorAll('.booking-step').forEach(el => el.classList.remove('active'));
        document.getElementById(`step${step}`).classList.add('active');

        document.querySelectorAll('.step').forEach((el, idx) => {
            const stepNum = idx + 1;
            el.classList.remove('active', 'completed');

            // Clear content to restore number if needed (handled by CSS hiding span, but good to be safe)
            // Actually, CSS hides span when completed. We just toggle classes.

            if (stepNum === step) {
                el.classList.add('active');
            } else if (stepNum < step) {
                el.classList.add('completed');
            }
        });
        currentStep = step;
    }

    // Seat Generation
    function generateSeats() {
        const container = document.getElementById('seatGrid');
        container.innerHTML = '';

        for (let i = 1; i <= 65; i++) {
            const seat = document.createElement('div');
            seat.className = 'seat glass';
            seat.textContent = i;
            seat.dataset.seat = i;

            // Mock occupied seats
            if (Math.random() < 0.3) {
                seat.classList.add('occupied');
            } else {
                seat.addEventListener('click', () => {
                    seat.classList.toggle('selected');
                });
            }

            container.appendChild(seat);
        }
    }

    // Receipt Generation
    function generateReceipt() {
        const receipt = document.getElementById('receiptContent');
        const date = new Date().toLocaleString();
        receipt.innerHTML = `
            <div class="receipt-header">
                <h3>MATGO TRAVEL</h3>
                <p>Official Receipt</p>
            </div>
            <div class="receipt-details">
                <p><strong>Route:</strong> ${bookingData.route}</p>
                <p><strong>Seats:</strong> ${bookingData.seats.join(', ')}</p>
                <p><strong>Date:</strong> ${date}</p>
                <p><strong>Amount Paid:</strong> KES ${bookingData.amount}</p>
                <p><strong>Fleet:</strong> KCA 123W</p>
            </div>
            <div class="qr-code">
                [QR CODE]
            </div>
            <p class="mt-2" style="font-size: 0.8rem">Thank you for traveling with us!</p>
        `;
    }

    window.downloadReceipt = () => {
        Toast.show('Downloading Receipt...', 'success');
    };
});
