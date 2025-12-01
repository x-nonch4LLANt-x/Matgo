/**
 * Custom Date Picker Logic
 * Replaces native <input type="date"> with styled custom calendar.
 * Features: Centered popup, Backdrop, Shred animation on close.
 */

class CustomDatePicker {
    constructor(inputElement) {
        this.inputElement = inputElement;
        this.currentDate = new Date();
        this.selectedDate = null;
        this.init();
    }

    init() {
        // Hide original input
        this.inputElement.style.display = 'none';

        // Create custom container
        this.container = document.createElement('div');
        this.container.className = 'custom-datepicker-container';

        // Create selected display
        this.selectedDisplay = document.createElement('div');
        this.selectedDisplay.className = 'custom-datepicker-selected glass';
        this.selectedDisplay.textContent = 'Select Date';

        // Add calendar icon
        const icon = document.createElement('span');
        icon.className = 'datepicker-icon';
        icon.textContent = '📅';
        this.selectedDisplay.appendChild(icon);

        // Create calendar container (Appended to body)
        this.calendarContainer = document.createElement('div');
        this.calendarContainer.className = 'custom-datepicker-calendar';
        document.body.appendChild(this.calendarContainer);

        // Create Backdrop (Appended to body)
        this.backdrop = document.createElement('div');
        this.backdrop.className = 'datepicker-backdrop';
        document.body.appendChild(this.backdrop);

        // Toggle calendar
        this.selectedDisplay.addEventListener('click', (e) => {
            e.stopPropagation();
            this.openCalendar();
        });

        // Close on backdrop click
        this.backdrop.addEventListener('click', () => {
            this.closeCalendar();
        });

        // Assemble container
        this.container.appendChild(this.selectedDisplay);
        this.inputElement.parentNode.insertBefore(this.container, this.inputElement.nextSibling);

        this.renderCalendar();
    }

    renderCalendar() {
        this.calendarContainer.innerHTML = '';

        // Header
        const header = document.createElement('div');
        header.className = 'calendar-header';

        const prevBtn = document.createElement('button');
        prevBtn.textContent = '<';
        prevBtn.onclick = () => {
            this.currentDate.setMonth(this.currentDate.getMonth() - 1);
            this.renderCalendar();
        };

        const title = document.createElement('span');
        title.textContent = this.currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });

        const nextBtn = document.createElement('button');
        nextBtn.textContent = '>';
        nextBtn.onclick = () => {
            this.currentDate.setMonth(this.currentDate.getMonth() + 1);
            this.renderCalendar();
        };

        header.appendChild(prevBtn);
        header.appendChild(title);
        header.appendChild(nextBtn);
        this.calendarContainer.appendChild(header);

        // Days Grid
        const grid = document.createElement('div');
        grid.className = 'calendar-grid';

        // Weekdays
        const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        weekdays.forEach(day => {
            const dayEl = document.createElement('div');
            dayEl.className = 'calendar-day-header';
            dayEl.textContent = day;
            grid.appendChild(dayEl);
        });

        // Days
        const firstDay = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth(), 1);
        const lastDay = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() + 1, 0);

        // Empty slots
        for (let i = 0; i < firstDay.getDay(); i++) {
            grid.appendChild(document.createElement('div'));
        }

        // Dates
        for (let i = 1; i <= lastDay.getDate(); i++) {
            const dateEl = document.createElement('div');
            dateEl.className = 'calendar-date';
            dateEl.textContent = i;

            // Check if selected
            if (this.selectedDate &&
                this.selectedDate.getDate() === i &&
                this.selectedDate.getMonth() === this.currentDate.getMonth() &&
                this.selectedDate.getFullYear() === this.currentDate.getFullYear()) {
                dateEl.classList.add('selected');
            }

            dateEl.onclick = () => {
                this.selectDate(i);
            };

            grid.appendChild(dateEl);
        }

        this.calendarContainer.appendChild(grid);
    }

    openCalendar() {
        // Close others
        document.querySelectorAll('.custom-datepicker-calendar.active').forEach(el => el.classList.remove('active'));
        document.querySelectorAll('.datepicker-backdrop.active').forEach(el => el.classList.remove('active'));

        this.calendarContainer.classList.add('active');
        this.calendarContainer.classList.remove('shredding');
        this.backdrop.classList.add('active');
        this.selectedDisplay.classList.add('active');
    }

    closeCalendar() {
        this.calendarContainer.classList.remove('active');
        this.backdrop.classList.remove('active');
        this.selectedDisplay.classList.remove('active');
    }

    selectDate(day) {
        this.selectedDate = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth(), day);

        // Update Input
        // Format YYYY-MM-DD
        const year = this.selectedDate.getFullYear();
        const month = String(this.selectedDate.getMonth() + 1).padStart(2, '0');
        const d = String(day).padStart(2, '0');
        this.inputElement.value = `${year}-${month}-${d}`;

        // Update Display
        this.selectedDisplay.textContent = this.selectedDate.toLocaleDateString();
        const icon = document.createElement('span');
        icon.className = 'datepicker-icon';
        icon.textContent = '📅';
        this.selectedDisplay.appendChild(icon);

        // Shred Animation
        this.calendarContainer.classList.add('shredding');
        setTimeout(() => {
            this.closeCalendar();
            this.calendarContainer.classList.remove('shredding');
        }, 400);
    }
}

// Initialize for date inputs
document.addEventListener('DOMContentLoaded', () => {
    const dateInputs = document.querySelectorAll('input[type="date"]');
    dateInputs.forEach(input => new CustomDatePicker(input));
});
