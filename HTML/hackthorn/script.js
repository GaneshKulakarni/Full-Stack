// QuizMaster Pro - Multi-Step Quiz Platform with Gemini AI Integration

// Gemini API Configuration
const GEMINI_API_KEY = 'AIzaSyCuk6Th90Yioo5kpJZjHtTTXFcP7IJ6ouA';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

// --- Data Structure ---
const QUIZ_STRUCTURE = [
  {
    name: 'Technology',
    icon: '💻',
    class: 'tech',
    topics: [
      {
        name: 'Cyber Security',
        icon: '🛡️',
        subtopics: [
          {
            name: 'Easy',
            difficulty: 'easy',
            prompt: 'Create 5 easy cybersecurity questions for beginners. Topics: basic security concepts, passwords, HTTPS, phishing, two-factor authentication. Format: JSON array with question, options array, correct index (0-3), and explanation.'
          },
          {
            name: 'Medium',
            difficulty: 'medium',
            prompt: 'Create 5 medium cybersecurity questions. Topics: VPN, encryption, DDoS attacks, malware, vulnerabilities. Format: JSON array with question, options array, correct index (0-3), and explanation.'
          },
          {
            name: 'Hard',
            difficulty: 'hard',
            prompt: 'Create 5 hard cybersecurity questions. Topics: SQL injection, zero-day exploits, penetration testing, social engineering, man-in-the-middle attacks. Format: JSON array with question, options array, correct index (0-3), and explanation.'
          }
        ]
      },
      {
        name: 'Python',
        icon: '🐍',
        subtopics: [
          {
            name: 'Easy',
            difficulty: 'easy',
            prompt: 'Create 5 easy Python programming questions for beginners. Topics: basic syntax, print statements, comments, variables, data types. Format: JSON array with question, options array, correct index (0-3), and explanation.'
          },
          {
            name: 'Medium',
            difficulty: 'medium',
            prompt: 'Create 5 medium Python programming questions. Topics: functions, lists, loops, conditionals, file handling. Format: JSON array with question, options array, correct index (0-3), and explanation.'
          },
          {
            name: 'Hard',
            difficulty: 'hard',
            prompt: 'Create 5 hard Python programming questions. Topics: OOP, inheritance, decorators, generators, exception handling. Format: JSON array with question, options array, correct index (0-3), and explanation.'
          }
        ]
      },
      {
        name: 'Java',
        icon: '☕',
        subtopics: [
          {
            name: 'Easy',
            difficulty: 'easy',
            prompt: 'Create 5 easy Java programming questions for beginners. Topics: basic syntax, main method, print statements, classes, variables. Format: JSON array with question, options array, correct index (0-3), and explanation.'
          },
          {
            name: 'Medium',
            difficulty: 'medium',
            prompt: 'Create 5 medium Java programming questions. Topics: inheritance, polymorphism, encapsulation, interfaces, constructors. Format: JSON array with question, options array, correct index (0-3), and explanation.'
          },
          {
            name: 'Hard',
            difficulty: 'hard',
            prompt: 'Create 5 hard Java programming questions. Topics: multithreading, garbage collection, reflection, annotations, lambda expressions. Format: JSON array with question, options array, correct index (0-3), and explanation.'
          }
        ]
      }
    ]
  },
  {
    name: 'Science',
    icon: '🔬',
    class: 'science',
    topics: [
      {
        name: 'Physics',
        icon: '⚡',
        subtopics: [
          {
            name: 'Easy',
            difficulty: 'easy',
            prompt: 'Create 5 easy physics questions for beginners. Topics: gravity, force, energy, mass, velocity. Format: JSON array with question, options array, correct index (0-3), and explanation.'
          },
          {
            name: 'Medium',
            difficulty: 'medium',
            prompt: 'Create 5 medium physics questions. Topics: acceleration, momentum, kinetic energy, potential energy, work. Format: JSON array with question, options array, correct index (0-3), and explanation.'
          },
          {
            name: 'Hard',
            difficulty: 'hard',
            prompt: 'Create 5 hard physics questions. Topics: quantum mechanics, relativity, entropy, black holes, dark matter. Format: JSON array with question, options array, correct index (0-3), and explanation.'
          }
        ]
      }
    ]
  },
  {
    name: 'History',
    icon: '📚',
    class: 'history',
    topics: [
      {
        name: 'Ancient Civilizations',
        icon: '🏛️',
        subtopics: [
          {
            name: 'Easy',
            difficulty: 'easy',
            prompt: 'Create 5 easy ancient civilizations questions for beginners. Topics: Egyptian pyramids, Roman Empire, Alexander the Great, Egyptian religion, Chinese inventions. Format: JSON array with question, options array, correct index (0-3), and explanation.'
          },
          {
            name: 'Medium',
            difficulty: 'medium',
            prompt: 'Create 5 medium ancient civilizations questions. Topics: Pax Romana, Cleopatra, Silk Road, Colosseum, Code of Hammurabi. Format: JSON array with question, options array, correct index (0-3), and explanation.'
          },
          {
            name: 'Hard',
            difficulty: 'hard',
            prompt: 'Create 5 hard ancient civilizations questions. Topics: Byzantine Empire, Magna Carta, Black Death, Renaissance, Age of Exploration. Format: JSON array with question, options array, correct index (0-3), and explanation.'
          }
        ]
      }
    ]
  },
  {
    name: 'Arts',
    icon: '🎨',
    class: 'arts',
    topics: [
      {
        name: 'Famous Painters',
        icon: '🖼️',
        subtopics: [
          {
            name: 'Easy',
            difficulty: 'easy',
            prompt: 'Create 5 easy famous painters questions for beginners. Topics: Leonardo da Vinci, Vincent van Gogh, Mona Lisa, impressionism, cubism. Format: JSON array with question, options array, correct index (0-3), and explanation.'
          },
          {
            name: 'Medium',
            difficulty: 'medium',
            prompt: 'Create 5 medium famous painters questions. Topics: Pablo Picasso, Renaissance, Edvard Munch, surrealism, Salvador Dali. Format: JSON array with question, options array, correct index (0-3), and explanation.'
          },
          {
            name: 'Hard',
            difficulty: 'hard',
            prompt: 'Create 5 hard famous painters questions. Topics: Sistine Chapel, oil vs watercolor, chiaroscuro, The Last Supper, abstract vs realistic art. Format: JSON array with question, options array, correct index (0-3), and explanation.'
          }
        ]
      }
    ]
  }
];

// --- State ---
let selectedDomain = null;
let selectedTopic = null;
let selectedDifficulty = null;
let selectedQuestionCount = 10; // Default
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let timer = null;
let timeLeft = 7; // Reduced from 10 to 7 seconds for faster pace
let quizStartTime = null;
let quizEndTime = null;
let soundEnabled = true;
let answered = false;
let incorrectAnswers = []; // Store incorrect answers for learning tips
let questionCache = new Map(); // Cache for generated questions to avoid repetition
let cacheHits = 0; // Track cache usage

// Cache cleanup function
function cleanupCache() {
  const maxCacheSize = 50; // Maximum number of cached question sets
  if (questionCache.size > maxCacheSize) {
    const entries = Array.from(questionCache.entries());
    // Remove oldest entries
    entries.slice(0, questionCache.size - maxCacheSize).forEach(([key]) => {
      questionCache.delete(key);
    });
  }
}

// --- Page Elements ---
const landingPage = document.getElementById('landingPage');
const domainPage = document.getElementById('domainPage');
const topicPage = document.getElementById('topicPage');
const difficultyPage = document.getElementById('difficultyPage');
const quizPage = document.getElementById('quizPage');

const startBtn = document.getElementById('startBtn');
const backToLanding = document.getElementById('backToLanding');
const backToDomains = document.getElementById('backToDomains');
const backToTopics = document.getElementById('backToTopics');

const domainsGrid = document.getElementById('domainsGrid');
const topicsGrid = document.getElementById('topicsGrid');
const difficultyGrid = document.getElementById('difficultyGrid');

const domainTitle = document.getElementById('domainTitle');
const topicTitle = document.getElementById('topicTitle');

// Quiz elements
const currentQuestionEl = document.getElementById('currentQuestion');
const progressFill = document.getElementById('progressFill');
const timerText = document.getElementById('timerText');
const timerProgress = document.querySelector('.timer-progress');
const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const nextBtn = document.getElementById('nextBtn');

// Results modal elements
const resultsModal = document.getElementById('resultsModal');
const finalScore = document.getElementById('finalScore');
const scoreText = document.getElementById('scoreText');
const starRating = document.getElementById('starRating');
const accuracyPercent = document.getElementById('accuracyPercent');
const timeTaken = document.getElementById('timeTaken');
const shareBtn = document.getElementById('shareBtn');
const retryBtn = document.getElementById('retryBtn');
const closeModal = document.getElementById('closeModal');
const homeBtn = document.getElementById('homeBtn');

// Leaderboard elements
const leaderboardPanel = document.getElementById('leaderboardPanel');
const leaderboardContent = document.getElementById('leaderboardContent');
const toggleLeaderboard = document.getElementById('toggleLeaderboard');

// Audio elements
const correctSound = document.getElementById('correctSound');
const incorrectSound = document.getElementById('incorrectSound');
const timeoutSound = document.getElementById('timeoutSound');

// --- Gemini API Functions ---
async function generateQuestions(prompt, count) {
  try {
    // Create a unique cache key with timestamp and random component
    const timestamp = Date.now();
    const randomComponent = Math.random().toString(36).substring(7);
    const cacheKey = `${selectedTopic.name}_${selectedDifficulty.difficulty}_${count}_${timestamp}_${randomComponent}`;
    
    // Clean up cache if it's getting too large
    cleanupCache();
    
    // Enhanced prompt for better question generation
    const enhancedPrompt = `${prompt} 
    
    IMPORTANT REQUIREMENTS:
    - Generate exactly ${count} unique questions
    - Each question must be completely different from others
    - Cover various aspects and subtopics of the subject
    - Include practical, theoretical, and application-based questions
    - Ensure all options are plausible but only one is correct
    - Provide clear, educational explanations
    - Format as valid JSON array with: question, options array, correct index (0-3), explanation
    
    Make questions engaging and educational. Avoid repetitive or similar questions.
    
    TIMESTAMP: ${timestamp} - This ensures uniqueness.`;
    
    // Set a faster timeout for better user experience
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000); // 15 second timeout
    
    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: enhancedPrompt
          }]
        }]
      }),
      signal: controller.signal
    });

    clearTimeout(timeoutId);
    const data = await response.json();
    
    if (data.candidates && data.candidates[0] && data.candidates[0].content) {
      const text = data.candidates[0].content.parts[0].text;
      
      // Try to extract JSON from the response
      const jsonMatch = text.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        const questions = JSON.parse(jsonMatch[0]);
        const validQuestions = questions.filter(q => 
          q.question && 
          q.options && 
          q.options.length === 4 && 
          typeof q.correct === 'number' && 
          q.correct >= 0 && 
          q.correct <= 3
        );
        
        if (validQuestions.length >= count) {
          // Cache the questions with timestamp
          questionCache.set(cacheKey, {
            questions: validQuestions,
            timestamp: timestamp
          });
          return validQuestions.slice(0, count);
        }
      }
    }
    
    throw new Error('Failed to parse questions from API response');
  } catch (error) {
    console.error('Error generating questions:', error);
    // Fallback to static questions if API fails
    return getFallbackQuestions(selectedTopic.name, selectedDifficulty.difficulty, count);
  }
}

function getFallbackQuestions(topic, difficulty, count) {
  // Comprehensive fallback questions for all topics and difficulties
  const fallbackQuestions = {
    'Cyber Security': {
      easy: [
        {
          question: "What is a firewall?",
          options: ["A physical wall", "Software that blocks unauthorized access", "A type of virus", "A computer brand"],
          correct: 1,
          explanation: "A firewall is software that monitors and controls incoming and outgoing network traffic based on predetermined security rules."
        },
        {
          question: "What does HTTPS stand for?",
          options: ["Hyper Text Transfer Protocol Secure", "High Tech Transfer Protocol", "Home Transfer Protocol", "Hyper Transfer Protocol"],
          correct: 0,
          explanation: "HTTPS (Hyper Text Transfer Protocol Secure) is the secure version of HTTP that encrypts data between your browser and the website."
        },
        {
          question: "What is a strong password?",
          options: ["123456", "password", "MyName123!", "qwerty"],
          correct: 2,
          explanation: "A strong password should include uppercase and lowercase letters, numbers, and special characters."
        },
        {
          question: "What is phishing?",
          options: ["A type of fish", "Fake emails to steal information", "A computer game", "A type of virus"],
          correct: 1,
          explanation: "Phishing is a cyber attack where attackers pretend to be legitimate entities to steal sensitive information."
        },
        {
          question: "What is two-factor authentication?",
          options: ["Two passwords", "Two usernames", "Password plus another verification", "Two email addresses"],
          correct: 2,
          explanation: "Two-factor authentication requires two different forms of verification to access an account."
        },
        {
          question: "What is malware?",
          options: ["Good software", "Malicious software", "Operating system", "Web browser"],
          correct: 1,
          explanation: "Malware is any software designed to harm or exploit computer systems."
        },
        {
          question: "What is encryption?",
          options: ["Making text smaller", "Converting text to code", "Deleting files", "Copying files"],
          correct: 1,
          explanation: "Encryption converts readable data into an unreadable format to protect it."
        },
        {
          question: "What is a virus?",
          options: ["A disease", "Malicious code that spreads", "A type of software", "A computer part"],
          correct: 1,
          explanation: "A computer virus is malicious code that can replicate itself and spread to other computers."
        },
        {
          question: "What is a backup?",
          options: ["A copy of data", "A type of virus", "A security tool", "A network device"],
          correct: 0,
          explanation: "A backup is a copy of important data stored separately for recovery purposes."
        },
        {
          question: "What is a password manager?",
          options: ["A person who remembers passwords", "Software that stores passwords securely", "A type of virus", "A security device"],
          correct: 1,
          explanation: "A password manager is software that securely stores and manages your passwords."
        }
      ],
      medium: [
        {
          question: "What is a VPN used for?",
          options: ["Playing games", "Securing internet connection", "Watching videos", "Downloading files"],
          correct: 1,
          explanation: "A VPN (Virtual Private Network) creates a secure, encrypted connection over the internet."
        },
        {
          question: "What is a DDoS attack?",
          options: ["Data attack", "Denial of service attack", "Direct attack", "Digital attack"],
          correct: 1,
          explanation: "A DDoS attack floods a server with traffic to make it unavailable to users."
        },
        {
          question: "What is a vulnerability?",
          options: ["A strength", "A weakness in security", "A type of virus", "A firewall"],
          correct: 1,
          explanation: "A vulnerability is a weakness in a system that can be exploited by attackers."
        },
        {
          question: "What is penetration testing?",
          options: ["Breaking into systems legally", "Installing software", "Updating systems", "Backing up data"],
          correct: 0,
          explanation: "Penetration testing is authorized testing of computer systems to find security vulnerabilities."
        },
        {
          question: "What is social engineering?",
          options: ["Computer engineering", "Manipulating people", "Software engineering", "Network engineering"],
          correct: 1,
          explanation: "Social engineering manipulates people into revealing confidential information."
        },
        {
          question: "What is a man-in-the-middle attack?",
          options: ["Direct attack", "Intercepting communication", "Password attack", "Virus attack"],
          correct: 1,
          explanation: "A man-in-the-middle attack intercepts communication between two parties."
        },
        {
          question: "What is a zero-day exploit?",
          options: ["Old vulnerability", "Unknown vulnerability", "Fixed vulnerability", "Minor vulnerability"],
          correct: 1,
          explanation: "A zero-day exploit targets a vulnerability that is unknown to the software vendor."
        },
        {
          question: "What is a botnet?",
          options: ["A type of robot", "Network of infected computers", "A security tool", "A virus"],
          correct: 1,
          explanation: "A botnet is a network of computers infected with malware controlled by attackers."
        },
        {
          question: "What is ransomware?",
          options: ["Software that encrypts files", "Anti-virus software", "Firewall", "VPN"],
          correct: 0,
          explanation: "Ransomware encrypts files and demands payment to restore access."
        },
        {
          question: "What is a honeypot?",
          options: ["A sweet treat", "A decoy system", "A type of virus", "A security tool"],
          correct: 1,
          explanation: "A honeypot is a decoy system designed to attract and study cyber attacks."
        }
      ],
      hard: [
        {
          question: "What is SQL injection?",
          options: ["Database attack", "Network attack", "Email attack", "Password attack"],
          correct: 0,
          explanation: "SQL injection is a code injection technique that exploits database vulnerabilities."
        },
        {
          question: "What is cross-site scripting (XSS)?",
          options: ["Database attack", "Client-side attack", "Network attack", "Server attack"],
          correct: 1,
          explanation: "XSS injects malicious scripts into websites viewed by other users."
        },
        {
          question: "What is a buffer overflow?",
          options: ["Memory attack", "Network attack", "Database attack", "Email attack"],
          correct: 0,
          explanation: "Buffer overflow occurs when a program writes data beyond allocated memory boundaries."
        },
        {
          question: "What is a rootkit?",
          options: ["A type of virus", "Malware that hides itself", "A security tool", "A firewall"],
          correct: 1,
          explanation: "A rootkit is malware designed to hide its presence from detection."
        },
        {
          question: "What is a keylogger?",
          options: ["A type of virus", "Hardware or software that records keystrokes", "A security tool", "A firewall"],
          correct: 1,
          explanation: "A keylogger records every keystroke made on a computer."
        },
        {
          question: "What is a trojan horse?",
          options: ["A type of virus", "Malware disguised as legitimate software", "A security tool", "A firewall"],
          correct: 1,
          explanation: "A trojan horse is malware disguised as legitimate software."
        },
        {
          question: "What is a worm?",
          options: ["A type of virus", "Self-replicating malware", "A security tool", "A firewall"],
          correct: 1,
          explanation: "A worm is self-replicating malware that spreads without user interaction."
        },
        {
          question: "What is a backdoor?",
          options: ["A physical door", "Secret access method", "A security tool", "A firewall"],
          correct: 1,
          explanation: "A backdoor is a secret method of bypassing security controls."
        },
        {
          question: "What is a logic bomb?",
          options: ["A physical bomb", "Malware triggered by specific conditions", "A security tool", "A virus"],
          correct: 1,
          explanation: "A logic bomb is malware that activates when specific conditions are met."
        },
        {
          question: "What is a polymorphic virus?",
          options: ["A type of virus", "Virus that changes its code", "A security tool", "A firewall"],
          correct: 1,
          explanation: "A polymorphic virus changes its code to avoid detection."
        }
      ]
    },
    'Python': {
      easy: [
        {
          question: "What is Python?",
          options: ["A snake", "A programming language", "A game", "A website"],
          correct: 1,
          explanation: "Python is a high-level, interpreted programming language known for its simplicity."
        },
        {
          question: "How do you print 'Hello World' in Python?",
          options: ["print('Hello World')", "echo 'Hello World'", "console.log('Hello World')", "printf('Hello World')"],
          correct: 0,
          explanation: "In Python, you use the print() function to output text to the console."
        },
        {
          question: "What symbol is used for comments in Python?",
          options: ["//", "/*", "#", "--"],
          correct: 2,
          explanation: "The # symbol is used for single-line comments in Python."
        },
        {
          question: "What is a variable?",
          options: ["A container for data", "A function", "A loop", "A condition"],
          correct: 0,
          explanation: "A variable is a named container that stores data values."
        },
        {
          question: "What is the correct way to create a variable?",
          options: ["var x = 5", "x = 5", "let x = 5", "const x = 5"],
          correct: 1,
          explanation: "In Python, you simply assign a value to create a variable."
        },
        {
          question: "What is a string?",
          options: ["A number", "Text data", "A list", "A function"],
          correct: 1,
          explanation: "A string is a sequence of characters, typically used for text data."
        },
        {
          question: "What is an integer?",
          options: ["A whole number", "A decimal number", "Text data", "A list"],
          correct: 0,
          explanation: "An integer is a whole number without decimal points."
        },
        {
          question: "What is a float?",
          options: ["A whole number", "A decimal number", "Text data", "A list"],
          correct: 1,
          explanation: "A float is a number with decimal points."
        },
        {
          question: "What is a boolean?",
          options: ["True/False value", "A number", "Text data", "A list"],
          correct: 0,
          explanation: "A boolean represents True or False values."
        },
        {
          question: "What is type() used for?",
          options: ["Creating variables", "Checking data type", "Printing text", "Creating functions"],
          correct: 1,
          explanation: "The type() function returns the data type of a value."
        }
      ],
      medium: [
        {
          question: "What is a function in Python?",
          options: ["A variable", "A reusable block of code", "A loop", "A condition"],
          correct: 1,
          explanation: "A function is a reusable block of code that performs a specific task."
        },
        {
          question: "How do you define a function?",
          options: ["function myFunction():", "def myFunction():", "func myFunction():", "define myFunction():"],
          correct: 1,
          explanation: "In Python, you use the 'def' keyword to define a function."
        },
        {
          question: "What is a list in Python?",
          options: ["A single value", "A collection of values", "A function", "A variable"],
          correct: 1,
          explanation: "A list is a collection of items stored in a single variable."
        },
        {
          question: "How do you add an item to a list?",
          options: ["list.add(item)", "list.append(item)", "list.insert(item)", "list.push(item)"],
          correct: 1,
          explanation: "The append() method adds an item to the end of a list."
        },
        {
          question: "What is a loop?",
          options: ["A condition", "Repeating code", "A function", "A variable"],
          correct: 1,
          explanation: "A loop repeats a block of code multiple times."
        },
        {
          question: "What is a dictionary?",
          options: ["A list", "Key-value pairs", "A function", "A variable"],
          correct: 1,
          explanation: "A dictionary stores data as key-value pairs."
        },
        {
          question: "What is a tuple?",
          options: ["A list", "An immutable list", "A function", "A variable"],
          correct: 1,
          explanation: "A tuple is an immutable (unchangeable) collection of items."
        },
        {
          question: "What is a module?",
          options: ["A file with Python code", "A function", "A variable", "A loop"],
          correct: 0,
          explanation: "A module is a file containing Python code that can be imported."
        },
        {
          question: "What is an exception?",
          options: ["A function", "An error that occurs during execution", "A variable", "A loop"],
          correct: 1,
          explanation: "An exception is an error that occurs during program execution."
        },
        {
          question: "What is a class?",
          options: ["A function", "A blueprint for objects", "A variable", "A loop"],
          correct: 1,
          explanation: "A class is a blueprint for creating objects with properties and methods."
        }
      ],
      hard: [
        {
          question: "What is object-oriented programming?",
          options: ["Using objects to organize code", "Using loops", "Using functions", "Using variables"],
          correct: 0,
          explanation: "OOP organizes code into objects that contain data and code."
        },
        {
          question: "What is inheritance?",
          options: ["Copying code", "Reusing code from parent class", "Deleting code", "Moving code"],
          correct: 1,
          explanation: "Inheritance allows a class to inherit properties and methods from another class."
        },
        {
          question: "What is a decorator?",
          options: ["A function that modifies another function", "A variable", "A loop", "A condition"],
          correct: 0,
          explanation: "A decorator is a function that modifies the behavior of another function."
        },
        {
          question: "What is a generator?",
          options: ["A function that yields values", "A variable", "A loop", "A condition"],
          correct: 0,
          explanation: "A generator is a function that yields values one at a time."
        },
        {
          question: "What is exception handling?",
          options: ["Managing errors", "Creating functions", "Using loops", "Defining variables"],
          correct: 0,
          explanation: "Exception handling manages and responds to errors during execution."
        },
        {
          question: "What is a lambda function?",
          options: ["Anonymous function", "Named function", "Variable", "Loop"],
          correct: 0,
          explanation: "A lambda function is a small anonymous function defined with the lambda keyword."
        },
        {
          question: "What is a context manager?",
          options: ["A function", "Resource management", "A variable", "A loop"],
          correct: 1,
          explanation: "A context manager manages resources using 'with' statements."
        },
        {
          question: "What is a metaclass?",
          options: ["A class", "A class that creates classes", "A function", "A variable"],
          correct: 1,
          explanation: "A metaclass is a class that creates other classes."
        },
        {
          question: "What is a descriptor?",
          options: ["A function", "Object attribute access", "A variable", "A loop"],
          correct: 1,
          explanation: "A descriptor controls how attributes are accessed, modified, or deleted."
        },
        {
          question: "What is a coroutine?",
          options: ["A function", "Asynchronous function", "A variable", "A loop"],
          correct: 1,
          explanation: "A coroutine is a function that can pause and resume execution."
        }
      ]
    },
    'Java': {
      easy: [
        {
          question: "What is Java?",
          options: ["A coffee", "A programming language", "A game", "A website"],
          correct: 1,
          explanation: "Java is a high-level, object-oriented programming language."
        },
        {
          question: "What is the main method in Java?",
          options: ["Entry point of program", "A variable", "A function", "A loop"],
          correct: 0,
          explanation: "The main method is the entry point where program execution begins."
        },
        {
          question: "How do you print in Java?",
          options: ["print()", "System.out.println()", "console.log()", "printf()"],
          correct: 1,
          explanation: "System.out.println() is used to print text to the console in Java."
        },
        {
          question: "What is a class in Java?",
          options: ["A function", "A blueprint for objects", "A variable", "A loop"],
          correct: 1,
          explanation: "A class is a blueprint for creating objects with properties and methods."
        },
        {
          question: "What is a variable?",
          options: ["A container for data", "A function", "A loop", "A condition"],
          correct: 0,
          explanation: "A variable is a named container that stores data values."
        },
        {
          question: "What is a method?",
          options: ["A variable", "A function in a class", "A loop", "A condition"],
          correct: 1,
          explanation: "A method is a function that belongs to a class."
        },
        {
          question: "What is a constructor?",
          options: ["A special method", "A variable", "A loop", "A condition"],
          correct: 0,
          explanation: "A constructor is a special method that initializes objects."
        },
        {
          question: "What is a package?",
          options: ["A folder", "A namespace for classes", "A function", "A variable"],
          correct: 1,
          explanation: "A package is a namespace that organizes related classes."
        },
        {
          question: "What is an import statement?",
          options: ["A variable", "Bringing classes into scope", "A function", "A loop"],
          correct: 1,
          explanation: "An import statement brings classes from other packages into scope."
        },
        {
          question: "What is a comment?",
          options: ["Code that runs", "Text ignored by compiler", "A variable", "A function"],
          correct: 1,
          explanation: "Comments are text that explains code but is ignored by the compiler."
        }
      ],
      medium: [
        {
          question: "What is inheritance in Java?",
          options: ["Copying code", "Reusing code from parent class", "Deleting code", "Moving code"],
          correct: 1,
          explanation: "Inheritance allows a class to inherit properties and methods from another class."
        },
        {
          question: "What is polymorphism?",
          options: ["Many forms", "One form", "No forms", "Single form"],
          correct: 0,
          explanation: "Polymorphism allows objects to take many forms and behave differently."
        },
        {
          question: "What is encapsulation?",
          options: ["Wrapping data and methods", "Unwrapping data", "Deleting data", "Moving data"],
          correct: 0,
          explanation: "Encapsulation bundles data and methods that operate on that data."
        },
        {
          question: "What is an interface?",
          options: ["A contract", "A class", "A variable", "A function"],
          correct: 0,
          explanation: "An interface defines a contract that implementing classes must follow."
        },
        {
          question: "What is an abstract class?",
          options: ["A complete class", "A class that cannot be instantiated", "A variable", "A function"],
          correct: 1,
          explanation: "An abstract class cannot be instantiated and may contain abstract methods."
        },
        {
          question: "What is a static method?",
          options: ["A method that belongs to class", "A method that belongs to object", "A variable", "A function"],
          correct: 0,
          explanation: "A static method belongs to the class rather than an instance of the class."
        },
        {
          question: "What is a final keyword?",
          options: ["A variable", "Prevents modification", "A function", "A loop"],
          correct: 1,
          explanation: "The final keyword prevents classes, methods, or variables from being modified."
        },
        {
          question: "What is a try-catch block?",
          options: ["A loop", "Exception handling", "A variable", "A function"],
          correct: 1,
          explanation: "A try-catch block handles exceptions that may occur during execution."
        },
        {
          question: "What is a thread?",
          options: ["A string", "A lightweight process", "A variable", "A function"],
          correct: 1,
          explanation: "A thread is a lightweight process that can run concurrently with other threads."
        },
        {
          question: "What is a collection?",
          options: ["A single object", "A group of objects", "A variable", "A function"],
          correct: 1,
          explanation: "A collection is a group of objects stored in a single unit."
        }
      ],
      hard: [
        {
          question: "What is multithreading?",
          options: ["Multiple threads", "Single thread", "No threads", "One thread"],
          correct: 0,
          explanation: "Multithreading allows multiple threads to execute concurrently."
        },
        {
          question: "What is garbage collection?",
          options: ["Automatic memory management", "Manual memory management", "No memory management", "Memory deletion"],
          correct: 0,
          explanation: "Garbage collection automatically frees memory that is no longer in use."
        },
        {
          question: "What is reflection?",
          options: ["Examining code at runtime", "Looking in mirror", "Writing code", "Reading code"],
          correct: 0,
          explanation: "Reflection allows examining and modifying code structure at runtime."
        },
        {
          question: "What is an annotation?",
          options: ["Metadata about code", "A comment", "A variable", "A function"],
          correct: 0,
          explanation: "An annotation provides metadata about code elements."
        },
        {
          question: "What is a lambda expression?",
          options: ["Anonymous function", "Named function", "Variable", "Loop"],
          correct: 0,
          explanation: "A lambda expression is a concise way to write anonymous functions."
        },
        {
          question: "What is a stream?",
          options: ["A river", "Sequence of elements", "A variable", "A function"],
          correct: 1,
          explanation: "A stream is a sequence of elements that supports functional operations."
        },
        {
          question: "What is a concurrent collection?",
          options: ["A collection", "Thread-safe collection", "A variable", "A function"],
          correct: 1,
          explanation: "A concurrent collection is designed for use in multi-threaded environments."
        },
        {
          question: "What is a volatile keyword?",
          options: ["A variable", "Ensures visibility across threads", "A function", "A loop"],
          correct: 1,
          explanation: "The volatile keyword ensures that changes to a variable are visible to all threads."
        },
        {
          question: "What is a synchronized block?",
          options: ["A loop", "Thread synchronization", "A variable", "A function"],
          correct: 1,
          explanation: "A synchronized block ensures that only one thread can execute it at a time."
        },
        {
          question: "What is a deadlock?",
          options: ["A lock", "Threads waiting for each other", "A variable", "A function"],
          correct: 1,
          explanation: "A deadlock occurs when two or more threads are waiting for each other."
        }
      ]
    }
  };

  const questions = fallbackQuestions[topic]?.[difficulty] || [];
  
  // If we don't have enough questions, create variations with different wording
  if (questions.length < count) {
    const variations = [];
    const variationTemplates = [
      "Regarding {topic}, {question}",
      "In the context of {topic}, {question}",
      "When studying {topic}, {question}",
      "For {topic} knowledge, {question}",
      "About {topic}, {question}"
    ];
    
    for (let i = 0; i < count; i++) {
      const originalQuestion = questions[i % questions.length];
      const template = variationTemplates[i % variationTemplates.length];
      const topicName = topic.toLowerCase();
      
      variations.push({
        ...originalQuestion,
        question: template.replace('{topic}', topicName).replace('{question}', originalQuestion.question),
        explanation: `${originalQuestion.explanation} This question helps reinforce your understanding of ${topicName}.`
      });
    }
    return variations;
  }
  
  return questions.slice(0, count);
}

// --- Navigation Functions ---
function showPage(page) {
  [landingPage, domainPage, topicPage, difficultyPage, quizPage].forEach(p => p.classList.remove('active'));
  page.classList.add('active');
}

// --- Landing Page ---
startBtn.onclick = () => {
  showPage(domainPage);
  renderDomains();
};

// --- Domain Selection ---
function renderDomains() {
  domainsGrid.innerHTML = '';
  QUIZ_STRUCTURE.forEach((domain, i) => {
    const card = document.createElement('div');
    card.className = `domain-card ${domain.class}`;
    card.tabIndex = 0;
    card.innerHTML = `
      <div class="domain-icon">${domain.icon}</div>
      <h3>${domain.name}</h3>
      <p>${domain.topics.length} Topics</p>
      <div class="domain-stats">
        <div class="stat">
          <span class="stat-number">${domain.topics.length}</span>
          <span class="stat-label">Topics</span>
        </div>
        <div class="stat">
          <span class="stat-number">${domain.topics.reduce((acc, topic) => acc + topic.subtopics.length, 0)}</span>
          <span class="stat-label">Quizzes</span>
        </div>
      </div>
    `;
    card.onclick = () => {
      selectedDomain = domain;
      domainTitle.textContent = domain.name;
      showPage(topicPage);
      renderTopics();
    };
    domainsGrid.appendChild(card);
  });
}

backToLanding.onclick = () => {
  showPage(landingPage);
};

// --- Topic Selection ---
function renderTopics() {
  topicsGrid.innerHTML = '';
  selectedDomain.topics.forEach((topic, i) => {
    const card = document.createElement('div');
    card.className = 'topic-card';
    card.tabIndex = 0;
    card.innerHTML = `
      <div class="topic-icon">${topic.icon}</div>
      <h3>${topic.name}</h3>
      <p>${topic.subtopics.length} difficulty levels</p>
      <div class="topic-difficulty">
        <span class="difficulty-dot easy"></span>
        <span class="difficulty-dot medium"></span>
        <span class="difficulty-dot hard"></span>
      </div>
    `;
    card.onclick = () => {
      selectedTopic = topic;
      topicTitle.textContent = topic.name;
      showPage(difficultyPage);
      renderDifficulties();
    };
    topicsGrid.appendChild(card);
  });
}

backToDomains.onclick = () => {
  showPage(domainPage);
};

// --- Difficulty Selection ---
function renderDifficulties() {
  difficultyGrid.innerHTML = '';
  selectedTopic.subtopics.forEach((sub, i) => {
    const card = document.createElement('div');
    card.className = `difficulty-card ${sub.difficulty}`;
    card.tabIndex = 0;
    card.innerHTML = `
      <div class="difficulty-icon">${sub.difficulty === 'easy' ? '🟢' : sub.difficulty === 'medium' ? '🟠' : '🔴'}</div>
      <h3>${sub.name}</h3>
      <p>Dynamic questions generated by AI</p>
      <div class="difficulty-stats">
        <div class="difficulty-stat">
          <span class="difficulty-stat-number">10-20</span>
          <span class="difficulty-stat-label">Questions</span>
        </div>
        <div class="difficulty-stat">
          <span class="difficulty-stat-number">10s</span>
          <span class="difficulty-stat-label">Per Question</span>
        </div>
      </div>
    `;
    card.onclick = () => {
      selectedDifficulty = sub;
      showQuestionCountSelection();
    };
    difficultyGrid.appendChild(card);
  });
}

// --- Question Count Selection ---
function showQuestionCountSelection() {
  // Create modal for question count selection
  const modal = document.createElement('div');
  modal.className = 'modal-overlay active';
  modal.innerHTML = `
    <div class="modal-content">
      <div class="modal-header">
        <h2>📝 Select Number of Questions</h2>
        <button class="close-btn" onclick="this.closest('.modal-overlay').remove()">×</button>
      </div>
      <div class="results-content">
        <p style="text-align: center; margin-bottom: 30px; color: #6b7280;">
          Choose how many questions you want to attempt for ${selectedTopic.name} - ${selectedDifficulty.name}
        </p>
        <div class="question-count-options">
          <button class="question-count-btn" data-count="10">
            <span class="count-number">10</span>
            <span class="count-label">Quick Quiz</span>
            <span class="count-time">~2 minutes</span>
          </button>
          <button class="question-count-btn" data-count="15">
            <span class="count-number">15</span>
            <span class="count-label">Standard Quiz</span>
            <span class="count-time">~3 minutes</span>
          </button>
          <button class="question-count-btn" data-count="20">
            <span class="count-number">20</span>
            <span class="count-label">Extended Quiz</span>
            <span class="count-time">~4 minutes</span>
          </button>
        </div>
        <div style="text-align: center; margin-top: 20px;">
          <button class="btn btn-secondary" onclick="this.closest('.modal-overlay').remove()">
            ← Back to Difficulty
          </button>
        </div>
      </div>
    </div>
  `;

  // Add event listeners for question count buttons
  modal.querySelectorAll('.question-count-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedQuestionCount = parseInt(btn.dataset.count);
      modal.remove();
      startQuizWithAI();
    });
  });

  document.body.appendChild(modal);
}

backToTopics.onclick = () => {
  showPage(topicPage);
};

// --- Quiz Functions ---
async function startQuizWithAI() {
  // Show loading state with faster animation
  const loadingModal = document.createElement('div');
  loadingModal.className = 'modal-overlay active';
  loadingModal.innerHTML = `
    <div class="modal-content">
      <div class="results-content" style="text-align: center; padding: 40px;">
        <div class="loading-spinner" style="animation-duration: 0.8s;"></div>
        <h3 style="margin: 20px 0;">⚡ Generating Questions...</h3>
        <p style="color: #6b7280;">Creating ${selectedQuestionCount} unique questions for you using AI</p>
        <div style="margin-top: 20px; font-size: 14px; color: #9ca3af;">This should take 5-10 seconds...</div>
        <button id="fastStartBtn" style="margin-top: 15px; padding: 8px 16px; background: #667eea; color: white; border: none; border-radius: 6px; cursor: pointer; font-size: 14px;">
          ⚡ Start Fast (Use Fallback Questions)
        </button>
      </div>
    </div>
  `;
  document.body.appendChild(loadingModal);

  // Add fast start button functionality
  const fastStartBtn = loadingModal.querySelector('#fastStartBtn');
  fastStartBtn.addEventListener('click', () => {
    loadingModal.remove();
    startQuizWithFallback();
  });

  try {
    // Generate questions using Gemini API with timestamp to ensure uniqueness
    const timestamp = Date.now();
    const uniquePrompt = `${selectedDifficulty.prompt} (Generated at ${timestamp})`;
    currentQuestions = await generateQuestions(uniquePrompt, selectedQuestionCount);
    
    // Multiple layers of shuffling for maximum randomness
    currentQuestions = shuffleArray(currentQuestions);
    
    // Shuffle options within each question
    currentQuestions.forEach(question => {
      const originalCorrect = question.correct;
      const shuffledOptions = shuffleArray([...question.options]);
      const newCorrectIndex = shuffledOptions.indexOf(question.options[originalCorrect]);
      
      question.options = shuffledOptions;
      question.correct = newCorrectIndex;
    });
    
    // Shuffle questions again after option shuffling
    currentQuestions = shuffleArray(currentQuestions);
    
    loadingModal.remove();
    startQuiz();
  } catch (error) {
    console.error('Error starting quiz:', error);
    loadingModal.remove();
    startQuizWithFallback();
  }
}

function startQuizWithFallback() {
  // Use fallback questions immediately for faster start
  currentQuestions = getFallbackQuestions(selectedTopic.name, selectedDifficulty.difficulty, selectedQuestionCount);
  
  // Shuffle questions and options
  currentQuestions = shuffleArray(currentQuestions);
  
  // Shuffle options within each question
  currentQuestions.forEach(question => {
    const originalCorrect = question.correct;
    const shuffledOptions = shuffleArray([...question.options]);
    const newCorrectIndex = shuffledOptions.indexOf(question.options[originalCorrect]);
    
    question.options = shuffledOptions;
    question.correct = newCorrectIndex;
  });
  
  // Shuffle questions again
  currentQuestions = shuffleArray(currentQuestions);
  
  startQuiz();
}

function shuffleArray(array) {
  const shuffled = [...array];
  // Fisher-Yates shuffle algorithm with additional randomness
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  
  // Additional shuffle pass for extra randomness
  for (let i = 0; i < shuffled.length; i++) {
    const j = Math.floor(Math.random() * shuffled.length);
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  
  return shuffled;
}

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  incorrectAnswers = [];
  quizStartTime = Date.now();
  answered = false;
  
  // Update breadcrumb
  document.getElementById('currentDomain').textContent = selectedDomain.name;
  document.getElementById('currentTopic').textContent = selectedTopic.name;
  document.getElementById('currentDifficulty').textContent = selectedDifficulty.name;
  
  showPage(quizPage);
  loadQuestion();
  startTimer();
}

function loadQuestion() {
  const question = currentQuestions[currentQuestionIndex];
  
  // Update question counter and progress
  currentQuestionEl.textContent = currentQuestionIndex + 1;
  progressFill.style.width = `${((currentQuestionIndex + 1) / currentQuestions.length) * 100}%`;

  // Set question text
  questionText.textContent = question.question;

  // Clear previous options
  optionsContainer.innerHTML = '';

  // Create options
  question.options.forEach((option, index) => {
    const optionEl = document.createElement('div');
    optionEl.className = 'option';
    optionEl.innerHTML = `
      <label class="option-label">
        <input type="radio" name="answer" value="${index}">
        <span class="option-letter">${String.fromCharCode(65 + index)}</span>
        <span class="option-text">${option}</span>
      </label>
    `;

    // Add click event
    optionEl.addEventListener('click', () => selectAnswer(index));
    optionsContainer.appendChild(optionEl);
  });

  // Reset timer to 7 seconds
  timeLeft = 7;
  updateTimerDisplay();
  answered = false;
  nextBtn.disabled = true;
}

function selectAnswer(answerIndex) {
  if (answered) return;

  answered = true;
  clearInterval(timer);

  const question = currentQuestions[currentQuestionIndex];
  const options = optionsContainer.querySelectorAll('.option');
  const correctAnswer = question.correct;

  // Disable all options
  options.forEach(option => {
    option.style.pointerEvents = 'none';
  });

  // Show correct answer
  options[correctAnswer].classList.add('correct');

  if (answerIndex === correctAnswer) {
    // Correct answer
    score++;
    playSound('correct');
  } else {
    // Incorrect answer - store for learning tips
    incorrectAnswers.push({
      question: question.question,
      userAnswer: question.options[answerIndex],
      correctAnswer: question.options[correctAnswer],
      explanation: question.explanation || 'No explanation available.'
    });
    options[answerIndex].classList.add('incorrect');
    playSound('incorrect');
  }

  // Enable next button
  nextBtn.disabled = false;
  nextBtn.focus();
}

function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();

    if (timeLeft <= 0) {
      timeout();
    }
  }, 1000);
}

function updateTimerDisplay() {
  timerText.textContent = timeLeft;
  
  // Update circular progress for 7-second timer
  const circumference = 2 * Math.PI * 25; // r = 25
  const progress = (timeLeft / 7) * circumference; // Updated to 7 seconds
  timerProgress.style.strokeDashoffset = circumference - progress;

  // Change color based on time left - faster color changes
  if (timeLeft <= 2) {
    timerProgress.style.stroke = '#ef4444';
    timerText.style.color = '#ef4444';
  } else if (timeLeft <= 4) {
    timerProgress.style.stroke = '#f59e0b';
    timerText.style.color = '#f59e0b';
  } else {
    timerProgress.style.stroke = '#667eea';
    timerText.style.color = '#1f2937';
  }
}

function timeout() {
  if (answered) return;

  answered = true;
  clearInterval(timer);

  const question = currentQuestions[currentQuestionIndex];
  const options = optionsContainer.querySelectorAll('.option');
  const correctAnswer = question.correct;

  // Show timeout state
  options.forEach((option, index) => {
    option.style.pointerEvents = 'none';
    if (index === correctAnswer) {
      option.classList.add('correct');
    } else {
      option.classList.add('timeout');
    }
  });

  // Add to incorrect answers for learning
  incorrectAnswers.push({
    question: question.question,
    userAnswer: 'Timeout',
    correctAnswer: question.options[correctAnswer],
    explanation: question.explanation || 'No explanation available.'
  });

  playSound('timeout');
  nextBtn.disabled = false;
  nextBtn.focus();
}

function nextQuestion() {
  currentQuestionIndex++;

  if (currentQuestionIndex >= currentQuestions.length) {
    endQuiz();
  } else {
    loadQuestion();
    startTimer();
  }
}

function endQuiz() {
  quizEndTime = Date.now();
  const timeTaken = Math.round((quizEndTime - quizStartTime) / 1000);

  // Save to leaderboard
  saveToLeaderboard(score, timeTaken);

  // Show results
  showResults(score, timeTaken);
}

function showResults(score, timeTaken) {
  // Calculate accuracy
  const accuracy = Math.round((score / currentQuestions.length) * 100);
  
  // Set score text based on performance
  let scoreMessage = '';
  if (score >= currentQuestions.length * 0.87) scoreMessage = '🎉 Excellent!';
  else if (score >= currentQuestions.length * 0.67) scoreMessage = '👏 Great Job!';
  else if (score >= currentQuestions.length * 0.47) scoreMessage = '👍 Good Work!';
  else if (score >= currentQuestions.length * 0.27) scoreMessage = '💪 Keep Trying!';
  else scoreMessage = '📚 Study More!';

  // Update results modal content with better structure
  resultsModal.innerHTML = `
    <div class="modal-content">
      <div class="results-content">
        <!-- Header -->
        <div class="results-header" style="margin-bottom: 30px;">
          <h2 style="font-size: 2rem; font-weight: 700; color: var(--text-primary); margin-bottom: 10px;">
            Quiz Results
          </h2>
          <p style="color: var(--text-secondary); font-size: 1.1rem;">
            ${selectedDomain.name} > ${selectedTopic.name} > ${selectedDifficulty.name}
          </p>
        </div>

        <!-- Score Section -->
        <div class="score-section">
          <div class="score-circle" style="--score-percentage: ${accuracy}">
            <div class="score-number">${score}</div>
          </div>
          <div class="score-details">
            <div class="score-text">${scoreMessage}</div>
            <div class="score-total">out of ${currentQuestions.length} questions</div>
          </div>
        </div>

        <!-- Stats Grid -->
        <div class="stats-grid">
          <div class="stat-item">
            <div class="stat-label">Accuracy</div>
            <div class="stat-value">${accuracy}%</div>
          </div>
          <div class="stat-item">
            <div class="stat-label">Time Taken</div>
            <div class="stat-value">${timeTaken}s</div>
          </div>
          <div class="stat-item">
            <div class="stat-label">Questions</div>
            <div class="stat-value">${currentQuestions.length}</div>
          </div>
          <div class="stat-item">
            <div class="stat-label">Correct</div>
            <div class="stat-value">${score}</div>
          </div>
        </div>

        <!-- Star Rating -->
        <div class="star-rating" id="starRating"></div>

        <!-- Learning Tips Section -->
        ${incorrectAnswers.length > 0 ? `
          <div class="learning-tips">
            <h3>Learning Tips - Review Your Mistakes</h3>
            ${incorrectAnswers.map((item, index) => `
              <div class="tip-item">
                <div class="tip-question">Question ${index + 1}: ${item.question}</div>
                <div class="tip-details">
                  <div class="tip-answer tip-wrong">
                    <strong>Your Answer:</strong> ${item.userAnswer}
                  </div>
                  <div class="tip-answer tip-correct">
                    <strong>Correct Answer:</strong> ${item.correctAnswer}
                  </div>
                </div>
                <div class="tip-explanation">
                  <strong>Explanation:</strong> ${item.explanation}
                </div>
              </div>
            `).join('')}
          </div>
        ` : `
          <div class="perfect-score" style="text-align: center; padding: 20px; background: linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(6, 182, 212, 0.1)); border-radius: var(--border-radius); margin: 20px 0;">
            <h3 style="color: var(--success-color); margin-bottom: 10px;">🎉 Perfect Score!</h3>
            <p style="color: var(--text-secondary);">Amazing! You got all questions correct. Keep up the great work!</p>
          </div>
        `}

        <!-- Action Buttons -->
        <div class="action-buttons">
          <button class="btn btn-primary" onclick="retryQuiz()">
            🔄 Try Again
          </button>
          <button class="btn btn-secondary" onclick="shareScore()">
            📤 Share Score
          </button>
          <button class="btn btn-tertiary" onclick="closeResultsModal()">
            🏠 Back to Home
          </button>
        </div>
      </div>
    </div>
  `;

  // Generate star rating
  generateStarRating(score);

  // Show modal
  resultsModal.classList.add('active');
  document.body.style.overflow = 'hidden';

  // Update leaderboard
  updateLeaderboardDisplay();
}

function addLearningTips() {
  // Remove existing learning tips section
  const existingTips = document.querySelector('.learning-tips-section');
  if (existingTips) {
    existingTips.remove();
  }

  if (incorrectAnswers.length > 0) {
    const learningTipsSection = document.createElement('div');
    learningTipsSection.className = 'learning-tips-section';
    learningTipsSection.innerHTML = `
      <h3 style="margin: 20px 0 15px 0; color: #1f2937; font-size: 1.2rem;">
        📚 Learning Tips - Review Your Mistakes
      </h3>
      <div class="learning-tips-container">
        ${incorrectAnswers.map((item, index) => `
          <div class="learning-tip-item">
            <div class="tip-question">
              <strong>Question ${index + 1}:</strong> ${item.question}
            </div>
            <div class="tip-answers">
              <div class="tip-wrong">
                <span class="tip-label">❌ Your Answer:</span> ${item.userAnswer}
              </div>
              <div class="tip-correct">
                <span class="tip-label">✅ Correct Answer:</span> ${item.correctAnswer}
              </div>
            </div>
            <div class="tip-explanation">
              <span class="tip-label">💡 Explanation:</span> ${item.explanation}
            </div>
          </div>
        `).join('')}
      </div>
    `;

    // Insert before action buttons
    const actionButtons = document.querySelector('.action-buttons');
    actionButtons.parentNode.insertBefore(learningTipsSection, actionButtons);
  }
}

function generateStarRating(score) {
  starRating.innerHTML = '';
  const maxStars = 5;
  const filledStars = Math.round((score / currentQuestions.length) * maxStars);

  for (let i = 0; i < maxStars; i++) {
    const star = document.createElement('span');
    star.className = `star ${i < filledStars ? 'filled' : ''}`;
    star.textContent = '★';
    starRating.appendChild(star);
  }
}

function closeResultsModal() {
  resultsModal.classList.remove('active');
  document.body.style.overflow = 'auto';
}

function retryQuiz() {
  closeResultsModal();
  startQuizWithAI();
}

function shareScore() {
  const score = finalScore.textContent;
  const total = currentQuestions.length;
  const accuracy = accuracyPercent.textContent;
  
  const shareText = `🎯 I scored ${score}/${total} (${accuracy} accuracy) on ${selectedDomain.name} > ${selectedTopic.name} > ${selectedDifficulty.name} in QuizMaster Pro! Can you beat my score?`;
  const shareUrl = window.location.href;

  if (navigator.share) {
    navigator.share({
      title: 'QuizMaster Pro Score',
      text: shareText,
      url: shareUrl
    });
  } else {
    // Fallback: copy to clipboard
    const fullText = `${shareText}\n\nTry it here: ${shareUrl}`;
    navigator.clipboard.writeText(fullText).then(() => {
      showToast('Score copied to clipboard! 📋');
    });
  }
}

function showToast(message) {
  // Create toast notification
  const toast = document.createElement('div');
  toast.style.cssText = `
    position: fixed;
    top: 20px;
    left: 50%;
    transform: translateX(-50%);
    background: rgba(0, 0, 0, 0.8);
    color: white;
    padding: 12px 24px;
    border-radius: 8px;
    z-index: 10000;
    font-size: 14px;
    animation: toastSlideIn 0.3s ease;
  `;
  toast.textContent = message;
  
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'toastSlideOut 0.3s ease';
    setTimeout(() => {
      document.body.removeChild(toast);
    }, 300);
  }, 2000);
}

// --- Leaderboard Functions ---
function saveToLeaderboard(score, timeTaken) {
  const leaderboard = getLeaderboard();
  const newEntry = {
    score,
    timeTaken,
    domain: selectedDomain.name,
    topic: selectedTopic.name,
    difficulty: selectedDifficulty.name,
    questionCount: selectedQuestionCount,
    date: new Date().toLocaleDateString(),
    timestamp: Date.now()
  };

  leaderboard.push(newEntry);
  leaderboard.sort((a, b) => b.score - a.score || a.timeTaken - b.timeTaken);
  
  // Keep only top 5
  const top5 = leaderboard.slice(0, 5);
  localStorage.setItem('quizLeaderboard', JSON.stringify(top5));
}

function getLeaderboard() {
  const stored = localStorage.getItem('quizLeaderboard');
  return stored ? JSON.parse(stored) : [];
}

function updateLeaderboardDisplay() {
  const leaderboard = getLeaderboard();
  leaderboardContent.innerHTML = '';

  if (leaderboard.length === 0) {
    leaderboardContent.innerHTML = '<div style="padding: 20px; text-align: center; color: #6b7280;">No scores yet. Be the first!</div>';
    return;
  }

  leaderboard.forEach((entry, index) => {
    const entryEl = document.createElement('div');
    entryEl.className = 'leaderboard-entry';
    entryEl.innerHTML = `
      <div>
        <span class="entry-rank">#${index + 1}</span>
        <span class="entry-score">${entry.score}/${entry.questionCount}</span>
      </div>
      <div class="entry-details">
        <span class="entry-time">${entry.timeTaken}s</span>
        <span class="entry-date">${entry.date}</span>
      </div>
    `;
    leaderboardContent.appendChild(entryEl);
  });
}

function toggleLeaderboardPanel() {
  leaderboardContent.classList.toggle('collapsed');
  const isCollapsed = leaderboardContent.classList.contains('collapsed');
  toggleLeaderboard.textContent = isCollapsed ? '▼' : '▲';
}

// --- Sound Functions ---
function playSound(type) {
  if (!soundEnabled) return;

  let audio;
  switch (type) {
    case 'correct':
      audio = correctSound;
      break;
    case 'incorrect':
      audio = incorrectSound;
      break;
    case 'timeout':
      audio = timeoutSound;
      break;
    default:
      return;
  }

  audio.currentTime = 0;
  audio.play().catch(() => {
    // Ignore audio play errors
  });
}

// --- Event Listeners ---
nextBtn.addEventListener('click', () => nextQuestion());

// Results modal events
shareBtn.addEventListener('click', () => shareScore());
retryBtn.addEventListener('click', () => retryQuiz());
closeModal.addEventListener('click', () => closeResultsModal());
homeBtn.addEventListener('click', () => {
  closeResultsModal();
  showPage(landingPage);
});

// Leaderboard events
toggleLeaderboard.addEventListener('click', () => toggleLeaderboardPanel());

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (quizPage.classList.contains('active')) {
    switch (e.key) {
      case '1':
      case 'a':
      case 'A':
        selectAnswer(0);
        break;
      case '2':
      case 'b':
      case 'B':
        selectAnswer(1);
        break;
      case '3':
      case 'c':
      case 'C':
        selectAnswer(2);
        break;
      case '4':
      case 'd':
      case 'D':
        selectAnswer(3);
        break;
      case 'Enter':
      case ' ':
        if (!nextBtn.disabled) {
          nextQuestion();
        }
        break;
    }
  }

  if (resultsModal.classList.contains('active')) {
    if (e.key === 'Escape') {
      closeResultsModal();
    }
  }
});

// Close modal on outside click
resultsModal.addEventListener('click', (e) => {
  if (e.target === resultsModal) {
    closeResultsModal();
  }
});

// --- Initialize ---
showPage(landingPage);
updateLeaderboardDisplay();

// Add CSS animations and styles
const style = document.createElement('style');
style.textContent = `
  @keyframes toastSlideIn {
    from { transform: translateX(-50%) translateY(-100%); opacity: 0; }
    to { transform: translateX(-50%) translateY(0); opacity: 1; }
  }
  
  @keyframes toastSlideOut {
    from { transform: translateX(-50%) translateY(0); opacity: 1; }
    to { transform: translateX(-50%) translateY(-100%); opacity: 0; }
  }

  .question-count-options {
    display: grid;
    grid-template-columns: 1fr;
    gap: 15px;
    margin: 20px 0;
  }

  .question-count-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 20px;
    background: var(--bg-secondary);
    border: 2px solid var(--border-color);
    border-radius: var(--border-radius);
    cursor: pointer;
    transition: var(--transition);
    text-align: center;
  }

  .question-count-btn:hover {
    background: var(--bg-tertiary);
    border-color: var(--primary-color);
    transform: translateY(-2px);
  }

  .count-number {
    font-size: 2rem;
    font-weight: 700;
    color: var(--primary-color);
    margin-bottom: 5px;
  }

  .count-label {
    font-size: 1.1rem;
    font-weight: 600;
    color: var(--text-primary);
    margin-bottom: 5px;
  }

  .count-time {
    font-size: 0.9rem;
    color: var(--text-secondary);
  }

  .loading-spinner {
    width: 40px;
    height: 40px;
    border: 4px solid var(--bg-tertiary);
    border-top: 4px solid var(--primary-color);
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin: 0 auto;
  }

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }

  .learning-tips-section {
    margin: 30px 0;
    padding: 20px;
    background: var(--bg-secondary);
    border-radius: var(--border-radius);
    border-left: 4px solid var(--warning-color);
  }

  .learning-tips-container {
    max-height: 300px;
    overflow-y: auto;
  }

  .learning-tip-item {
    background: white;
    padding: 15px;
    border-radius: var(--border-radius);
    margin-bottom: 15px;
    border: 1px solid var(--border-color);
  }

  .tip-question {
    margin-bottom: 10px;
    color: var(--text-primary);
  }

  .tip-answers {
    margin-bottom: 10px;
  }

  .tip-wrong {
    color: var(--error-color);
    margin-bottom: 5px;
  }

  .tip-correct {
    color: var(--success-color);
    margin-bottom: 5px;
  }

  .tip-explanation {
    color: var(--text-secondary);
    font-style: italic;
  }

  .tip-label {
    font-weight: 600;
  }
`;
document.head.appendChild(style); 