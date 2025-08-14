const carouselData = [
    { num: '01', title: 'Happy Birthday Uzair! 🎂 Hope your day is filled with cake and fun!', img: 'images/1.jpg' },
    { num: '02', title: 'Wishing you a magical birthday full of balloons and surprises! 🎈', img: 'images/2.jpg' },
    { num: '03', title: 'Hope your day is as bright and colorful as a rainbow! 🌈', img: 'images/3.jpg' },
    { num: '04', title: 'May your birthday be filled with giggles, games, and gifts! 🎁', img: 'images/4.jpg' },
    { num: '05', title: 'Wishing you a day of adventure and lots of playtime! 🚀', img: 'images/5.jpg' },
    { num: '06', title: 'May your birthday be filled with your favorite cartoons and treats! 🍭', img: 'images/6.jpg' },
    { num: '07', title: 'You are a superstar! 🌟 Wishing you a birthday full of smiles!', img: 'images/7.jpg' },
    { num: '08', title: 'Hope you get the coolest toys and the yummiest cake! 🧸', img: 'images/8.jpg' },
    { num: '09', title: 'Wishing you a birthday full of laughter and silly faces! 😄', img: 'images/9.jpg' },
    { num: '10', title: 'May your birthday be as awesome as your favorite superhero! 🦸‍♂️', img: 'images/10.jpg' },
    { num: '11', title: 'Have a roaring good time on your birthday, little champ! 🦖', img: 'images/11.jpg' },
    { num: '12', title: 'Wishing you a birthday filled with magic and fairy dust! 🧚', img: 'images/12.jpg' },
    { num: '13', title: 'May your day be packed with fun, friends, and lots of cake! 🎂', img: 'images/13.jpg' },
    { num: '14', title: 'Hope you have a birthday that\'s out of this world! 🪐', img: 'images/14.jpg' },
    { num: '15', title: 'Wishing you a day full of giggles, games, and goodies! 🍬', img: 'images/15.jpg' },
    { num: '16', title: 'May your birthday sparkle with fun and adventure! ✨', img: 'images/16.jpg' },
    { num: '17', title: 'You\'re the coolest kid around! Have a super fun birthday! 😎', img: 'images/17.jpg' },
    { num: '18', title: 'Hope your birthday is filled with your favorite games and treats! 🎮', img: 'images/18.jpg' },
    { num: '19', title: 'Wishing you a birthday adventure with lots of surprises! 🎉', img: 'images/19.jpg' },
    { num: '20', title: 'May your birthday be filled with joy and laughter! 😊', img: 'images/20.jpg' },
    { num: '21', title: 'Wishing you a fantastic birthday, full of fun and surprises! 🥳', img: 'images/21.jpg' },
    { num: '22', title: 'Hope your special day is as amazing as you are! ✨', img: 'images/22.jpg' },
    { num: '23', title: 'Happy Birthday! May all your wishes come true! 🎂', img: 'images/23.jpg' },
    { num: '24', title: 'Sending you lots of love and birthday cheer! ❤️', img: 'images/24.jpg' },
    { num: '25', title: 'Have the happiest of birthdays, Uzair! 🎉', img: 'images/25.jpg' }
]; 

// --- Function to Generate Carousel Items from Data ---
const generateCarouselItems = (container) => {
    // Use map and join for a clean and efficient way to build the HTML string
    const itemsHTML = carouselData.map(itemData => `
        <div class="carousel-item">
            <div class="carousel-box">
                <div class="title">${itemData.title}</div>
                <div class="num">${itemData.num}</div>
                <img src="${itemData.img}" alt="Birthday image ${itemData.num}">
            </div>
        </div>
    `).join('');

    // Append the generated items to the carousel container
    container.insertAdjacentHTML('beforeend', itemsHTML);
};

window.onload = () => {
        const loader = document.getElementById('loader');
        const audio = document.getElementById('birthday-audio');

        // --- Music Handler ---
        const playMusic = async () => {
            try {
                // Unmute the audio first (required for autoplay to work)
                audio.muted = false;
                audio.volume = 0.7; // Set a comfortable volume
                
                // Try to play immediately
                await audio.play();
                console.log("Music started playing automatically!");
            } catch (error) {
                console.log("Auto-play blocked, waiting for user interaction...");
                // If auto-play fails, set up user interaction listeners
                setupMusicTriggers();
            }
        };

        // Fallback music triggers for when auto-play is blocked
        const setupMusicTriggers = () => {
            const musicTriggers = [
                'click',
                'touchstart',
                'keydown',
                'wheel',
                'mousedown'
            ];

            const startMusicOnInteraction = () => {
                // Unmute and set volume before playing
                audio.muted = false;
                audio.volume = 0.7;
                
                audio.play().then(() => {
                    console.log("Music started on user interaction!");
                    // Remove all listeners once music starts
                    musicTriggers.forEach(event => {
                        document.removeEventListener(event, startMusicOnInteraction);
                    });
                }).catch(err => {
                    console.error("Failed to play music:", err);
                });
            };

            // Add listeners for various user interactions
            musicTriggers.forEach(event => {
                document.addEventListener(event, startMusicOnInteraction, { once: true });
            });

            // Also try to play when the carousel is interacted with
            $carousel.addEventListener('click', startMusicOnInteraction, { once: true });
            $carousel.addEventListener('touchstart', startMusicOnInteraction, { once: true });
            
            // Add a visible play button or instruction for users
            addMusicPlayButton();
        };

        // Add a visible play button for users to click
        const addMusicPlayButton = () => {
            const playButton = document.createElement('div');
            playButton.innerHTML = '🎵 Click to Play Music 🎵';
            playButton.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: rgba(255, 192, 203, 0.9);
                color: white;
                padding: 10px 15px;
                border-radius: 25px;
                cursor: pointer;
                font-family: 'Roboto', sans-serif;
                font-weight: bold;
                z-index: 1000;
                box-shadow: 0 4px 8px rgba(0,0,0,0.2);
                transition: all 0.3s ease;
            `;
            
            playButton.addEventListener('click', () => {
                audio.muted = false;
                audio.volume = 0.7;
                audio.play().then(() => {
                    playButton.style.display = 'none';
                    // Restart auto-scroll after music starts
                    restartAutoScroll();
                }).catch(err => {
                    console.error("Failed to play music:", err);
                });
            });
            
            playButton.addEventListener('mouseenter', () => {
                playButton.style.transform = 'scale(1.1)';
                playButton.style.background = 'rgba(255, 182, 193, 0.95)';
            });
            
            playButton.addEventListener('mouseleave', () => {
                playButton.style.transform = 'scale(1)';
                playButton.style.background = 'rgba(255, 192, 203, 0.9)';
            });
            
            document.body.appendChild(playButton);
        };

        // Function to restart auto-scroll
        const restartAutoScroll = () => {
            // Clear any existing interval
            if (autoScrollInterval) {
                clearInterval(autoScrollInterval);
                autoScrollInterval = null;
            }
            
            // Reset user interaction flag to allow auto-scroll
            userInteracted = false;
            
            // Restart auto-scroll
            startAutoScroll();
            console.log("Auto-scroll restarted!");
        };

        // Attempt to play music automatically on load
        playMusic();

        // --- Carousel Variables ---
        const $carousel = document.querySelector('.carousel');
        let progress = 0;
        let startX = 0;
        let active = 0;
        let isDown = false;
        let autoScrollInterval;
        let userInteracted = false;
        let rafId;
        let currentProgress;

        // --- Constants ---
        const speedWheel = 0.02;
        const speedDrag = -0.12;
        generateCarouselItems($carousel);
        
        // 2. Dynamically set the total number of items for CSS calculations
        document.documentElement.style.setProperty('--items', carouselData.length);

        // 3. Now that items exist, we can select them
        const $items = document.querySelectorAll('.carousel-item');

        // Hide the loader after a short delay to ensure content is ready
        setTimeout(() => { 
            loader.style.opacity = '0'; 
            loader.style.visibility = 'hidden'; 
            
            // Start auto-scroll after content is loaded
            startAutoScroll();
        }, 200);

        // --- Functions ---
        const stopAutoScroll = () => {
            // Only stop auto-scroll if user has actually interacted with carousel items
            // Don't stop on general page interactions like wheel scrolling
            if (autoScrollInterval) {
                clearInterval(autoScrollInterval);
                autoScrollInterval = null;
            }
        };

        const startAutoScroll = () => {
            // Only start auto-scroll if it's not already running and user hasn't manually interacted
            if (!autoScrollInterval && !userInteracted) {
                autoScrollInterval = setInterval(autoScroll, 2500);
                console.log("Auto-scroll started!");
            }
        };

        const pauseAutoScroll = () => {
            if (autoScrollInterval) {
                clearInterval(autoScrollInterval);
                autoScrollInterval = null;
                console.log("Auto-scroll paused on hover");
            }
        };

        const resumeAutoScroll = () => {
            if (!autoScrollInterval && !userInteracted) {
                autoScrollInterval = setInterval(autoScroll, 2500);
                console.log("Auto-scroll resumed after hover");
            }
        };

        const getZindex = (array, index) =>
            array.map((_, i) => (index === i ? array.length : array.length - Math.abs(index - i)));

        const displayItems = (item, index, active) => {
            const zIndex = getZindex([...$items], active)[index];
            item.style.setProperty('--zIndex', zIndex);
            item.style.setProperty('--active', (index - active) / $items.length);
            item.style.setProperty('--abs-active', Math.abs(index - active) / $items.length);
        };

        const animate = () => {
            progress = Math.max(0, Math.min(progress, 100));
            active = Math.floor(progress / 100 * ($items.length - 1));
            $items.forEach((item, index) => displayItems(item, index, active));
        };
        
        // IMPROVEMENT: Animation loop for smooth dragging
        const animationLoop = () => {
            if (isDown) {
                progress += (currentProgress - progress) * 0.1; // Apply smoothing/easing
                animate();
                rafId = requestAnimationFrame(animationLoop); // Continue the animation loop
            }
        };

        // --- Event Handlers ---
        const handleWheel = e => {
            // Only stop auto-scroll temporarily, don't mark as user interacted
            if (autoScrollInterval) {
                clearInterval(autoScrollInterval);
                autoScrollInterval = null;
                // Restart auto-scroll after a short delay
                setTimeout(() => {
                    if (!userInteracted) {
                        startAutoScroll();
                    }
                }, 1000);
            }
            progress += e.deltaY * speedWheel;
            animate();
        };

        const handleMouseMove = (e) => {
            if (!isDown) return;
            const x = e.clientX || (e.touches && e.touches[0].clientX) || 0;
            const mouseProgress = (x - startX) * speedDrag;
            // Instead of directly setting progress, update currentProgress for the animation loop
            currentProgress += mouseProgress;
            startX = x;
        };

        const handleMouseDown = e => {
            // Only stop auto-scroll temporarily during drag
            if (autoScrollInterval) {
                clearInterval(autoScrollInterval);
                autoScrollInterval = null;
            }
            isDown = true;
            $carousel.style.pointerEvents = 'all';
            startX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
            currentProgress = progress; // Initialize currentProgress with the current progress
            cancelAnimationFrame(rafId); // Cancel any previous animation frame
            rafId = requestAnimationFrame(animationLoop); // Start the smooth animation loop
        };

        const handleMouseUp = () => {
            isDown = false;
            $carousel.style.pointerEvents = 'none';
            cancelAnimationFrame(rafId); // Stop the animation loop
            
            // Resume auto-scroll after drag ends (if user hasn't manually interacted)
            if (!userInteracted) {
                setTimeout(() => {
                    startAutoScroll();
                }, 500);
            }
        };
        
        // --- Event Listeners ---
        // IMPROVEMENT: Added { passive: true } for better scroll performance on touch devices and removed redundant listeners
        document.addEventListener('wheel', handleWheel, { passive: true });
        document.addEventListener('mousedown', handleMouseDown);
        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);
        document.addEventListener('touchstart', handleMouseDown, { passive: true }); // Use handleMouseDown for touchstart
        document.addEventListener('touchmove', handleMouseMove, { passive: true }); // Use handleMouseMove for touchmove
        document.addEventListener('touchend', handleMouseUp); // Use handleMouseUp for touchend

        $items.forEach((item, i) => {
            item.addEventListener('click', () => {
                // Mark that user has manually interacted with carousel
                userInteracted = true;
                
                // Stop current auto-scroll
                if (autoScrollInterval) {
                    clearInterval(autoScrollInterval);
                    autoScrollInterval = null;
                }
                
                // Prevent click from firing during a drag action
                if (Math.abs(progress - currentProgress) > 1) return; // Only trigger click if not dragging
                
                progress = (i / ($items.length - 1)) * 100;
                animate();
                
                // Restart auto-scroll after manual navigation
                setTimeout(() => {
                    if (userInteracted) {
                        startAutoScroll();
                    }
                }, 1000);
            });
        });

        // --- Initializations ---
        animate(); // Initial display of items

        const autoScroll = () => {
            if (!userInteracted) {
                const itemSlice = 100 / ($items.length - 1); 
                const nextProgress = (progress + itemSlice) % 100; 

                progress = nextProgress;
                animate(); // Animate to the new progress
            }
        };
        
        // Auto-scroll is now started in the loader timeout to ensure content is ready

        $carousel.addEventListener('mouseenter', () => {
            pauseAutoScroll();
        });

        $carousel.addEventListener('mouseleave', () => {
            resumeAutoScroll();
        });

        // Fix for mobile autoscroll: Stop autoscroll on touchstart on the carousel itself
        $carousel.addEventListener('touchstart', (e) => {
            stopAutoScroll();
        });
    };