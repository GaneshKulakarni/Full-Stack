/**
 * Quiz Renderer Module
 * Responsible for rendering and managing the quiz interface
 */

// Quiz state variables
let currentQuestions = [];
let currentQuestionIndex = 0;
let timer = null;
let timeLeft = 10;
let score = 0;
let userAnswers = [];
let quizStartTime = 0;
let quizEndTime = 0;

/**
 * Initialize the quiz
 */
export async function initQuiz() {
    // Get quiz parameters from sessionStorage
    const selectedTopic = sessionStorage.getItem('selectedTopic');
    const selectedDifficulty = sessionStorage.getItem('selectedDifficulty');
    const playerName = sessionStorage.getItem('playerName');

    // Validate required parameters
    if (!selectedTopic || !selectedDifficulty) {
        // Redirect to home if parameters are missing
        window.location.href = 'index.html';
        return;
    }

    // If player name is missing, show name modal
    if (!playerName) {
        showNameModal();
        return;
    }

    // Update quiz header
    updateQuizHeader(selectedTopic, selectedDifficulty);

    // Load questions
    try {
        const questionsModule = await import(`../data/questions/${selectedTopic}_${selectedDifficulty}.js`);
        currentQuestions = questionsModule.questions;

        // Shuffle questions and limit to 10-15
        currentQuestions = shuffleArray(currentQuestions).slice(0, 15);

        // Reset quiz state
        resetQuizState();

        // Start the quiz
        startQuiz();
    } catch (error) {
        console.error('Error loading questions:', error);
        showErrorMessage('Failed to load quiz questions. Please try again.');
    }
}

/**
 * Reset the quiz state
 */
function resetQuizState() {
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
    clearInterval(timer);
    timeLeft = 10;
    quizStartTime = Date.now();
    quizEndTime = 0;
}

/**
 * Start the quiz
 */
function startQuiz() {
    // Display first question
    displayQuestion(currentQuestionIndex);
}

/**
 * Display the current question
 * @param {number} index - The index of the question to display
 */
function displayQuestion(index) {
    // Check if index is valid
    if (index < 0 || index >= currentQuestions.length) {
        endQuiz();
        return;
    }

    const question = currentQuestions[index];
    const questionContainer = document.querySelector('.question-container');
    const optionsContainer = document.querySelector('.options-container');
    const progressElement = document.querySelector('.quiz-progress');

    if (!questionContainer || !optionsContainer || !progressElement) return;

    // Update progress
    progressElement.textContent = `Question ${index + 1} of ${currentQuestions.length}`;

    // Display question text
    questionContainer.innerHTML = `<div class="question-text">${question.text}</div>`;

    // Clear previous options
    optionsContainer.innerHTML = '';

    // Display options
    question.options.forEach((option, optionIndex) => {
        const optionItem = document.createElement('div');
        optionItem.className = 'option-item';
        optionItem.innerHTML = `
            <input type="radio" id="option${optionIndex}" name="answer" value="${optionIndex}">
            <label for="option${optionIndex}">${option}</label>
        `;

        // Add click event listener
        optionItem.addEventListener('click', () => {
            // Find the radio input and check it
            const radio = optionItem.querySelector('input[type="radio"]');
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
        });

        optionsContainer.appendChild(optionItem);
    });

    // Reset submit button
    const submitBtn = document.querySelector('.submit-btn');
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submit Answer';
        submitBtn.onclick = handleAnswerSubmit;
    }

    // Start timer
    startTimer();
}

/**
 * Start the question timer
 */
function startTimer() {
    // Reset timer
    timeLeft = 10;
    updateTimerDisplay();

    // Clear previous timer
    clearInterval(timer);

    // Start new timer
    timer = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();

        if (timeLeft <= 0) {
            clearInterval(timer);
            handleTimeout();
        }
    }, 1000);
}

/**
 * Update the timer display
 */
function updateTimerDisplay() {
    const timerText = document.querySelector('.timer-text');
    const timerBar = document.querySelector('.timer-bar');

    if (timerText) {
        timerText.textContent = timeLeft;
    }

    if (timerBar) {
        // Update timer bar width
        const scaleX = timeLeft / 10;
        timerBar.style.transform = `scaleX(${scaleX})`;

        // Update color based on time left
        if (timeLeft <= 3) {
            timerBar.style.backgroundColor = 'var(--wrong-color)';
        } else if (timeLeft <= 6) {
            timerBar.style.backgroundColor = 'var(--secondary-color)';
        } else {
            timerBar.style.backgroundColor = 'var(--primary-color)';
        }
    }
}

/**
 * Handle timeout when no answer is selected
 */
function handleTimeout() {
    // Play timeout sound
    playSound('timeout');

    // Record timeout answer
    userAnswers.push({
        questionIndex: currentQuestionIndex,
        selectedOption: null,
        correct: false,
        timeout: true
    });

    // Show timeout state
    const optionItems = document.querySelectorAll('.option-item');
    optionItems.forEach(item => {
        item.classList.add('timeout');
    });

    // Highlight correct answer
    const correctOptionIndex = currentQuestions[currentQuestionIndex].correctOption;
    const correctOption = document.querySelector(`#option${correctOptionIndex}`).closest('.option-item');
    if (correctOption) {
        correctOption.classList.remove('timeout');
        correctOption.classList.add('correct');
    }

    // Disable submit button
    const submitBtn = document.querySelector('.submit-btn');
    if (submitBtn) {
        submitBtn.disabled = true;
    }

    // Move to next question after delay
    setTimeout(() => {
        moveToNextQuestion();
    }, 2000);
}

/**
 * Handle answer submission
 */
export function handleAnswerSubmit() {
    // Clear timer
    clearInterval(timer);

    // Get selected option
    const selectedOption = document.querySelector('input[name="answer"]:checked');
    if (!selectedOption) return;

    const selectedOptionIndex = parseInt(selectedOption.value);
    const correctOptionIndex = currentQuestions[currentQuestionIndex].correctOption;
    const isCorrect = selectedOptionIndex === correctOptionIndex;

    // Update score
    if (isCorrect) {
        score++;
        playSound('correct');
    } else {
        playSound('wrong');
    }

    // Record answer
    userAnswers.push({
        questionIndex: currentQuestionIndex,
        selectedOption: selectedOptionIndex,
        correct: isCorrect,
        timeout: false
    });

    // Show correct/wrong state
    const optionItems = document.querySelectorAll('.option-item');
    optionItems.forEach((item, index) => {
        if (index === selectedOptionIndex) {
            item.classList.add(isCorrect ? 'correct' : 'wrong');
        } else if (index === correctOptionIndex) {
            item.classList.add('correct');
        }
    });

    // Disable submit button
    const submitBtn = document.querySelector('.submit-btn');
    if (submitBtn) {
        submitBtn.disabled = true;
    }

    // Move to next question after delay
    setTimeout(() => {
        moveToNextQuestion();
    }, 2000);
}

/**
 * Move to the next question
 */
function moveToNextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < currentQuestions.length) {
        // Display next question
        displayQuestion(currentQuestionIndex);
    } else {
        // End quiz
        endQuiz();
    }
}

/**
 * End the quiz and show results
 */
function endQuiz() {
    // Record end time
    quizEndTime = Date.now();

    // Calculate time taken
    const timeTaken = Math.floor((quizEndTime - quizStartTime) / 1000);

    // Store quiz results in sessionStorage
    const quizResults = {
        playerName: sessionStorage.getItem('playerName'),
        topic: sessionStorage.getItem('selectedTopic'),
        difficulty: sessionStorage.getItem('selectedDifficulty'),
        score: score,
        totalQuestions: currentQuestions.length,
        timeTaken: timeTaken,
        date: new Date().toISOString(),
        answers: userAnswers
    };

    sessionStorage.setItem('quizResults', JSON.stringify(quizResults));

    // Save to leaderboard
    saveToLeaderboard(quizResults);

    // Navigate to results page
    window.location.href = 'results.html';
}

/**
 * Save quiz results to leaderboard
 * @param {Object} results - The quiz results
 */
function saveToLeaderboard(results) {
    // Get existing leaderboard from localStorage
    const leaderboardKey = `leaderboard_${results.topic}_${results.difficulty}`;
    const existingLeaderboard = JSON.parse(localStorage.getItem(leaderboardKey) || '[]');

    // Add new entry
    const newEntry = {
        name: results.playerName,
        score: results.score,
        totalQuestions: results.totalQuestions,
        timeTaken: results.timeTaken,
        date: results.date
    };

    existingLeaderboard.push(newEntry);

    // Sort by score (descending) and time (ascending)
    existingLeaderboard.sort((a, b) => {
        if (b.score !== a.score) {
            return b.score - a.score; // Higher score first
        }
        return a.timeTaken - b.timeTaken; // Lower time first
    });

    // Keep only top 5
    const topEntries = existingLeaderboard.slice(0, 5);

    // Save back to localStorage
    localStorage.setItem(leaderboardKey, JSON.stringify(topEntries));
}

/**
 * Update the quiz header with topic and difficulty
 * @param {string} topicId - The ID of the selected topic
 * @param {string} difficulty - The selected difficulty
 */
async function updateQuizHeader(topicId, difficulty) {
    try {
        // Load topic data
        const topicsModule = await import(`../data/topics/${sessionStorage.getItem('selectedDomain')}.js`);
        const topics = topicsModule.topics;
        const topic = topics.find(t => t.id === topicId);

        if (topic) {
            // Update document title
            document.title = `${topic.name} Quiz - QuizMaster`;

            // Update quiz info
            const quizInfoElement = document.querySelector('.quiz-info h3');
            if (quizInfoElement) {
                quizInfoElement.textContent = topic.name;
            }

            // Update difficulty indicator
            const difficultyElement = document.createElement('span');
            difficultyElement.className = `difficulty-indicator ${difficulty}`;
            difficultyElement.textContent = difficulty.charAt(0).toUpperCase() + difficulty.slice(1);

            if (quizInfoElement) {
                quizInfoElement.appendChild(document.createTextNode(' - '));
                quizInfoElement.appendChild(difficultyElement);
            }
        }
    } catch (error) {
        console.error('Error updating quiz header:', error);
    }
}

/**
 * Show the name modal
 */
function showNameModal() {
    const nameModal = document.getElementById('nameModal');
    if (nameModal) {
        nameModal.classList.add('active');
        
        // Focus the name input
        const playerNameInput = document.getElementById('playerName');
        if (playerNameInput) {
            playerNameInput.focus();
        }
        
        // Play modal sound
        playSound('modal');
    }
}

/**
 * Show an error message on the page
 * @param {string} message - The error message to display
 */
function showErrorMessage(message) {
    const quizContainer = document.querySelector('.quiz-container');
    if (!quizContainer) return;

    quizContainer.innerHTML = `<div class="error-message">${message}</div>`;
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
        default:
            return; // No sound to play
    }
    
    // Play the sound
    audio.play().catch(error => {
        console.log('Audio playback prevented:', error);
    });
}

/**
 * Shuffle an array using Fisher-Yates algorithm
 * @param {Array} array - The array to shuffle
 * @returns {Array} The shuffled array
 */
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}