document.addEventListener('DOMContentLoaded', () => {
            // --- Carousel Variables ---
            let progress = 0; // Start in the middle
            let startX = 0;
            let active = 0;
            let isDown = false;

            // --- Constants ---
            const speedWheel = 0.02;
            const speedDrag = -0.1;

            // --- Element Selectors ---
            const $items = document.querySelectorAll('.carousel-item');
            const $cursors = document.querySelectorAll('.cursor');
            const musicPrompt = document.getElementById('music-prompt'); // Corrected ID
            const audio = document.getElementById('birthday-audio'); // FIX: Use the audio element from HTML

            // --- Functions ---

            // Calculates z-index for items to create a stacking effect
            const getZindex = (array, index) => (array.map((_, i) => (index === i) ? array.length : array.length - Math.abs(index - i)));

            // Updates the display properties of each carousel item
            const displayItems = (item, index, active) => {
                const zIndex = getZindex([...$items], active)[index];
                item.style.setProperty('--zIndex', zIndex);
                // Normalize active index for transform calculation
                item.style.setProperty('--active', (index - active) / $items.length);
            };

            // Main animation function
            const animate = () => {
                // Keep progress within a 0-100 range
                progress = Math.max(0, Math.min(progress, 100));
                active = Math.round(progress / 100 * ($items.length - 1)); // Use round for smoother active item transition

                $items.forEach((item, index) => displayItems(item, index, active));
            };

            // --- Auto Scroll ---
            let autoScrollInterval = null;
            let autoScrollPaused = false;

            function startAutoScroll() {
                if (autoScrollInterval) clearInterval(autoScrollInterval);
                autoScrollInterval = setInterval(() => {
                    if (!autoScrollPaused) { // Only scroll if not paused
                        progress += 100 / ($items.length * 10); // Slower, smoother scroll
                        if (progress > 100) progress = 0; // Loop back to start
                        animate(); // Update carousel
                    }
                }, 100); // Check more frequently for smoother animation
            }

            function pauseAutoScroll() {
                autoScrollPaused = true;
                if (autoScrollInterval) clearInterval(autoScrollInterval); // Stop the interval
                // Restart after a delay
                setTimeout(() => { // Resume auto-scroll after a delay
                    autoScrollPaused = false;
                    startAutoScroll();
                }, 5000); // Pause for 5 seconds on interaction
            }

            // --- Event Handlers ---
            const handleWheel = e => {
                const wheelProgress = e.deltaY * speedWheel;
                progress += wheelProgress;
                animate(); // Update carousel
                pauseAutoScroll();
            };

            const handleMouseMove = (e) => {
                if (e.type === 'mousemove') {
                    $cursors.forEach(($cursor) => {
                        $cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
                    });
                }
                if (!isDown) return;
                const x = e.clientX || (e.touches && e.touches[0].clientX); // Get clientX for mouse or touch
                const mouseProgress = (x - startX) * speedDrag;
                progress += mouseProgress;
                startX = x; // Update startX for next movement
                animate();
            };

            const handleMouseDown = e => {
                isDown = true;
                startX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
                pauseAutoScroll();
            }; // Set isDown to true and record startX

            const handleMouseUp = () => {
                isDown = false;
            };
            
            const handleAudioPlay = () => {
                // Try to play audio
                audio.play().then(() => {
                    musicPrompt.classList.add('hidden');
                }).catch(error => {
                    // If playback fails (e.g., user gesture required or autoplay blocked),
                    // ensure the prompt is visible and log the error.
                    musicPrompt.classList.remove('hidden');
                    console.error("Audio playback failed:", error);
                });
            };

            // --- Event Listeners ---
            document.addEventListener('mousewheel', handleWheel);
            document.addEventListener('mousedown', handleMouseDown);
            document.addEventListener('mousemove', handleMouseMove);
            document.addEventListener('mouseup', handleMouseUp); // Mouse up event
            document.addEventListener('touchstart', handleMouseDown); // Use same logic for touch
            document.addEventListener('touchmove', handleMouseMove);
            document.addEventListener('touchend', handleMouseUp); // Touch end event
            musicPrompt.addEventListener('click', handleAudioPlay); // Event listener for the prompt

            // Hide prompt if music starts by other means (e.g., browser auto-play)
            audio.addEventListener('play', function () {
                musicPrompt.classList.add('hidden');
            });

            // Optionally, show prompt again if audio is paused/stopped
            audio.addEventListener('pause', function () {
                musicPrompt.classList.remove('hidden');
            });

            // Click on an item to center it
            $items.forEach((item, i) => {
                item.addEventListener('click', () => {
                    progress = (i / ($items.length - 1)) * 100; // Calculate progress to center clicked item
                    animate();
                    pauseAutoScroll();
                });
            });

            // --- Initializations ---
            animate();
            startAutoScroll();
        });