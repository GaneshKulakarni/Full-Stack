/**
 * Preloader Module
 * Responsible for preloading assets for better performance
 */

/**
 * Preload assets (images, sounds, etc.)
 * @returns {Promise} A promise that resolves when all assets are loaded
 */
export async function preloadAssets() {
    try {
        // Preload sounds if enabled
        const soundEnabled = localStorage.getItem('soundEnabled') !== 'false';
        if (soundEnabled) {
            await preloadSounds();
        }

        // Preload quiz data for the current page
        await preloadQuizData();

        return Promise.resolve();
    } catch (error) {
        console.error('Error preloading assets:', error);
        return Promise.resolve(); // Continue even if preloading fails
    }
}

/**
 * Preload sound effects
 * @returns {Promise} A promise that resolves when all sounds are loaded
 */
async function preloadSounds() {
    const sounds = [
        'assets/sounds/select.mp3',
        'assets/sounds/submit.mp3',
        'assets/sounds/correct.mp3',
        'assets/sounds/wrong.mp3',
        'assets/sounds/timeout.mp3',
        'assets/sounds/modal.mp3',
        'assets/sounds/start.mp3',
        'assets/sounds/toggle.mp3',
        'assets/sounds/switch-on.mp3',
        'assets/sounds/switch-off.mp3',
        'assets/sounds/error.mp3'
    ];

    const soundPromises = sounds.map(soundPath => {
        return new Promise((resolve) => {
            const audio = new Audio();
            audio.addEventListener('canplaythrough', () => resolve(), { once: true });
            audio.addEventListener('error', () => resolve(), { once: true }); // Resolve even if error
            audio.src = soundPath;
            audio.load();
        });
    });

    return Promise.all(soundPromises);
}

/**
 * Preload quiz data for the current page
 * @returns {Promise} A promise that resolves when data is loaded
 */
async function preloadQuizData() {
    // Get current page
    const currentPage = getCurrentPage();

    // Only preload data for relevant pages
    switch (currentPage) {
        case 'home':
            // Preload domains data
            try {
                await import('../data/domains.js');
            } catch (error) {
                console.error('Error preloading domains data:', error);
            }
            break;

        case 'topics':
            // Preload topics data for the selected domain
            const selectedDomain = sessionStorage.getItem('selectedDomain');
            if (selectedDomain) {
                try {
                    await import(`../data/topics/${selectedDomain}.js`);
                } catch (error) {
                    console.error(`Error preloading topics for domain ${selectedDomain}:`, error);
                }
            }
            break;

        case 'quiz':
            // Preload quiz questions for the selected topic and difficulty
            const selectedTopic = sessionStorage.getItem('selectedTopic');
            const selectedDifficulty = sessionStorage.getItem('selectedDifficulty');
            
            if (selectedTopic && selectedDifficulty) {
                try {
                    await import(`../data/questions/${selectedTopic}_${selectedDifficulty}.js`);
                } catch (error) {
                    console.error(`Error preloading questions for ${selectedTopic} (${selectedDifficulty}):`, error);
                }
            }
            break;
    }

    return Promise.resolve();
}

/**
 * Get the current page based on URL
 * @returns {string} The current page identifier
 */
function getCurrentPage() {
    const path = window.location.pathname;
    const filename = path.split('/').pop();

    if (!filename || filename === '' || filename === 'index.html') {
        return 'home';
    } else if (filename === 'topics.html') {
        return 'topics';
    } else if (filename === 'quiz.html') {
        return 'quiz';
    } else if (filename === 'results.html') {
        return 'results';
    } else if (filename === 'leaderboard.html') {
        return 'leaderboard';
    }

    return 'home'; // Default to home
}