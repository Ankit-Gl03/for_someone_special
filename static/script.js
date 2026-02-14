/* --- PART 1: EYE TRACKING (For Welcome Page) --- */
document.addEventListener('mousemove', (event) => {
    // Only run if eyes exist on the page
    const balls = document.querySelectorAll('.ball');
    if (balls.length > 0) {
        var x = (event.clientX * 100) / window.innerWidth + "%";
        var y = (event.clientY * 100) / window.innerHeight + "%";

        balls.forEach((ball) => {
            ball.style.left = x;
            ball.style.top = y;
            ball.style.transform = "translate(-" + x + ", -" + y + ")";
        });
    }
});


/* --- PART 2: PROPOSAL PAGE LOGIC --- */

// Only run this if the "No" button actually exists
// const noBtn = document.getElementById('no-btn');

// if (noBtn) {
//     let dodgeMode = false;

//     function moveButton() {
//         const btn = document.getElementById('no-btn');
//         if (btn.style.position !== 'fixed') {
//             btn.style.position = 'fixed';
//         }

//         const maxWidth = window.innerWidth - btn.offsetWidth - 20;
//         const maxHeight = window.innerHeight - btn.offsetHeight - 20;
//         const randomX = Math.random() * maxWidth;
//         const randomY = Math.random() * maxHeight;

//         btn.style.left = Math.max(0, randomX) + "px";
//         btn.style.top = Math.max(0, randomY) + "px";
//     }

//     noBtn.addEventListener('click', function(e) {
//         e.preventDefault();
//         if (!dodgeMode) {
//             dodgeMode = true;
//             moveButton();
//             noBtn.addEventListener('mouseover', moveButton);
//         } else {
//             moveButton();
//         }
//     });
// }
/* --- NO BUTTON LOGIC (With Sound) --- */
const noBtn = document.getElementById('no-btn');
const noSound = document.getElementById('no-sound'); // Get the audio element

if (noBtn) {
    let dodgeMode = false;

    function moveButton() {
        // 1. Play the Sound
        if (noSound) {
            noSound.currentTime = 0; // Rewind to start (allows rapid playing)
            noSound.play().catch(error => console.log("Audio play blocked:", error));
        }

        // 2. Logic to make the button fixed (if not already)
        const btn = document.getElementById('no-btn');
        if (btn.style.position !== 'fixed') {
            btn.style.position = 'fixed';
        }

        // 3. Calculate Random Position
        // We subtract the button size to ensure it doesn't go off-screen
        const maxWidth = window.innerWidth - btn.offsetWidth - 20;
        const maxHeight = window.innerHeight - btn.offsetHeight - 20;
        
        const randomX = Math.random() * maxWidth;
        const randomY = Math.random() * maxHeight;

        // 4. Apply new coordinates
        btn.style.left = Math.max(0, randomX) + "px";
        btn.style.top = Math.max(0, randomY) + "px";
    }

    // Event Listener: First Click
    noBtn.addEventListener('click', function(e) {
        e.preventDefault();
        if (!dodgeMode) {
            dodgeMode = true;
            moveButton(); // Move (and play sound) immediately
            
            // Add the hover listener so it keeps running away
            noBtn.addEventListener('mouseover', moveButton);
        } else {
            moveButton();
        }
    });
}

// function sayYes() {
//     const yesSound = document.getElementById('yes-sound');
//     if (yesSound) {
//         yesSound.volume = 0.8; // Adjust volume if needed
//         yesSound.play().catch(e => console.log("Audio play failed:", e));
//     }
//     document.getElementById('bubu-gif').src = "/static/images/yes.gif";
//     const question = document.getElementById('question');
//     question.innerText = "YAY! I knew you'd say yes! 😘";
//     question.style.color = "#ff0066";
//     document.querySelector('.btn-group').style.display = 'none';
//     triggerConfetti();
// }

// function triggerConfetti() {
//     // (Paste the standard confetti code here if needed, 
//     // or just ensure the library is included in index.html)
//     const duration = 3000;
//     const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };
//     confetti(defaults); // Simplified call for brevity
// }
function sayYes() {
    // 1. Play Sound
    const yesSound = document.getElementById('yes-sound');
    if (yesSound) {
        yesSound.volume = 0.8; 
        yesSound.play().catch(e => console.log("Audio play failed:", e));
    }

    // 2. Change Image
    const gif = document.getElementById('bubu-gif');
    if (gif) {
        // Ensure this path matches your file structure!
        gif.src = "/static/images/yes.gif";
    }

    // 3. Update Text
    const question = document.getElementById('question');
    if (question) {
        question.innerText = "YAY! I knew you'd say yes! 😘";
        question.style.color = "#ff0066";
    }

    // 4. Hide Buttons
    const btnGroup = document.querySelector('.btn-group');
    if (btnGroup) {
        btnGroup.style.display = 'none';
    }

    // 5. Trigger the Celebration!
    triggerConfetti();

    // 6. REVEAL BONUS BUTTON (After 3 seconds)
    setTimeout(() => {
        const bonusDiv = document.getElementById('bonus-container');
        if (bonusDiv) {
            bonusDiv.style.display = 'block';
            bonusDiv.style.animation = 'fadeReveal 1s forwards'; // Uses existing animation
        }
    }, 3000);
}

function triggerConfetti() {
    // Duration of the celebration (3 seconds)
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    // Function to launch a random burst
    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        
        // Launch confetti from two random spots on the screen
        confetti(Object.assign({}, defaults, { 
            particleCount, 
            origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } 
        }));
        confetti(Object.assign({}, defaults, { 
            particleCount, 
            origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } 
        }));
    }, 250);
}
/* --- PART 3: BLOOM SWIRL GENERATOR (For Welcome Page) --- */
function createSwirls() {
    const container = document.getElementById('swirl-container');
    
    // Only run if the container exists (so it doesn't crash the other page)
    if (container) {
        const swirlCount = 30; // How many swirls you want (30 is "a lot")

        for (let i = 0; i < swirlCount; i++) {
            const swirl = document.createElement('div');
            swirl.classList.add('bloom-swirl');
            
            // Randomize Size
            const size = Math.random() * 100 + 50; // Between 50px and 150px
            swirl.style.width = `${size}px`;
            swirl.style.height = `${size}px`;
            
            // Randomize Position (Left 0% to 100%)
            swirl.style.left = `${Math.random() * 100}%`;
            
            // Randomize Animation Speed (Between 10s and 20s)
            const duration = Math.random() * 10 + 10;
            swirl.style.animationDuration = `${duration}s`;
            
            // Randomize Delay (So they don't all start at once)
            swirl.style.animationDelay = `${Math.random() * 15}s`;
            
            container.appendChild(swirl);
        }
    }
}

// Run the function when the page loads
createSwirls();
/* --- PART 4: PAGE TRANSITION LOGIC --- */
const startBtn = document.querySelector('.start-btn');

if (startBtn) {
    startBtn.addEventListener('click', function(e) {
        e.preventDefault(); // Stop immediate load
        
        // Add the slick exit class
        document.body.classList.add('page-exit');
        
        // Wait 800ms (matches CSS duration)
        setTimeout(() => {
            window.location.href = this.getAttribute('href');
        }, 500); 
    });
}
/* --- UNIFIED SOUND LOGIC --- */

document.addEventListener('DOMContentLoaded', function() {
    // We only look for the ONE audio ID now: 'bg-music'
    const audio = document.getElementById('bg-music');
    const btn = document.getElementById('sound-btn');
    const iconOn = document.getElementById('icon-on');
    const iconOff = document.getElementById('icon-off');

    // 1. Try Auto-Play on Load
    if (audio) {
        audio.volume = 0.5; // 50% Volume
        
        // This plays the file that has the "loop" attribute in HTML
        const playPromise = audio.play();
        
        if (playPromise !== undefined) {
            playPromise.catch(() => {
                console.log("Autoplay blocked by browser. Muting UI.");
                // If blocked, we switch the UI to show "Muted"
                if (iconOn && iconOff) {
                    iconOn.classList.add('hidden');
                    iconOff.classList.remove('hidden');
                }
            });
        }
    }

    // 2. Button Toggle Logic
    if (btn && audio) {
        btn.addEventListener('click', function(e) {
            e.preventDefault(); // Stop default button clicks
            
            if (audio.paused) {
                audio.play();
                // Switch to "Sound Waves" Icon
                iconOn.classList.remove('hidden');
                iconOff.classList.add('hidden');
            } else {
                audio.pause();
                // Switch to "Muted" Icon
                iconOn.classList.add('hidden');
                iconOff.classList.remove('hidden');
            }
        });
    }
});