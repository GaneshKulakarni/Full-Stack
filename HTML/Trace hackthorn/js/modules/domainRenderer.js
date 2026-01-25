/**
 * Domain Renderer Module
 * Responsible for rendering the domain cards on the home page
 */

// Import domain data
import { domains } from '../data/domains.js';

/**
 * Render the domain cards on the home page with performance optimizations
 */
export function renderDomains() {
    const domainsGrid = document.querySelector('.domains-grid');
    if (!domainsGrid) return;

    // Clear existing content
    domainsGrid.innerHTML = '';

    // Use document fragment for better performance
    const fragment = document.createDocumentFragment();
    
    // Create and append domain cards to fragment
    domains.forEach(domain => {
        const domainCard = createDomainCard(domain);
        fragment.appendChild(domainCard);
    });
    
    // Append all cards at once
    domainsGrid.appendChild(fragment);

    // Add animation classes
    animateDomainCards();
}

/**
 * Create a domain card element with performance optimizations
 * @param {Object} domain - The domain object containing id, name, icon, and description
 * @returns {HTMLElement} The domain card element
 */
function createDomainCard(domain) {
    // Create card container
    const card = document.createElement('div');
    card.className = 'domain-card';
    card.dataset.domainId = domain.id;
    
    // Create icon section (using DOM API instead of innerHTML for better performance)
    const iconDiv = document.createElement('div');
    iconDiv.className = 'domain-icon';
    
    const icon = document.createElement('i');
    icon.className = domain.icon;
    iconDiv.appendChild(icon);
    
    // Create content section
    const contentDiv = document.createElement('div');
    contentDiv.className = 'domain-content';
    
    const title = document.createElement('h3');
    title.textContent = domain.name;
    
    const description = document.createElement('p');
    description.textContent = domain.description;
    
    const exploreBtn = document.createElement('button');
    exploreBtn.className = 'explore-btn';
    exploreBtn.textContent = 'Explore Topics';
    
    // Add ripple effect for button
    exploreBtn.addEventListener('mousedown', createRippleEffect);
    
    // Append all elements
    contentDiv.appendChild(title);
    contentDiv.appendChild(description);
    contentDiv.appendChild(exploreBtn);
    
    card.appendChild(iconDiv);
    card.appendChild(contentDiv);

    // Use event delegation for better performance
    // Only add click to the button instead of the whole card
    exploreBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent event bubbling
        handleDomainClick(domain.id);
    });

    return card;
}

/**
 * Create ripple effect on button click
 * @param {Event} e - The mouse event
 */
function createRippleEffect(e) {
    const button = e.currentTarget;
    
    // Remove existing ripple elements
    const ripples = button.getElementsByClassName('ripple');
    while (ripples.length > 0) {
        button.removeChild(ripples[0]);
    }
    
    // Create ripple element
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    button.appendChild(ripple);
    
    // Position the ripple
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size/2}px`;
    ripple.style.top = `${e.clientY - rect.top - size/2}px`;
    
    // Remove ripple after animation completes
    ripple.addEventListener('animationend', () => {
        button.removeChild(ripple);
    });
}

/**
 * Handle domain card click with improved user experience
 * @param {string} domainId - The ID of the clicked domain
 */
function handleDomainClick(domainId) {
    // Store selected domain in sessionStorage
    sessionStorage.setItem('selectedDomain', domainId);
    
    // Play sound effect if available
    if (window.soundManager && typeof window.soundManager.playSound === 'function') {
        window.soundManager.playSound('select');
    }
    
    // Add transition effect before navigation
    document.body.classList.add('page-transition');
    
    // Navigate to topics page after a short delay for transition effect
    setTimeout(() => {
        window.location.href = 'topics.html';
    }, 300);
}

/**
 * Add animation classes to domain cards with performance optimizations
 */
function animateDomainCards() {
    const cards = document.querySelectorAll('.domain-card');
    
    // Use requestAnimationFrame for better performance
    requestAnimationFrame(() => {
        cards.forEach((card, index) => {
            // Add staggered animation delay
            setTimeout(() => {
                card.classList.add('fade-in');
                card.classList.add('slide-in');
            }, index * 80); // Reduced delay for faster appearance
        });
    });
}