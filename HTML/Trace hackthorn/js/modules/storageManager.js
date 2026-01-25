/**
 * Storage Manager Module
 * Handles localStorage and sessionStorage operations
 */

// Constants for storage keys
const STORAGE_KEYS = {
    LEADERBOARD: 'quizmaster_leaderboard',
    THEME: 'quizmaster_theme',
    SOUND: 'quizmaster_sound',
    CURRENT_QUIZ: 'quizmaster_current_quiz',
    QUIZ_RESULTS: 'quizmaster_quiz_results',
    PLAYER_NAME: 'quizmaster_player_name'
};

/**
 * Save data to localStorage
 * @param {string} key - Storage key
 * @param {any} data - Data to store
 */
export function saveToLocalStorage(key, data) {
    try {
        const serializedData = JSON.stringify(data);
        localStorage.setItem(key, serializedData);
    } catch (error) {
        console.error(`Error saving to localStorage: ${error}`);
    }
}

/**
 * Load data from localStorage
 * @param {string} key - Storage key
 * @param {any} defaultValue - Default value if key doesn't exist
 * @returns {any} - Stored data or default value
 */
export function loadFromLocalStorage(key, defaultValue = null) {
    try {
        const serializedData = localStorage.getItem(key);
        if (serializedData === null) {
            return defaultValue;
        }
        return JSON.parse(serializedData);
    } catch (error) {
        console.error(`Error loading from localStorage: ${error}`);
        return defaultValue;
    }
}

/**
 * Save data to sessionStorage
 * @param {string} key - Storage key
 * @param {any} data - Data to store
 */
export function saveToSessionStorage(key, data) {
    try {
        const serializedData = JSON.stringify(data);
        sessionStorage.setItem(key, serializedData);
    } catch (error) {
        console.error(`Error saving to sessionStorage: ${error}`);
    }
}

/**
 * Load data from sessionStorage
 * @param {string} key - Storage key
 * @param {any} defaultValue - Default value if key doesn't exist
 * @returns {any} - Stored data or default value
 */
export function loadFromSessionStorage(key, defaultValue = null) {
    try {
        const serializedData = sessionStorage.getItem(key);
        if (serializedData === null) {
            return defaultValue;
        }
        return JSON.parse(serializedData);
    } catch (error) {
        console.error(`Error loading from sessionStorage: ${error}`);
        return defaultValue;
    }
}

/**
 * Save quiz result to leaderboard
 * @param {Object} result - Quiz result object
 */
export function saveQuizResult(result) {
    // Ensure result has all required fields
    if (!result.playerName || !result.domain || !result.topic || 
        !result.difficulty || result.score === undefined) {
        console.error('Invalid quiz result object');
        return;
    }
    
    // Add timestamp
    result.timestamp = new Date().toISOString();
    
    // Load existing leaderboard
    const leaderboard = loadFromLocalStorage(STORAGE_KEYS.LEADERBOARD, []);
    
    // Add new result
    leaderboard.push(result);
    
    // Save updated leaderboard
    saveToLocalStorage(STORAGE_KEYS.LEADERBOARD, leaderboard);
}

/**
 * Get leaderboard entries
 * @param {Object} filters - Optional filters (domain, topic, difficulty)
 * @returns {Array} - Filtered leaderboard entries
 */
export function getLeaderboardEntries(filters = {}) {
    const leaderboard = loadFromLocalStorage(STORAGE_KEYS.LEADERBOARD, []);
    
    // Apply filters if provided
    return leaderboard.filter(entry => {
        let match = true;
        
        if (filters.domain && filters.domain !== '') {
            match = match && entry.domain === filters.domain;
        }
        
        if (filters.topic && filters.topic !== '') {
            match = match && entry.topic === filters.topic;
        }
        
        if (filters.difficulty && filters.difficulty !== '') {
            match = match && entry.difficulty === filters.difficulty;
        }
        
        return match;
    });
}

/**
 * Save current quiz state
 * @param {Object} quizState - Current quiz state
 */
export function saveCurrentQuiz(quizState) {
    saveToSessionStorage(STORAGE_KEYS.CURRENT_QUIZ, quizState);
}

/**
 * Get current quiz state
 * @returns {Object|null} - Current quiz state or null
 */
export function getCurrentQuiz() {
    return loadFromSessionStorage(STORAGE_KEYS.CURRENT_QUIZ, null);
}

/**
 * Save quiz results
 * @param {Object} results - Quiz results
 */
export function saveQuizResults(results) {
    saveToSessionStorage(STORAGE_KEYS.QUIZ_RESULTS, results);
}

/**
 * Get quiz results
 * @returns {Object|null} - Quiz results or null
 */
export function getQuizResults() {
    return loadFromSessionStorage(STORAGE_KEYS.QUIZ_RESULTS, null);
}

/**
 * Save player name
 * @param {string} name - Player name
 */
export function savePlayerName(name) {
    saveToLocalStorage(STORAGE_KEYS.PLAYER_NAME, name);
}

/**
 * Get player name
 * @returns {string|null} - Player name or null
 */
export function getPlayerName() {
    return loadFromLocalStorage(STORAGE_KEYS.PLAYER_NAME, '');
}

/**
 * Check if browser supports localStorage and sessionStorage
 * @returns {boolean} - True if storage is supported
 */
export function isStorageSupported() {
    try {
        const testKey = '__storage_test__';
        localStorage.setItem(testKey, testKey);
        localStorage.removeItem(testKey);
        sessionStorage.setItem(testKey, testKey);
        sessionStorage.removeItem(testKey);
        return true;
    } catch (e) {
        return false;
    }
}

// Export storage keys for use in other modules
export { STORAGE_KEYS };