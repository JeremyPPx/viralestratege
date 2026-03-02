// i18n.js - Simple Client-Side Internationalization

let currentLang = 'en'; // Default
let currentTranslations = translations['en'];

document.addEventListener('DOMContentLoaded', () => {
    detectLanguage();
    applyTranslations();
});

function detectLanguage() {
    const userLang = navigator.language || navigator.userLanguage;
    // Check if starts with 'de' (e.g. de-DE, de-AT)
    if (userLang.startsWith('de')) {
        currentLang = 'de';
    } else {
        currentLang = 'en'; // Fallback to English
    }

    currentTranslations = translations[currentLang];
    console.log(`Language detected: ${userLang} -> Setting to: ${currentLang}`);
    document.documentElement.lang = currentLang;
}

function applyTranslations() {
    // 1. Text Content ([data-i18n])
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        // Handle HTML inside translations (e.g. for spans) if needed, using innerHTML
        // Otherwise use innerText for safety. 
        // For this app, we have spans in titles, so we use innerHTML for specific keys or generally if trusted.
        // Let's use innerHTML to support <span class="highlight">
        if (currentTranslations[key]) {
            el.innerHTML = currentTranslations[key];
        } else {
            console.warn(`Missing translation for key: ${key}`);
        }
    });

    // 2. Placeholders ([data-i18n-placeholder])
    const inputs = document.querySelectorAll('[data-i18n-placeholder]');
    inputs.forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (currentTranslations[key]) {
            el.setAttribute('placeholder', currentTranslations[key]);
        }
    });

    // 3. Special Case: Toggle Links in Auth (needs re-binding if we replace innerHTML)
    // Actually, our translations include the HTML layout (<a...>) so listeners might need re-attaching
    // if we drastically change DOM. Ideally, we just change text.
    // In auth.js, we invoke updateUI() which sets text capability. 
    // We should export a translation helper and let auth.js use it.
}

// Global Helper for Dynamic JS Strings
function t(key) {
    return currentTranslations[key] || `[${key}]`;
}

// Export for other scripts if needed (global scope)
window.t = t;
window.applyTranslations = applyTranslations;
window.currentLang = currentLang;
