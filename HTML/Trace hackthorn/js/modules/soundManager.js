/**
 * Sound Manager Module
 * Handles sound effects throughout the application
 */

// Sound effect paths
const SOUND_PATHS = {
    click: 'assets/sounds/click.mp3',
    correct: 'assets/sounds/correct.mp3',
    wrong: 'assets/sounds/wrong.mp3',
    timeout: 'assets/sounds/timeout.mp3',
    success: 'assets/sounds/success.mp3',
    failure: 'assets/sounds/failure.mp3',
    themeSwitch: 'assets/sounds/theme-switch.mp3'
};

// Sound cache to store loaded audio objects
const soundCache = {};

// Sound state (enabled/disabled)
let soundEnabled = true;

/**
 * Initialize the sound manager
 */
export function initSoundManager() {
    // Load sound preference from localStorage
    soundEnabled = localStorage.getItem('soundEnabled') !== 'false';
    
    // Update sound toggle button state
    updateSoundToggleButton();
    
    // Add event listener to sound toggle button
    const soundToggle = document.getElementById('soundToggle');
    if (soundToggle) {
        soundToggle.addEventListener('click', toggleSound);
    }
    
    // Preload sounds
    preloadSounds();
}

/**
 * Preload sound effects
 */
function preloadSounds() {
    Object.entries(SOUND_PATHS).forEach(([key, path]) => {
        // Create a new Audio object
        const audio = new Audio();
        audio.src = path;
        audio.preload = 'auto';
        
        // Store in cache
        soundCache[key] = audio;
        
        // Load the audio file
        audio.load();
    });
}

/**
 * Play a sound effect
 * @param {string} soundName - Name of the sound to play
 */
export function playSound(soundName) {
    if (!soundEnabled) return;
    
    // Get the sound from cache or create a new one
    let sound = soundCache[soundName];
    
    if (!sound && SOUND_PATHS[soundName]) {
        sound = new Audio(SOUND_PATHS[soundName]);
        soundCache[soundName] = sound;
    }
    
    if (sound) {
        // Reset the sound to the beginning if it's already playing
        sound.currentTime = 0;
        sound.play().catch(error => {
            console.warn(`Failed to play sound: ${soundName}`, error);
        });
    }
}

/**
 * Toggle sound on/off
 */
export function toggleSound() {
    soundEnabled = !soundEnabled;
    
    // Save preference to localStorage
    localStorage.setItem('soundEnabled', soundEnabled);
    
    // Update button state
    updateSoundToggleButton();
    
    // Play feedback sound if sound is enabled
    if (soundEnabled) {
        playSound('click');
    }
}

/**
 * Update the sound toggle button state
 */
function updateSoundToggleButton() {
    const soundToggle = document.getElementById('soundToggle');
    if (soundToggle) {
        if (soundEnabled) {
            soundToggle.classList.remove('sound-off');
            soundToggle.classList.add('sound-on');
            soundToggle.setAttribute('aria-label', 'Sound On');
            soundToggle.innerHTML = '<span class="sound-icon">🔊</span>';
        } else {
            soundToggle.classList.remove('sound-on');
            soundToggle.classList.add('sound-off');
            soundToggle.setAttribute('aria-label', 'Sound Off');
            soundToggle.innerHTML = '<span class="sound-icon">🔇</span>';
        }
    }
}

/**
 * Check if sound is enabled
 * @returns {boolean} - True if sound is enabled
 */
export function isSoundEnabled() {
    return soundEnabled;
}