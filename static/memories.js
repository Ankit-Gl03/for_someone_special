document.addEventListener('DOMContentLoaded', () => {
    
    // --- CONFIGURATION: EDIT THIS LIST! ---
    const mediaList = [
        "pic1.jpg", 
        "pic2.jpg",   // Video file
        "pic3.jpg",
        "vid2.mp4",  // Video file
        "pic4.jpg",  // Another video
        "pic5.jpg",
        "pic6.jpg",
        "pic7.jpg",
        "vid1.mp4",  // Video file
        "pic8.jpg",
        "pic9.jpg",
        "pic10.jpg",
        "pic11.jpg",
        "pic12.jpg",
        "vid3.mp4", // Video file
        "pic13.jpg",
        "pic14.jpg",
        "pic15.jpg",    
        "pic16.jpg",
        "pic17.jpg",
        "pic18.jpg",
        "pic19.jpg",
        "pic20.jpg",
        "pic21.jpg",
        "pic22.jpg",
        "pic23.jpg",
        "pic24.jpg",
        "pic25.jpg",
        "pic26.jpg",
        "pic27.jpg",
        "pic28.jpg",
        "pic29.jpg",
        "pic30.jpg",
        "pic31.jpg",
        "pic32.jpg",
        "pic33.jpg",
        "pic34.jpg",
        "pic35.jpg",
        "vid4.mp4", // Video file
        "pic36.jpg",
        "pic37.jpg",
        "pic38.jpg",
        "pic39.jpg",
        "pic40.jpg",
        "pic41.jpg",
        "pic42.jpg",
        "pic43.jpg",
        "pic44.jpg",
        "pic45.jpg",
        "pic46.jpg",
    ];

    // Path to your album folder (Keep the trailing slash!)
    const pathPrefix = "/static/images/album/";

    // --- ELEMENTS ---
    let currentIndex = 0;
    const imgElement = document.getElementById('current-image');
    const vidElement = document.getElementById('current-video');
    const audio = document.getElementById('album-music');
    const musicBtn = document.getElementById('music-btn');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    // --- HELPER FUNCTIONS ---

    // 1. Check if filename ends in mp4, webm, or mov
    function isVideo(filename) {
        return filename.toLowerCase().match(/\.(mp4|webm|mov)$/);
    }

    // 2. Load Media Logic
    function loadMedia(index) {
        const filename = mediaList[index];
        const fullPath = pathPrefix + filename;

        // Fade out both first for smooth transition
        imgElement.style.opacity = 0;
        vidElement.style.opacity = 0;

        setTimeout(() => {
            if (isVideo(filename)) {
                // --- SHOW VIDEO ---
                imgElement.style.display = 'none';
                
                vidElement.style.display = 'block';
                vidElement.src = fullPath;
                
                // Force play (sometimes browsers need a nudge)
                const playPromise = vidElement.play();
                if (playPromise !== undefined) {
                    playPromise.catch(error => {
                        console.log("Auto-play prevented:", error);
                    });
                }
                
                vidElement.style.opacity = 1; // Fade in

            } else {
                // --- SHOW IMAGE ---
                vidElement.style.display = 'none';
                vidElement.pause(); // Stop video to save resources
                
                imgElement.style.display = 'block';
                imgElement.src = fullPath;
                imgElement.style.opacity = 1; // Fade in
            }
        }, 300); // Wait 300ms for the fade-out to finish
    }

    // 3. Navigation Logic
    function changeSlide(direction) {
        currentIndex += direction;
        
        // Loop logic
        if (currentIndex >= mediaList.length) currentIndex = 0;
        if (currentIndex < 0) currentIndex = mediaList.length - 1;
        
        loadMedia(currentIndex);
    }

    // --- EVENT LISTENERS ---

    // Buttons
    if(prevBtn) prevBtn.addEventListener('click', () => changeSlide(-1));
    if(nextBtn) nextBtn.addEventListener('click', () => changeSlide(1));

    // Auto-Slideshow (Every 6 seconds)
    let autoSlide = setInterval(() => changeSlide(1), 6000);

    // Music Control
    if(musicBtn && audio) {
        musicBtn.addEventListener('click', () => {
            if (audio.paused) {
                audio.play();
                musicBtn.innerText = "Pause ⏸";
            } else {
                audio.pause();
                musicBtn.innerText = "Play ▶";
            }
        });

        // Try to auto-play music on the very first click anywhere on the page
        document.body.addEventListener('click', () => {
            if (audio.paused) {
                audio.volume = 0.5;
                audio.play().catch(e => console.log("Audio waiting for interaction"));
                musicBtn.innerText = "Pause ⏸";
            }
        }, { once: true });
    }

    // Initialize First Slide
    loadMedia(0);
});