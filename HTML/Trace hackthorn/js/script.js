// Main script.js file - Entry point for the application

// Import modules
import { renderDomains } from './modules/domainRenderer.js';
import { initThemeToggle } from './modules/themeManager.js';
import { setupEventListeners } from './modules/eventHandlers.js';
import { preloadAssets } from './modules/preloader.js';

// DOM Content Loaded Event Listener
document.addEventListener('DOMContentLoaded', () => {
    // Show preloader
    const preloader = document.createElement('div');
    preloader.className = 'preloader';
    preloader.innerHTML = '<div class="spinner"></div>';
    document.body.appendChild(preloader);

    // Initialize the application
    initApp();
});

/**
 * Initialize the application
 */
async function initApp() {
    try {
        // Initialize theme toggle
        initThemeToggle();

        // Preload assets
        await preloadAssets();

        // Check current page and render appropriate content
        const currentPage = getCurrentPage();
        renderPage(currentPage);

        // Setup event listeners
        setupEventListeners();

        // Hide preloader after initialization
        setTimeout(() => {
            const preloader = document.querySelector('.preloader');
            if (preloader) {
                preloader.classList.add('hidden');
                setTimeout(() => preloader.remove(), 500);
            }
        }, 800);
    } catch (error) {
        console.error('Error initializing app:', error);
        hidePreloader();
    }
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

/**
 * Render the appropriate content based on the current page
 * @param {string} page - The current page identifier
 */
function renderPage(page) {
    switch (page) {
        case 'home':
            renderDomains();
            break;
        case 'topics':
            // Import and call the topics renderer dynamically
            import('./modules/topicRenderer.js').then(module => {
                module.renderTopics();
            });
            break;
        case 'quiz':
            // Import and call the quiz renderer dynamically
            import('./modules/quizRenderer.js').then(module => {
                module.initQuiz();
            });
            break;
        case 'results':
            // Import and call the results renderer dynamically
            import('./modules/resultsRenderer.js').then(module => {
                module.renderResults();
            });
            break;
        case 'leaderboard':
            // Import and call the leaderboard renderer dynamically
            import('./modules/leaderboardRenderer.js').then(module => {
                module.renderLeaderboard();
            });
            break;
        default:
            renderDomains(); // Default to home page
    }
}

/**
 * Hide the preloader
 */
function hidePreloader() {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        preloader.classList.add('hidden');
        setTimeout(() => preloader.remove(), 500);
    }
}