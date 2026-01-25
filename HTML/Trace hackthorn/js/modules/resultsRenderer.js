/**
 * Results Renderer Module
 * Responsible for rendering the quiz results
 */

/**
 * Render the quiz results
 */
export function renderResults() {
    // Get quiz results from sessionStorage
    const resultsString = sessionStorage.getItem('quizResults');
    if (!resultsString) {
        // Redirect to home if no results
        window.location.href = 'index.html';
        return;
    }

    try {
        // Parse results
        const results = JSON.parse(resultsString);

        // Update page title
        document.title = 'Quiz Results - QuizMaster';

        // Render results components
        renderScoreDisplay(results);
        renderStatsDisplay(results);
        renderQuestionSummary(results);

        // Play result sound based on performance
        playResultSound(results.score, results.totalQuestions);
    } catch (error) {
        console.error('Error rendering results:', error);
        showErrorMessage('Failed to display results. Please try again.');
    }
}

/**
 * Render the score display section
 * @param {Object} results - The quiz results
 */
function renderScoreDisplay(results) {
    const scoreDisplay = document.querySelector('.score-display');
    if (!scoreDisplay) return;

    // Calculate percentage
    const percentage = Math.round((results.score / results.totalQuestions) * 100);

    // Determine star rating (1-5 stars)
    const starRating = calculateStarRating(percentage);

    // Create score text
    scoreDisplay.innerHTML = `
        <div class="score-text">${results.score}/${results.totalQuestions}</div>
        <div class="star-rating">${'★'.repeat(starRating)}${'☆'.repeat(5 - starRating)}</div>
        <div class="percentage">${percentage}%</div>
    `;

    // Add animation class
    scoreDisplay.classList.add('fade-in');
}

/**
 * Calculate star rating based on percentage
 * @param {number} percentage - The score percentage
 * @returns {number} The star rating (1-5)
 */
function calculateStarRating(percentage) {
    if (percentage >= 90) return 5;
    if (percentage >= 80) return 4;
    if (percentage >= 70) return 3;
    if (percentage >= 60) return 2;
    return 1;
}

/**
 * Render the stats display section
 * @param {Object} results - The quiz results
 */
function renderStatsDisplay(results) {
    const statsContainer = document.querySelector('.stats-container');
    if (!statsContainer) return;

    // Format time taken
    const minutes = Math.floor(results.timeTaken / 60);
    const seconds = results.timeTaken % 60;
    const formattedTime = `${minutes}m ${seconds}s`;

    // Create stats HTML
    statsContainer.innerHTML = `
        <div class="stat-item">
            <div class="stat-value">${formattedTime}</div>
            <div class="stat-label">Time Taken</div>
        </div>
        <div class="stat-item">
            <div class="stat-value">${results.difficulty.charAt(0).toUpperCase() + results.difficulty.slice(1)}</div>
            <div class="stat-label">Difficulty</div>
        </div>
        <div class="stat-item">
            <div class="stat-value">${calculateAccuracy(results)}%</div>
            <div class="stat-label">Accuracy</div>
        </div>
    `;

    // Add animation class with delay
    setTimeout(() => {
        statsContainer.classList.add('fade-in');
    }, 300);
}

/**
 * Calculate accuracy percentage
 * @param {Object} results - The quiz results
 * @returns {number} The accuracy percentage
 */
function calculateAccuracy(results) {
    // Count non-timeout answers
    const answeredQuestions = results.answers.filter(answer => !answer.timeout).length;
    if (answeredQuestions === 0) return 0;

    // Count correct answers
    const correctAnswers = results.answers.filter(answer => answer.correct).length;

    // Calculate percentage
    return Math.round((correctAnswers / answeredQuestions) * 100);
}

/**
 * Render the question summary section
 * @param {Object} results - The quiz results
 */
async function renderQuestionSummary(results) {
    const summaryContainer = document.querySelector('.summary-container');
    if (!summaryContainer) return;

    // Load questions data
    try {
        const questionsModule = await import(`../data/questions/${results.topic}_${results.difficulty}.js`);
        const allQuestions = questionsModule.questions;

        // Create summary title
        const summaryTitle = document.createElement('h3');
        summaryTitle.className = 'summary-title';
        summaryTitle.textContent = 'Question Summary';
        summaryContainer.appendChild(summaryTitle);

        // Create summary items
        results.answers.forEach((answer, index) => {
            // Find the question
            const question = allQuestions.find(q => q.id === answer.questionIndex) || allQuestions[answer.questionIndex];
            if (!question) return;

            // Create summary item
            const summaryItem = document.createElement('div');
            summaryItem.className = 'question-summary';

            // Determine status class and text
            let statusClass = '';
            let statusText = '';

            if (answer.timeout) {
                statusClass = 'timeout';
                statusText = 'Time Out';
            } else if (answer.correct) {
                statusClass = 'correct';
                statusText = 'Correct';
            } else {
                statusClass = 'wrong';
                statusText = 'Incorrect';
            }

            // Create summary content
            summaryItem.innerHTML = `
                <div class="question-summary-text">${index + 1}. ${question.text}</div>
                <div class="answer-status ${statusClass}">
                    <span class="status-icon">${statusClass === 'correct' ? '✓' : statusClass === 'wrong' ? '✗' : '⏱'}</span>
                    <span class="status-text">${statusText}</span>
                    ${answer.timeout || answer.correct ? '' : `<span class="correct-answer"> - Correct answer: ${question.options[question.correctOption]}</span>`}
                </div>
            `;

            // Add animation with delay
            setTimeout(() => {
                summaryItem.classList.add('slide-in');
            }, index * 100 + 500);

            summaryContainer.appendChild(summaryItem);
        });
    } catch (error) {
        console.error('Error loading questions for summary:', error);
        summaryContainer.innerHTML = '<div class="error-message">Failed to load question details.</div>';
    }
}

/**
 * Play a sound based on the quiz result
 * @param {number} score - The score achieved
 * @param {number} total - The total possible score
 */
function playResultSound(score, total) {
    // Check if sound effects are enabled
    const soundEnabled = localStorage.getItem('soundEnabled') !== 'false';
    if (!soundEnabled) return;

    // Calculate percentage
    const percentage = (score / total) * 100;

    // Create audio element
    const audio = new Audio();
    audio.volume = 0.3;
    
    // Set source based on performance
    if (percentage >= 80) {
        audio.src = 'assets/sounds/success.mp3';
    } else if (percentage >= 50) {
        audio.src = 'assets/sounds/average.mp3';
    } else {
        audio.src = 'assets/sounds/fail.mp3';
    }
    
    // Play the sound
    audio.play().catch(error => {
        console.log('Audio playback prevented:', error);
    });
}

/**
 * Show an error message on the page
 * @param {string} message - The error message to display
 */
function showErrorMessage(message) {
    const resultsContainer = document.querySelector('.results-container');
    if (!resultsContainer) return;

    resultsContainer.innerHTML = `<div class="error-message">${message}</div>`;
}