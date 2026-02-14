document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;
    const container = document.getElementById('particle-container');
    
    // Default Color
    let particleColor = '#ffffff'; 

    // Detect Theme based on Body Class
    if (body.classList.contains('anemo-theme')) particleColor = '#75C2A7'; // Teal
    if (body.classList.contains('geo-theme')) particleColor = '#D5A754';   // Gold
    if (body.classList.contains('electro-theme')) particleColor = '#A882C7'; // Purple
    if (body.classList.contains('dendro-theme')) particleColor = '#98C743';  // Green
    if (body.classList.contains('hydro-theme')) particleColor = '#4CC2F1';   // Blue
    if (body.classList.contains('pyro-theme')) particleColor = '#EF7A35';    // Red
    if (body.classList.contains('cryo-theme')) particleColor = '#9FD6E3';    // Ice

    // Generate Particles
    const particleCount = 20;
    for (let i = 0; i < particleCount; i++) {
        const p = document.createElement('div');
        p.classList.add('particle');
        p.style.backgroundColor = particleColor;
        
        // Randomize
        const size = Math.random() * 8 + 4; // 4px to 12px
        p.style.width = `${size}px`;
        p.style.height = `${size}px`;
        p.style.left = `${Math.random() * 100}%`;
        p.style.animationDuration = `${Math.random() * 5 + 5}s`; // 5s to 10s
        p.style.animationDelay = `${Math.random() * 5}s`;
        
        // Optional: Add glow
        p.style.boxShadow = `0 0 10px ${particleColor}`;

        container.appendChild(p);
    }
});