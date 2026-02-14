/* --- login.js: Handles the Twinkling Emojis --- */

document.addEventListener('DOMContentLoaded', function() {
    const container = document.getElementById('emoji-container');
    
    // Safety Check: Only run if we are on the login page
    if (container) {
        const emojis = ['🎀', '🐱', '💖', '✨', '🐾', '🌸', '😻']; // Added cat face
        const emojiCount = 20; // Number of sparkles per side

        for (let i = 0; i < emojiCount; i++) {
            const span = document.createElement('span');
            span.classList.add('floating-emoji');
            
            // 1. Pick a random emoji
            span.innerText = emojis[Math.floor(Math.random() * emojis.length)];

            // 2. RANDOM POSITION (Left 0-15% OR Right 85-100%)
            const isLeft = Math.random() > 0.5;
            if (isLeft) {
                span.style.left = Math.random() * 15 + '%'; 
            } else {
                span.style.left = (Math.random() * 25 + 75) + '%';
            }
            
            // 3. Random Vertical Position (0 to 100%)
            span.style.top = Math.random() * 100 + '%';

            // 4. Random Size (2rem to 5rem)
            const size = Math.random() * 3 + 2; 
            span.style.fontSize = size + 'rem';

            // 5. Random Animation Timing (So they twinkle separately)
            span.style.animationDelay = Math.random() * 5 + 's';
            span.style.animationDuration = Math.random() * 2 + 3 + 's'; // 3s to 5s

            container.appendChild(span);
        }
    }
});