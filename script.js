document.addEventListener('DOMContentLoaded', () => {
    // --- Carousel Variables ---
    let progress = 0;
    let startX = 0;
    let active = 0;
    let isDown = false;

    // --- Constants ---
    const speedWheel = 0.02;
    const speedDrag = -0.1;

    // --- Element Selectors ---
    const $items = document.querySelectorAll('.carousel-item');
    const $cursors = document.querySelectorAll('.cursor');
    const musicPrompt = document.getElementById('music-prompt');
    const audio = document.getElementById('birthday-audio');

    // --- Functions ---
    const getZindex = (array, index) =>
        array.map((_, i) => (index === i ? array.length : array.length - Math.abs(index - i)));

    const displayItems = (item, index, active) => {
        const zIndex = getZindex([...$items], active)[index];
        item.style.setProperty('--zIndex', zIndex);
        item.style.setProperty('--active', (index - active) / $items.length);
    };

    const animate = () => {
        progress = Math.max(0, Math.min(progress, 100));
        active = Math.round(progress / 100 * ($items.length - 1));
        $items.forEach((item, index) => displayItems(item, index, active));
    };

    // --- Auto Scroll ---
    let autoScrollInterval = null;
    let autoScrollPaused = false;

    function startAutoScroll() {
        if (autoScrollInterval) clearInterval(autoScrollInterval);
        autoScrollInterval = setInterval(() => {
            if (!autoScrollPaused) {
                progress += 100 / ($items.length * 10);
                if (progress > 100) progress = 0;
                animate();
            }
        }, 100);
    }

    function pauseAutoScroll() {
        autoScrollPaused = true;
        if (autoScrollInterval) clearInterval(autoScrollInterval);
        setTimeout(() => {
            autoScrollPaused = false;
            startAutoScroll();
        }, 5000);
    }

    // --- Event Handlers ---
    const handleWheel = e => {
        const wheelProgress = e.deltaY * speedWheel;
        progress += wheelProgress;
        animate();
        pauseAutoScroll();
    };

    const handleMouseMove = (e) => {
        if (e.type === 'mousemove') {
            $cursors.forEach(($cursor) => {
                $cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
            });
        }
        if (!isDown) return;
        const x = e.clientX || (e.touches && e.touches[0].clientX);
        const mouseProgress = (x - startX) * speedDrag;
        progress += mouseProgress;
        startX = x;
        animate();
    };

    const handleMouseDown = e => {
        isDown = true;
        startX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
        pauseAutoScroll();
    };

    const handleMouseUp = () => {
        isDown = false;
    };

    const handleAudioPlay = () => {
        audio.play().then(() => {
            musicPrompt.classList.add('hidden');
        }).catch(error => {
            musicPrompt.classList.remove('hidden');
            console.error("Audio playback failed:", error);
        });
    };

    // --- Event Listeners ---
    document.addEventListener('mousewheel', handleWheel);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('touchstart', handleMouseDown);
    document.addEventListener('touchmove', handleMouseMove);
    document.addEventListener('touchend', handleMouseUp);
    if (musicPrompt) musicPrompt.addEventListener('click', handleAudioPlay);

    if (audio) {
        audio.addEventListener('play', function () {
            musicPrompt.classList.add('hidden');
        });
        audio.addEventListener('pause', function () {
            musicPrompt.classList.remove('hidden');
        });
    }

    // --- Item Click Handler ---
    $items.forEach((item, i) => {
        item.addEventListener('click', () => {
            progress = (i / ($items.length - 1)) * 100;
            animate();
            pauseAutoScroll();
        });
    });

    // --- Initializations ---
    animate();
    startAutoScroll();

    // Show body after DOM is ready (fix for visibility:hidden in CSS)
    document.body.style.visibility = "visible";
});