/**
 * Leaderboard Renderer Module
 * Responsible for rendering the leaderboard
 */

// Import domain and topic data
import { domains } from '../data/domains.js';

// Track current filters
let currentDomain = null;
let currentTopic = null;
let currentDifficulty = null;

/**
 * Render the leaderboard
 */
export async function renderLeaderboard() {
    // Update page title
    document.title = 'Leaderboard - QuizMaster';

    // Initialize filters
    await initializeFilters();

    // Render leaderboard data
    renderLeaderboardData();
}

/**
 * Initialize the filter dropdowns
 */
async function initializeFilters() {
    // Get filter elements
    const domainFilter = document.getElementById('domainFilter');
    const topicFilter = document.getElementById('topicFilter');
    const difficultyFilter = document.getElementById('difficultyFilter');

    if (!domainFilter || !topicFilter || !difficultyFilter) return;

    // Clear existing options
    domainFilter.innerHTML = '<option value="">All Domains</option>';
    topicFilter.innerHTML = '<option value="">All Topics</option>';
    difficultyFilter.innerHTML = '<option value="">All Difficulties</option>';

    // Add domain options
    domains.forEach(domain => {
        const option = document.createElement('option');
        option.value = domain.id;
        option.textContent = domain.name;
        domainFilter.appendChild(option);
    });

    // Add difficulty options
    const difficulties = ['easy', 'medium', 'hard'];
    difficulties.forEach(difficulty => {
        const option = document.createElement('option');
        option.value = difficulty;
        option.textContent = difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
        difficultyFilter.appendChild(option);
    });

    // Set initial values from URL or sessionStorage
    const urlParams = new URLSearchParams(window.location.search);
    currentDomain = urlParams.get('domain') || sessionStorage.getItem('selectedDomain') || '';
    currentDifficulty = urlParams.get('difficulty') || sessionStorage.getItem('selectedDifficulty') || '';

    // Set selected values in dropdowns
    if (currentDomain) {
        domainFilter.value = currentDomain;
        await loadTopicsForDomain(currentDomain);
    }

    if (currentDifficulty) {
        difficultyFilter.value = currentDifficulty;
    }

    // Get topic from URL or sessionStorage
    currentTopic = urlParams.get('topic') || sessionStorage.getItem('selectedTopic') || '';
    if (currentTopic && topicFilter.querySelector(`option[value="${currentTopic}"]`)) {
        topicFilter.value = currentTopic;
    }

    // Add event listeners
    domainFilter.addEventListener('change', handleDomainChange);
    topicFilter.addEventListener('change', handleTopicChange);
    difficultyFilter.addEventListener('change', handleDifficultyChange);
}

/**
 * Load topics for the selected domain
 * @param {string} domainId - The ID of the selected domain
 */
async function loadTopicsForDomain(domainId) {
    if (!domainId) return;

    const topicFilter = document.getElementById('topicFilter');
    if (!topicFilter) return;

    // Clear existing options except the first one
    topicFilter.innerHTML = '<option value="">All Topics</option>';

    try {
        // Load topics for the selected domain
        const topicsModule = await import(`../data/topics/${domainId}.js`);
        const topics = topicsModule.topics;

        // Add topic options
        topics.forEach(topic => {
            const option = document.createElement('option');
            option.value = topic.id;
            option.textContent = topic.name;
            topicFilter.appendChild(option);
        });

        // Restore selected topic if it exists in the new list
        if (currentTopic && topicFilter.querySelector(`option[value="${currentTopic}"]`)) {
            topicFilter.value = currentTopic;
        } else {
            currentTopic = '';
        }
    } catch (error) {
        console.error('Error loading topics for domain:', error);
    }
}

/**
 * Handle domain filter change
 */
async function handleDomainChange(e) {
    currentDomain = e.target.value;
    await loadTopicsForDomain(currentDomain);
    renderLeaderboardData();
    updateURL();
}

/**
 * Handle topic filter change
 */
function handleTopicChange(e) {
    currentTopic = e.target.value;
    renderLeaderboardData();
    updateURL();
}

/**
 * Handle difficulty filter change
 */
function handleDifficultyChange(e) {
    currentDifficulty = e.target.value;
    renderLeaderboardData();
    updateURL();
}

/**
 * Update the URL with current filters
 */
function updateURL() {
    const urlParams = new URLSearchParams();
    
    if (currentDomain) urlParams.set('domain', currentDomain);
    if (currentTopic) urlParams.set('topic', currentTopic);
    if (currentDifficulty) urlParams.set('difficulty', currentDifficulty);
    
    const newURL = `${window.location.pathname}${urlParams.toString() ? '?' + urlParams.toString() : ''}`;
    window.history.replaceState({}, '', newURL);
}

/**
 * Render the leaderboard data based on current filters
 */
function renderLeaderboardData() {
    const leaderboardTable = document.querySelector('.leaderboard-table tbody');
    if (!leaderboardTable) return;

    // Clear existing rows
    leaderboardTable.innerHTML = '';

    // Get all leaderboard entries that match the filters
    const entries = getFilteredLeaderboardEntries();

    if (entries.length === 0) {
        // Show no data message
        const noDataRow = document.createElement('tr');
        noDataRow.innerHTML = `<td colspan="6" class="no-data">No leaderboard data available for the selected filters.</td>`;
        leaderboardTable.appendChild(noDataRow);
        return;
    }

    // Sort entries by score (descending) and time (ascending)
    entries.sort((a, b) => {
        if (b.score !== a.score) {
            return b.score - a.score; // Higher score first
        }
        return a.timeTaken - b.timeTaken; // Lower time first
    });

    // Create rows for each entry
    entries.forEach((entry, index) => {
        const row = document.createElement('tr');
        
        // Format date
        const date = new Date(entry.date);
        const formattedDate = `${date.toLocaleDateString()} ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
        
        // Format time
        const minutes = Math.floor(entry.timeTaken / 60);
        const seconds = entry.timeTaken % 60;
        const formattedTime = `${minutes}m ${seconds}s`;

        // Create row content
        row.innerHTML = `
            <td class="rank-cell">${index + 1}</td>
            <td>${entry.name}</td>
            <td>${entry.score}/${entry.totalQuestions}</td>
            <td>${formattedTime}</td>
            <td>${entry.topicName || entry.topic}</td>
            <td>${entry.difficulty.charAt(0).toUpperCase() + entry.difficulty.slice(1)}</td>
        `;

        // Add animation with delay
        setTimeout(() => {
            row.classList.add('fade-in');
        }, index * 100);

        leaderboardTable.appendChild(row);
    });
}

/**
 * Get leaderboard entries that match the current filters
 * @returns {Array} Filtered leaderboard entries
 */
function getFilteredLeaderboardEntries() {
    const allEntries = [];

    // If topic and difficulty are selected, get specific leaderboard
    if (currentTopic && currentDifficulty) {
        const leaderboardKey = `leaderboard_${currentTopic}_${currentDifficulty}`;
        const entries = JSON.parse(localStorage.getItem(leaderboardKey) || '[]');
        
        // Add topic and difficulty info to each entry
        entries.forEach(entry => {
            entry.topic = currentTopic;
            entry.difficulty = currentDifficulty;
            
            // Try to get topic name
            try {
                const topicName = getTopicName(currentTopic);
                if (topicName) entry.topicName = topicName;
            } catch (error) {
                console.error('Error getting topic name:', error);
            }
        });
        
        allEntries.push(...entries);
    } else {
        // Otherwise, get all entries and filter
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            
            // Check if it's a leaderboard key
            if (key.startsWith('leaderboard_')) {
                // Extract topic and difficulty from key
                const [_, topic, difficulty] = key.split('_');
                
                // Apply filters
                if (currentTopic && topic !== currentTopic) continue;
                if (currentDifficulty && difficulty !== currentDifficulty) continue;
                if (currentDomain) {
                    // Skip if topic doesn't belong to the selected domain
                    const topicBelongsToDomain = checkTopicBelongsToDomain(topic, currentDomain);
                    if (!topicBelongsToDomain) continue;
                }
                
                // Get entries for this key
                const entries = JSON.parse(localStorage.getItem(key) || '[]');
                
                // Add topic and difficulty info to each entry
                entries.forEach(entry => {
                    entry.topic = topic;
                    entry.difficulty = difficulty;
                    
                    // Try to get topic name
                    try {
                        const topicName = getTopicName(topic);
                        if (topicName) entry.topicName = topicName;
                    } catch (error) {
                        console.error('Error getting topic name:', error);
                    }
                });
                
                allEntries.push(...entries);
            }
        }
    }

    return allEntries;
}

/**
 * Check if a topic belongs to a domain
 * @param {string} topicId - The ID of the topic
 * @param {string} domainId - The ID of the domain
 * @returns {boolean} True if the topic belongs to the domain
 */
function checkTopicBelongsToDomain(topicId, domainId) {
    // This is a simplified check that assumes topic IDs are prefixed with domain IDs
    // In a real application, you would have a more robust way to check this
    return topicId.startsWith(domainId);
}

/**
 * Get the name of a topic from its ID
 * @param {string} topicId - The ID of the topic
 * @returns {string} The name of the topic
 */
function getTopicName(topicId) {
    // Extract domain ID from topic ID (assuming format: domainId_topicName)
    const domainId = topicId.split('_')[0];
    
    // Try to find the topic in the domain's topics
    try {
        // This is a synchronous function, so we can't use await here
        // In a real application, you would have a more robust way to get topic names
        return topicId.split('_')[1] || topicId;
    } catch (error) {
        console.error('Error getting topic name:', error);
        return topicId;
    }
}