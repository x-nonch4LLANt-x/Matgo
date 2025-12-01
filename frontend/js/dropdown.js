/**
 * Custom Dropdown Logic
 * Replaces native <select> elements with styled custom dropdowns.
 * Features: Centered popup, Backdrop, Shred animation on close.
 */

class CustomDropdown {
    constructor(selectElement) {
        this.selectElement = selectElement;
        this.init();
    }

    init() {
        // Hide original select
        this.selectElement.style.display = 'none';

        // Create custom container
        this.container = document.createElement('div');
        this.container.className = 'custom-dropdown-container';

        // Create selected display
        this.selectedDisplay = document.createElement('div');
        this.selectedDisplay.className = 'custom-dropdown-selected glass';
        this.updateSelectedText();

        // Add arrow icon
        const arrow = document.createElement('span');
        arrow.className = 'dropdown-arrow';
        arrow.textContent = '▼';
        this.selectedDisplay.appendChild(arrow);

        // Create options container (Appended to body for fixed positioning)
        this.optionsContainer = document.createElement('div');
        this.optionsContainer.className = 'custom-dropdown-options';
        document.body.appendChild(this.optionsContainer);

        // Create Backdrop (Appended to body)
        this.backdrop = document.createElement('div');
        this.backdrop.className = 'dropdown-backdrop';
        document.body.appendChild(this.backdrop);

        // Populate options
        Array.from(this.selectElement.options).forEach(option => {
            const optionDiv = document.createElement('div');
            optionDiv.className = 'custom-option';
            optionDiv.textContent = option.text;
            optionDiv.dataset.value = option.value;

            if (option.selected) {
                optionDiv.classList.add('selected');
            }

            optionDiv.addEventListener('click', () => {
                this.selectOption(option.value);
            });

            this.optionsContainer.appendChild(optionDiv);
        });

        // Toggle dropdown
        this.selectedDisplay.addEventListener('click', (e) => {
            e.stopPropagation();
            this.openDropdown();
        });

        // Close on backdrop click
        this.backdrop.addEventListener('click', () => {
            this.closeDropdown();
        });

        // Assemble container
        this.container.appendChild(this.selectedDisplay);
        this.selectElement.parentNode.insertBefore(this.container, this.selectElement.nextSibling);
    }

    updateSelectedText() {
        const selectedOption = this.selectElement.options[this.selectElement.selectedIndex];
        this.selectedDisplay.textContent = selectedOption.text;
    }

    openDropdown() {
        // Close others first
        document.querySelectorAll('.custom-dropdown-options.active').forEach(el => el.classList.remove('active'));
        document.querySelectorAll('.dropdown-backdrop.active').forEach(el => el.classList.remove('active'));

        this.optionsContainer.classList.add('active');
        this.optionsContainer.classList.remove('shredding'); // Reset animation
        this.backdrop.classList.add('active');
        this.selectedDisplay.classList.add('active');
    }

    closeDropdown() {
        this.optionsContainer.classList.remove('active');
        this.backdrop.classList.remove('active');
        this.selectedDisplay.classList.remove('active');
    }

    selectOption(value) {
        // 1. Update Select
        this.selectElement.value = value;
        this.selectElement.dispatchEvent(new Event('change'));
        this.updateSelectedText();

        // Re-add arrow
        const arrow = document.createElement('span');
        arrow.className = 'dropdown-arrow';
        arrow.textContent = '▼';
        this.selectedDisplay.appendChild(arrow);

        // 2. Update Visual Selection
        Array.from(this.optionsContainer.children).forEach(child => {
            if (child.dataset.value === value) {
                child.classList.add('selected');
            } else {
                child.classList.remove('selected');
            }
        });

        // 3. Trigger Shred Animation
        this.optionsContainer.classList.add('shredding');

        // 4. Wait for animation to finish before hiding
        setTimeout(() => {
            this.closeDropdown();
            this.optionsContainer.classList.remove('shredding');
        }, 400); // Match animation duration
    }
}

// Initialize for all selects
document.addEventListener('DOMContentLoaded', () => {
    const selects = document.querySelectorAll('select');
    selects.forEach(select => new CustomDropdown(select));
});
