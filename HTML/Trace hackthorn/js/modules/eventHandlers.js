/**
 * Event Handlers Module
 * Responsible for setting up all event listeners for the application
 */

/**
 * Set up all event listeners for the application
 */
export function setupEventListeners() {
    // Get the current page
    const currentPage = getCurrentPage();

    // Set up common event listeners for all pages
    setupCommonEventListeners();

    // Set up page-specific event listeners
    switch (currentPage) {
        case 'home':
            setupHomePageListeners();
            break;
        case 'topics':
            setupTopicsPageListeners();
            break;
        case 'quiz':
            setupQuizPageListeners();
            break;
        case 'results':
            setupResultsPageListeners();
            break;
        case 'leaderboard':
            setupLeaderboardPageListeners();
            break;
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
 * Set up common event listeners for all pages
 */
function setupCommonEventListeners() {
    // Sound toggle button (if exists)
    const soundToggle = document.getElementById('sound-toggle');
    if (soundToggle) {
        soundToggle.addEventListener('click', toggleSound);
        
        // Set initial state
        const soundEnabled = localStorage.getItem('soundEnabled') !== 'false';
        soundToggle.classList.toggle('active', soundEnabled);
    }

    // Name modal event listeners
    setupNameModalListeners();
}

/**
 * Set up event listeners for the home page
 */
function setupHomePageListeners() {
    // Domain card click events are handled in domainRenderer.js
}

/**
 * Set up event listeners for the topics page
 */
function setupTopicsPageListeners() {
    // Back button
    const backBtn = document.querySelector('.back-btn');
    if (backBtn) {
        backBtn.addEventListener('click', () => {
            window.location.href = 'index.html';
        });
    }

    // Difficulty buttons
    const difficultyBtns = document.querySelectorAll('.difficulty-btn');
    difficultyBtns.forEach(btn => {
        btn.addEventListener('click', handleDifficultyClick);
    });
}

/**
 * Handle difficulty button click
 * @param {Event} e - The click event
 */
function handleDifficultyClick(e) {
    console.log('Difficulty button clicked');
    
    const topicItem = e.target.closest('.topic-item');
    console.log('Topic item:', topicItem);
    
    if (!topicItem) {
        console.error('Could not find parent topic item');
        return;
    }
    
    const topicId = topicItem.dataset.topicId;
    const difficulty = e.target.dataset.difficulty;
    
    console.log('Topic ID:', topicId);
    console.log('Difficulty:', difficulty);

    // Store selected topic and difficulty in sessionStorage
    sessionStorage.setItem('selectedTopic', topicId);
    sessionStorage.setItem('selectedDifficulty', difficulty);

    // Show name modal
    console.log('Showing name modal');
    showNameModal();
    console.log('Name modal shown');
}

/**
 * Set up event listeners for the quiz page
 */
function setupQuizPageListeners() {
    // Submit button
    const submitBtn = document.querySelector('.submit-btn');
    if (submitBtn) {
        submitBtn.addEventListener('click', handleAnswerSubmit);
    }

    // Option items
    const optionItems = document.querySelectorAll('.option-item');
    optionItems.forEach(item => {
        item.addEventListener('click', handleOptionSelect);
    });
}

/**
 * Handle option selection
 * @param {Event} e - The click event
 */
function handleOptionSelect(e) {
    // Find the radio input and check it
    const radio = e.currentTarget.querySelector('input[type="radio"]');
    if (radio) {
        radio.checked = true;
        
        // Enable submit button
        const submitBtn = document.querySelector('.submit-btn');
        if (submitBtn) {
            submitBtn.disabled = false;
        }

        // Play selection sound
        playSound('select');
    }
}

/**
 * Handle answer submission
 */
function handleAnswerSubmit() {
    // This function is implemented in quizRenderer.js
    // We're just setting up the event listener here
    playSound('submit');
}

/**
 * Set up event listeners for the results page
 */
function setupResultsPageListeners() {
    // Retry button
    const retryBtn = document.querySelector('.retry-btn');
    if (retryBtn) {
        retryBtn.addEventListener('click', () => {
            window.location.href = 'quiz.html';
        });
    }

    // Home button
    const homeBtn = document.querySelector('.home-btn');
    if (homeBtn) {
        homeBtn.addEventListener('click', () => {
            window.location.href = 'index.html';
        });
    }

    // Leaderboard button
    const leaderboardBtn = document.querySelector('.leaderboard-btn');
    if (leaderboardBtn) {
        leaderboardBtn.addEventListener('click', () => {
            window.location.href = 'leaderboard.html';
        });
    }
}

/**
 * Set up event listeners for the leaderboard page
 */
function setupLeaderboardPageListeners() {
    // Filter selects
    const filterSelects = document.querySelectorAll('.filter-select');
    filterSelects.forEach(select => {
        select.addEventListener('change', handleLeaderboardFilter);
    });

    // Back button
    const backBtn = document.querySelector('.back-btn');
    if (backBtn) {
        backBtn.addEventListener('click', () => {
            window.location.href = 'index.html';
        });
    }
}

/**
 * Handle leaderboard filter change
 */
function handleLeaderboardFilter() {
    // This function is implemented in leaderboardRenderer.js
    // We're just setting up the event listener here
}

/**
 * Set up event listeners for the name modal
 */
function setupNameModalListeners() {
    const startQuizBtn = document.getElementById('startQuizBtn');
    const playerNameInput = document.getElementById('playerName');

    if (startQuizBtn && playerNameInput) {
        // Start quiz button
        startQuizBtn.addEventListener('click', () => {
            const playerName = playerNameInput.value.trim();
            if (playerName) {
                // Store player name
                sessionStorage.setItem('playerName', playerName);
                
                // Navigate to quiz page
                window.location.href = 'quiz.html';
                
                // Play sound
                playSound('start');
            } else {
                // Shake the input to indicate error
                playerNameInput.classList.add('shake');
                setTimeout(() => playerNameInput.classList.remove('shake'), 500);
                
                // Play error sound
                playSound('error');
            }
        });

        // Enter key in name input
        playerNameInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                startQuizBtn.click();
            }
        });
    }
}

/**
 * Show the name modal
 */
function showNameModal() {
    console.log('showNameModal function called');
    const nameModal = document.getElementById('nameModal');
    console.log('nameModal element:', nameModal);
    
    if (nameModal) {
        console.log('Adding active class to modal');
        nameModal.classList.add('active');
        
        // Focus the name input
        const playerNameInput = document.getElementById('playerName');
        console.log('playerNameInput element:', playerNameInput);
        
        if (playerNameInput) {
            playerNameInput.focus();
        } else {
            console.error('Player name input not found');
        }
        
        // Play modal sound
        console.log('Playing modal sound');
        playSound('modal');
    } else {
        console.error('Name modal element not found');
    }
}

/**
 * Toggle sound effects
 */
function toggleSound() {
    const soundToggle = document.getElementById('sound-toggle');
    if (!soundToggle) return;

    // Toggle state
    const currentState = localStorage.getItem('soundEnabled') !== 'false';
    const newState = !currentState;
    
    // Update localStorage
    localStorage.setItem('soundEnabled', newState);
    
    // Update UI
    soundToggle.classList.toggle('active', newState);
    
    // Play sound if enabled
    if (newState) {
        playSound('toggle');
    }
}

/**
 * Play a sound effect
 * @param {string} soundType - The type of sound to play
 */
function playSound(soundType) {
    // Check if sound effects are enabled
    const soundEnabled = localStorage.getItem('soundEnabled') !== 'false';
    if (!soundEnabled) return;

    // Create audio element
    const audio = new Audio();
    audio.volume = 0.3;
    
    // Set source based on sound type
    switch (soundType) {
        case 'select':
            audio.src = 'assets/sounds/select.mp3';
            break;
        case 'submit':
            audio.src = 'assets/sounds/submit.mp3';
            break;
        case 'correct':
            audio.src = 'assets/sounds/correct.mp3';
            break;
        case 'wrong':
            audio.src = 'assets/sounds/wrong.mp3';
            break;
        case 'timeout':
            audio.src = 'assets/sounds/timeout.mp3';
            break;
        case 'modal':
            audio.src = 'assets/sounds/modal.mp3';
            break;
        case 'start':
            audio.src = 'assets/sounds/start.mp3';
            break;
        case 'toggle':
            audio.src = 'assets/sounds/toggle.mp3';
            break;
        case 'error':
            audio.src = 'assets/sounds/error.mp3';
            break;
        default:
            return; // No sound to play
    }
    
    // Play the sound
    audio.play().catch(error => {
        console.log('Audio playback prevented:', error);
    });
}