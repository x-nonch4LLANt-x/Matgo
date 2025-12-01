document.addEventListener('DOMContentLoaded', () => {
    const languageSelect = document.getElementById('languageSelect');
    const themeToggle = document.getElementById('themeToggle');

    // Initialize Language
    const currentLang = localStorage.getItem('language') || 'en';
    languageSelect.value = currentLang;

    languageSelect.addEventListener('change', (e) => {
        window.i18n.setLanguage(e.target.value);
    });

    // Initialize Theme
    const currentTheme = localStorage.getItem('theme') || 'dark';
    themeToggle.checked = currentTheme === 'light';

    themeToggle.addEventListener('change', (e) => {
        const newTheme = e.target.checked ? 'light' : 'dark';
        window.ThemeManager.setTheme(newTheme);
    });
});
