/**
 * Theme Manager Module
 * Responsible for handling theme switching (light/dark mode)
 */

/**
 * Initialize the theme toggle functionality
 */
export function initThemeToggle() {
    const themeSwitch = document.getElementById('theme-switch');
    if (!themeSwitch) return;

    // Check for saved theme preference or respect OS preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Set initial theme
    if (savedTheme === 'dark' || (!savedTheme && prefersDarkScheme)) {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeSwitch.checked = true;
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        themeSwitch.checked = false;
    }

    // Add event listener for theme switch
    themeSwitch.addEventListener('change', toggleTheme);
}

/**
 * Toggle between light and dark themes
 * @param {Event} e - The change event
 */
function toggleTheme(e) {
    if (e.target.checked) {
        // Switch to dark theme
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        playThemeToggleSound('dark');
    } else {
        // Switch to light theme
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
        playThemeToggleSound('light');
    }
}

/**
 * Play a sound effect when toggling themes
 * @param {string} theme - The theme being switched to ('light' or 'dark')
 */
function playThemeToggleSound(theme) {
    // Check if sound effects are enabled
    const soundEnabled = localStorage.getItem('soundEnabled') !== 'false';
    if (!soundEnabled) return;

    // Create audio element
    const audio = new Audio();
    audio.volume = 0.3;
    
    // Set source based on theme
    if (theme === 'dark') {
        audio.src = 'assets/sounds/switch-off.mp3';
    } else {
        audio.src = 'assets/sounds/switch-on.mp3';
    }
    
    // Play the sound
    audio.play().catch(error => {
        console.log('Audio playback prevented:', error);
    });
}