/**
 * Navigation Manager Module
 * Handles page navigation and URL management
 */

/**
 * Navigate to a specific page with optional parameters
 * @param {string} page - The page to navigate to (topics, quiz, results, leaderboard)
 * @param {Object} params - URL parameters to include
 */
export function navigateTo(page, params = {}) {
    // Build the query string from params
    const queryString = Object.keys(params).length > 0 
        ? '?' + Object.entries(params)
            .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
            .join('&')
        : '';
    
    // Navigate to the appropriate page
    switch (page) {
        case 'home':
            window.location.href = 'index.html';
            break;
        case 'topics':
            window.location.href = `topics.html${queryString}`;
            break;
        case 'quiz':
            window.location.href = `quiz.html${queryString}`;
            break;
        case 'results':
            window.location.href = `results.html${queryString}`;
            break;
        case 'leaderboard':
            window.location.href = `leaderboard.html${queryString}`;
            break;
        default:
            console.error(`Unknown page: ${page}`);
    }
}

/**
 * Get URL parameters as an object
 * @returns {Object} - Object containing URL parameters
 */
export function getUrlParams() {
    const params = {};
    const queryString = window.location.search;
    const urlParams = new URLSearchParams(queryString);
    
    for (const [key, value] of urlParams.entries()) {
        params[key] = value;
    }
    
    return params;
}

/**
 * Update URL with new parameters without reloading the page
 * @param {Object} params - URL parameters to update
 */
export function updateUrlParams(params) {
    const url = new URL(window.location.href);
    
    // Update or add each parameter
    Object.entries(params).forEach(([key, value]) => {
        if (value === null || value === undefined || value === '') {
            url.searchParams.delete(key);
        } else {
            url.searchParams.set(key, value);
        }
    });
    
    // Update the URL without reloading the page
    window.history.pushState({}, '', url);
}

/**
 * Get the current page name from the URL
 * @returns {string} - Current page name (home, topics, quiz, results, leaderboard)
 */
export function getCurrentPage() {
    const path = window.location.pathname;
    const filename = path.split('/').pop();
    
    if (!filename || filename === '' || filename === 'index.html') {
        return 'home';
    }
    
    return filename.replace('.html', '');
}

/**
 * Check if the browser supports the History API
 * @returns {boolean} - True if the browser supports the History API
 */
export function supportsHistoryAPI() {
    return !!(window.history && window.history.pushState);
}

/**
 * Initialize back button functionality
 */
export function initBackButton() {
    const backBtn = document.querySelector('.back-btn');
    if (backBtn) {
        backBtn.addEventListener('click', () => {
            const currentPage = getCurrentPage();
            
            if (currentPage === 'topics') {
                navigateTo('home');
            } else if (currentPage === 'leaderboard') {
                // Check if we came from results page
                const fromResults = getUrlParams().fromResults;
                if (fromResults === 'true') {
                    window.history.back();
                } else {
                    navigateTo('home');
                }
            }
        });
    }
}