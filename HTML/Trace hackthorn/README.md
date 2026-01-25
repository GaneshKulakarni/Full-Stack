# QuizMaster - Interactive Quiz Web Application

## Overview

QuizMaster is a fully-featured, responsive quiz web application built with vanilla HTML, CSS, and JavaScript. It offers an engaging, elegant user experience without relying on any external libraries or frameworks.

## Features

### 🌐 Home Page – Domain Selection
- Responsive grid of 10 domain cards (Web Development, AI, Java, DBMS, OS, etc.)
- Each card has a clean icon, description, and "Explore Topics" CTA
- Smooth hover effects, click animations, and visual transitions

### 📚 Topic Page – Topic & Difficulty Selection
- After selecting a domain, shows a list of topics under that domain
- Each topic has 3 buttons for difficulty: Easy, Medium, and Hard
- Clicking any difficulty starts the quiz for that level

### ❓ Quiz Engine – Question Interface
- Displays 10–15 multiple-choice questions (MCQs) from a topic-level JSON file
- Each question is timed with a 10-second countdown using a CSS-animated progress bar
- Custom-styled options (radio buttons with visual effects)
- Automatically moves to the next question on submit or timeout
- Shows green for correct, red for wrong, gray for timeout

### 🏁 Result Page – Score & Analytics
- Shows total score (e.g., "12/15")
- Displays star rating (1–5 stars) based on performance
- Shows time taken and number of attempts
- Includes a summary view of each question with correct/wrong indicators
- Features a frosted-glass modal for result popup using backdrop-filter

### 🏆 Leaderboard – Local High Scores
- Uses localStorage to save and show Top 5 scores per topic and level
- Leaderboard entries include name, score, difficulty, time taken, and date

### 🎨 Design/UI Features
- Responsive design using CSS Flexbox and Grid
- Custom-styled radio buttons with smooth animations
- Backdrop-filter blur effects for modal popups
- Minimalist layout with modern UI (flat colors, Google Fonts)
- Light and dark mode toggle
- Smooth transitions and hover/focus effects on all buttons

### 🎵 Bonus Features
- Sound effects (with mute toggle)
- Offline support via localStorage
- Pre-loader animation while loading quizzes

## Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server required - can run locally

### Installation
1. Clone or download this repository
2. Open `index.html` in your browser

### Project Structure
```
├── index.html              # Home page with domain selection
├── topics.html            # Topics and difficulty selection
├── quiz.html              # Quiz interface
├── results.html           # Results display
├── leaderboard.html       # Leaderboard display
├── css/
│   └── style.css          # Main stylesheet
├── js/
│   ├── script.js          # Main JavaScript file
│   ├── modules/           # JavaScript modules
│   │   ├── domainRenderer.js
│   │   ├── topicRenderer.js
│   │   ├── quizRenderer.js
│   │   ├── resultsRenderer.js
│   │   ├── leaderboardRenderer.js
│   │   ├── themeManager.js
│   │   ├── eventHandlers.js
│   │   └── preloader.js
│   └── data/              # Quiz data
│       ├── domains.js     # Domain information
│       ├── topics/        # Topic information by domain
│       └── questions/     # Questions by topic and difficulty
└── assets/
    ├── sounds/            # Sound effects
    └── icons/             # Icons and images
```

## Customization

### Adding New Domains
Edit `js/data/domains.js` to add new domains to the quiz.

### Adding New Topics
Create a new file in `js/data/topics/` for each domain, following the existing format.

### Adding New Questions
Create a new file in `js/data/questions/` for each topic and difficulty level, following the existing format.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Icons provided by Font Awesome
- Fonts provided by Google Fonts
- Sound effects from various free sound libraries