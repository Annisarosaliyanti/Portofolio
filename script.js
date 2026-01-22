// Custom cursor
// const cursor = document.querySelector('.cursor');

// document.addEventListener('mousemove', (e) => {
//     cursor.style.left = e.clientX + 'px';
//     cursor.style.top = e.clientY + 'px';
// });


function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (Math.random() * 10 + 10) + 's';
    heart.style.animationDelay = Math.random() * 5 + 's';
    heartsContainer.appendChild(heart);
    
    setTimeout(() => heart.remove(), 20000);
}

// Create initial hearts
for (let i = 0; i < 10; i++) {
    createHeart();
}

// Create new hearts periodically
setInterval(createHeart, 3000);

// Sparkle effect on click
document.addEventListener('click', (e) => {
    for (let i = 0; i < 8; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = e.clientX + 'px';
        sparkle.style.top = e.clientY + 'px';
        
        // Random position for sparkles
        const angle = (Math.PI * 2 * i) / 8;
        const distance = 50 + Math.random() * 50;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        
        sparkle.style.transform = `translate(${tx}px, ${ty}px)`;
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => sparkle.remove(), 1500);
    }
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 1s ease forwards';
        }
    });
}, observerOptions);

// Observe skill items and project cards
document.querySelectorAll('.skill-item, .project-card').forEach(el => {
    observer.observe(el);
});

// Add hover effect for cursor on interactive elements
// const interactiveElements = document.querySelectorAll('a, button, .skill-item, .project-card, .social-link');

// interactiveElements.forEach(el => {
//     el.addEventListener('mouseenter', () => {
//         cursor.style.transform = 'scale(1.5)';
//         cursor.style.borderColor = '#ff6b9d';
//     });
    
//     el.addEventListener('mouseleave', () => {
//         cursor.style.transform = 'scale(1)';
//         cursor.style.borderColor = '#ff66c4';
//     });
// });