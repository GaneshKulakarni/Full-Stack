# 🎯 QuizMaster Pro - Ultimate Quiz Experience

A stunning, fully responsive, and feature-rich quiz website built with vanilla HTML, CSS, and JavaScript. This modern quiz platform offers an engaging user experience with beautiful animations, real-time feedback, and comprehensive scoring system.

## ✨ Features

### 🎯 Core Quiz Features
- **15 Multiple Choice Questions** across diverse topics
- **10-second countdown timer** with animated circular progress bar
- **Immediate visual feedback** for correct/incorrect answers
- **Real-time progress tracking** with animated progress bar
- **Smooth transitions** between questions

### 🏆 Results & Scoring
- **Comprehensive results modal** with frosted glass effect
- **Star rating system** (1-5 stars) based on performance
- **Score sharing functionality** with clipboard and social sharing
- **Accuracy percentage** and time taken statistics
- **Performance-based feedback messages**

### 🏅 Leaderboard System
- **Top 5 high scores** stored in localStorage
- **Collapsible leaderboard panel** with smooth animations
- **Score, time, and date tracking**
- **Real-time updates** after each quiz completion

### 💅 Design & UX
- **Modern, mobile-first design** with responsive layout
- **Frosted glass effects** using backdrop-filter
- **Custom radio buttons** with beautiful styling
- **Smooth hover effects** and button animations
- **Google Fonts integration** (Inter font family)
- **Color-coded question states** (correct, incorrect, timeout)

### 🔊 Audio & Accessibility
- **Sound effects** for correct/incorrect answers and timeouts
- **Toggle sound on/off** functionality
- **Keyboard navigation** support (A-D keys, Enter, Space, Escape)
- **Focus outlines** and ARIA labels for accessibility
- **Screen reader friendly** interface

### 📱 Responsive Design
- **Fully responsive** on all devices (mobile, tablet, desktop)
- **CSS media queries** for optimal layout adaptation
- **Touch-friendly** interface elements
- **Optimized typography** scaling

## 🚀 Getting Started

### Prerequisites
- Modern web browser with JavaScript enabled
- No additional dependencies required

### Installation
1. Clone or download the project files
2. Open `index.html` in your web browser
3. Start quizzing! 🎉

### File Structure
```
hackthorn/
├── index.html          # Main HTML structure
├── styles.css          # Complete CSS styling
├── script.js           # JavaScript functionality
└── README.md           # Project documentation
```

## 🎮 How to Play

1. **Start Quiz**: Click the "Start Quiz" button on the welcome page
2. **Answer Questions**: Select one of the four options (A, B, C, D)
3. **Timer**: Each question has a 10-second countdown
4. **Progress**: Watch your progress through the animated progress bar
5. **Results**: View your final score, star rating, and statistics
6. **Share**: Share your score with friends or try again!

### Keyboard Controls
- **A, B, C, D** or **1, 2, 3, 4**: Select answer options
- **Enter** or **Space**: Proceed to next question (when available)
- **Escape**: Close results modal

## 🛠️ Technical Details

### Technologies Used
- **HTML5**: Semantic markup and modern structure
- **CSS3**: Advanced styling with CSS Grid, Flexbox, and animations
- **Vanilla JavaScript**: ES6+ features and modern DOM manipulation
- **LocalStorage**: Persistent leaderboard data storage

### Key Features Implementation

#### Timer Animation
```css
.timer-progress {
    stroke-dasharray: 157;
    stroke-dashoffset: 157;
    transition: stroke-dashoffset 0.1s linear;
}
```

#### Frosted Glass Effect
```css
.modal-content {
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.2);
}
```

#### Responsive Design
```css
@media (max-width: 768px) {
    .quiz-header {
        flex-direction: column;
        gap: 20px;
    }
}
```

### Browser Support
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 🎨 Customization

### Adding New Questions
Edit the `questions` array in `script.js`:

```javascript
{
    question: "Your question here?",
    options: ["Option A", "Option B", "Option C", "Option D"],
    correct: 2  // Index of correct answer (0-3)
}
```

### Changing Colors
Modify CSS custom properties in `styles.css`:

```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --success-color: #10b981;
    --error-color: #ef4444;
}
```

### Adjusting Timer
Change the timer duration in `script.js`:

```javascript
this.timeLeft = 10; // Change to desired seconds
```

## 📊 Performance Features

- **Optimized animations** using CSS transforms
- **Efficient DOM manipulation** with minimal reflows
- **Lazy loading** of audio elements
- **Smooth scrolling** and transitions
- **Memory efficient** localStorage usage

## 🔧 Future Enhancements

Potential features for future versions:
- [ ] Multiple quiz categories
- [ ] Difficulty levels
- [ ] User accounts and profiles
- [ ] Social media integration
- [ ] Offline support with Service Workers
- [ ] Progressive Web App (PWA) features
- [ ] Multiplayer quiz mode
- [ ] Custom quiz creation

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you have any questions or need support, please open an issue on the project repository.

---

**Built with ❤️ using vanilla web technologies**

*Experience the future of online quizzing with QuizMaster Pro!* 