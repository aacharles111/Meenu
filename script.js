document.addEventListener('DOMContentLoaded', () => {
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    const successOverlay = document.getElementById('success-overlay');

    // Yes Button Click
    yesBtn.addEventListener('click', () => {
        successOverlay.classList.remove('hidden');
        // Small delay to allow display:block to apply before opacity transition if we were strictly using display:none
        // But here we use 'visible' class for opacity
        requestAnimationFrame(() => {
            successOverlay.classList.add('visible');
        });

        createConfetti();
    });

    // No Button Interaction (Run away)
    // Use mouseover for desktop and touchstart for mobile
    ['mouseover', 'touchstart'].forEach(eventType => {
        noBtn.addEventListener(eventType, (e) => {
            // Prevent default touch behavior
            if (e.type === 'touchstart') e.preventDefault();

            moveButton(noBtn);
        });
    });

    function moveButton(btn) {
        // Get container dimensions
        const container = document.querySelector('.main-container');
        const containerRect = container.getBoundingClientRect();

        // Button dimensions
        const btnRect = btn.getBoundingClientRect();

        // Calculate available area (keep it somewhat near the center but random)
        // We'll use a safer fixed range relative to viewport to ensure it doesn't go offscreen
        const padding = 20;

        // Viewport dimensions
        const vw = window.innerWidth;
        const vh = window.innerHeight;

        // Random new position within the viewport, minus button size and padding
        const maxLeft = vw - btnRect.width - padding;
        const maxTop = vh - btnRect.height - padding;

        const newLeft = Math.random() * (maxLeft - padding) + padding;
        const newTop = Math.random() * (maxTop - padding) + padding;

        // Apply fixed positioning to move it freely
        btn.style.position = 'fixed';
        btn.style.left = `${newLeft}px`;
        btn.style.top = `${newTop}px`;

        // Add a funny rotation
        const randomRot = (Math.random() - 0.5) * 30;
        btn.style.transform = `rotate(${randomRot}deg)`;
    }

    // Confetti Effect
    function createConfetti() {
        const colors = ['#ff4d6d', '#c9184a', '#ffffff', '#ffb3c1'];
        const confettiCount = 150;

        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.zIndex = '999';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = -20 + 'px';
            confetti.style.width = Math.random() * 10 + 5 + 'px';
            confetti.style.height = Math.random() * 10 + 5 + 'px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.borderRadius = '2px';

            // Random animation duration and delay
            const duration = Math.random() * 3 + 2;
            const delay = Math.random() * 2;

            confetti.style.transition = `top ${duration}s ease-in, transform ${duration}s linear, opacity ${duration}s`;

            document.body.appendChild(confetti);

            // Trigger animation
            setTimeout(() => {
                confetti.style.top = '110vh';
                confetti.style.transform = `rotate(${Math.random() * 720}deg) translateX(${Math.random() * 100 - 50}px)`;
                confetti.style.opacity = '0';
            }, delay * 100);

            // Cleanup
            setTimeout(() => {
                confetti.remove();
            }, (duration + delay) * 1000);
        }
    }
});
