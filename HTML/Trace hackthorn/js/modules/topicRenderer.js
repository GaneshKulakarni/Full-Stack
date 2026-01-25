/**
 * Topic Renderer Module
 * Responsible for rendering the topics for a selected domain
 */

// Import domain data
import { domains } from '../data/domains.js';

/**
 * Render the topics for the selected domain
 */
export async function renderTopics() {
    // Get selected domain from sessionStorage
    const selectedDomainId = sessionStorage.getItem('selectedDomain');
    if (!selectedDomainId) {
        // Redirect to home if no domain is selected
        window.location.href = 'index.html';
        return;
    }

    // Find the selected domain
    const selectedDomain = domains.find(domain => domain.id === selectedDomainId);
    if (!selectedDomain) {
        // Redirect to home if domain not found
        window.location.href = 'index.html';
        return;
    }

    // Update page title and header
    updatePageHeader(selectedDomain.name);

    // Load topics for the selected domain
    try {
        const topicsModule = await import(`../data/topics/${selectedDomainId}.js`);
        
        // Get the appropriate topics array based on domain ID
        let topics;
        switch(selectedDomainId) {
            case 'webdev':
                topics = topicsModule.topics;
                break;
            case 'ai':
                topics = topicsModule.aiTopics;
                break;
            case 'java':
                topics = topicsModule.javaTopics;
                break;
            case 'cybersecurity':
                topics = topicsModule.cybersecurityTopics;
                break;
            case 'dbms':
                topics = topicsModule.dbmsTopics;
                break;
            case 'os':
                topics = topicsModule.osTopics;
                break;
            case 'mobile':
                topics = topicsModule.mobileTopics;
                break;
            case 'cloud':
                topics = topicsModule.cloudTopics;
                break;
            case 'dsa':
                topics = topicsModule.dsaTopics;
                break;
            case 'network':
                topics = topicsModule.networkTopics;
                break;
            default:
                topics = [];
        }

        // Render topics
        renderTopicsList(topics);
    } catch (error) {
        console.error('Error loading topics:', error);
        showErrorMessage('Failed to load topics. Please try again.');
    }
}

/**
 * Update the page header with the selected domain name
 * @param {string} domainName - The name of the selected domain
 */
function updatePageHeader(domainName) {
    // Update document title
    document.title = `${domainName} Topics - QuizMaster`;

    // Update header text
    const topicHeader = document.querySelector('.topic-header h2');
    if (topicHeader) {
        topicHeader.textContent = `${domainName} Topics`;
    }
}

/**
 * Render the list of topics
 * @param {Array} topics - The array of topics to render
 */
function renderTopicsList(topics) {
    const topicList = document.querySelector('.topic-list');
    if (!topicList) return;

    // Clear existing content
    topicList.innerHTML = '';

    if (topics.length === 0) {
        // Show message if no topics available
        topicList.innerHTML = '<div class="no-topics">No topics available for this domain yet.</div>';
        return;
    }

    // Create and append topic items
    topics.forEach((topic, index) => {
        const topicItem = createTopicItem(topic);
        
        // Add animation with delay
        setTimeout(() => {
            topicItem.classList.add('slide-in');
        }, index * 100);
        
        topicList.appendChild(topicItem);
    });
}

/**
 * Create a topic item element
 * @param {Object} topic - The topic object containing id, name, and description
 * @returns {HTMLElement} The topic item element
 */
function createTopicItem(topic) {
    const topicItem = document.createElement('div');
    topicItem.className = 'topic-item';
    topicItem.dataset.topicId = topic.id;

    topicItem.innerHTML = `
        <h3>${topic.name}</h3>
        <p>${topic.description}</p>
        <div class="difficulty-buttons">
            <button class="difficulty-btn easy-btn" data-difficulty="easy">Easy</button>
            <button class="difficulty-btn medium-btn" data-difficulty="medium">Medium</button>
            <button class="difficulty-btn hard-btn" data-difficulty="hard">Hard</button>
        </div>
    `;

    return topicItem;
}

/**
 * Show an error message on the page
 * @param {string} message - The error message to display
 */
function showErrorMessage(message) {
    const topicList = document.querySelector('.topic-list');
    if (!topicList) return;

    topicList.innerHTML = `<div class="error-message">${message}</div>`;
}