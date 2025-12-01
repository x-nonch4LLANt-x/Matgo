/**
 * Internationalization (i18n) for Matgo
 * Supports English (en) and Swahili (sw).
 */

const TRANSLATIONS = {
    "en": {
        "app_name": "Matgo",
        "greeting": "Hello 👋",
        "home": "Home",
        "book_trip": "Book Trip",
        "scan_pay": "Scan & Pay",
        "profile": "Profile",
        "logout": "Logout",
        "settings": "Settings",
        "dashboard": "Dashboard",
        "fleets": "Fleets",
        "routes": "Routes",
        "users": "Users",
        "health": "Health",
        "schedule": "Schedule",
        "trip_to": "Trip to",
        "current_location": "Current Location",
        "live_tracking": "Live Tracking Active",
        "next_stop": "Next Stop",
        "start_walking": "Start walking to the conductor!",
        "relax": "Sit and relax.",
        "language": "Language",
        "theme": "Theme",
        "dark_mode": "Dark Mode",
        "light_mode": "Light Mode",
        "select_language": "Select Language",
        "back": "Back"
    },
    "sw": {
        "app_name": "Matgo",
        "greeting": "Habari 👋",
        "home": "Nyumbani",
        "book_trip": "Weka Tiketi",
        "scan_pay": "Lipia",
        "profile": "Wasifu",
        "logout": "Ondoka",
        "settings": "Mipangilio",
        "dashboard": "Dashibodi",
        "fleets": "Magari",
        "routes": "Njia",
        "users": "Watumiaji",
        "health": "Afya ya Mfumo",
        "schedule": "Ratiba",
        "trip_to": "Safari ya",
        "current_location": "Mahali Ulipo",
        "live_tracking": "Ufuatiliaji Unaendelea",
        "next_stop": "Kituo Kinachofuata",
        "start_walking": "Anza kuelekea kwa kondakta!",
        "relax": "Keti na utulie.",
        "language": "Lugha",
        "theme": "Mandhari",
        "dark_mode": "Giza",
        "light_mode": "Mwangaza",
        "select_language": "Chagua Lugha",
        "back": "Nyuma"
    }
};

class I18nManager {
    constructor() {
        this.currentLang = localStorage.getItem('language') || 'en';
    }

    setLanguage(lang) {
        if (TRANSLATIONS[lang]) {
            this.currentLang = lang;
            localStorage.setItem('language', lang);
            this.applyTranslations();
        }
    }

    get(key) {
        return TRANSLATIONS[this.currentLang][key] || key;
    }

    applyTranslations() {
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (TRANSLATIONS[this.currentLang][key]) {
                if (element.tagName === 'INPUT' && element.getAttribute('placeholder')) {
                    element.setAttribute('placeholder', TRANSLATIONS[this.currentLang][key]);
                } else {
                    element.textContent = TRANSLATIONS[this.currentLang][key];
                }
            }
        });

        // Dispatch event for other components to react
        window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang: this.currentLang } }));
    }

    init() {
        this.applyTranslations();
    }
}

window.i18n = new I18nManager();

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    window.i18n.init();
});
