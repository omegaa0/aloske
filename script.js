// ===== FLOATING HEARTS BACKGROUND =====
const heartsContainer = document.getElementById('heartsContainer');
const heartEmojis = ['💕', '💗', '💖', '💝', '💘', '❤️', '💓', '💞', '🩷', '🤍'];

function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];

    // Random position and properties
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
    heart.style.animationDuration = (Math.random() * 5 + 8) + 's';
    heart.style.animationDelay = Math.random() * 2 + 's';

    heartsContainer.appendChild(heart);

    // Remove heart after animation
    setTimeout(() => {
        heart.remove();
    }, 15000);
}

// Create hearts periodically
setInterval(createFloatingHeart, 500);

// Initial hearts
for (let i = 0; i < 10; i++) {
    setTimeout(createFloatingHeart, i * 200);
}

// ===== ENVELOPE CLICK =====
const envelope = document.getElementById('envelope');
const loveLetter = document.getElementById('loveLetter');
const messageContent = document.getElementById('messageContent');

envelope.addEventListener('click', () => {
    // Animate envelope opening
    envelope.style.transform = 'scale(1.1)';

    setTimeout(() => {
        envelope.style.transform = 'scale(0)';
        envelope.style.opacity = '0';

        setTimeout(() => {
            loveLetter.classList.add('hidden');
            messageContent.classList.remove('hidden');

            // Play a subtle sound effect if available
            playHeartSound();
        }, 300);
    }, 200);
});

// ===== FORGIVE BUTTON =====
const forgiveBtn = document.getElementById('forgiveBtn');
const celebration = document.getElementById('celebration');

forgiveBtn.addEventListener('click', () => {
    // Button animation
    forgiveBtn.style.transform = 'scale(0.95)';

    setTimeout(() => {
        messageContent.classList.add('hidden');
        celebration.classList.remove('hidden');

        // Start confetti
        startConfetti();

        // Create more floating hearts
        for (let i = 0; i < 20; i++) {
            setTimeout(createFloatingHeart, i * 100);
        }
    }, 200);
});

// ===== CONFETTI =====
function startConfetti() {
    const confettiContainer = document.getElementById('confettiContainer');
    const colors = ['#ff6b9d', '#ff8fab', '#ffc2d1', '#ffb3c6', '#ff85a2', '#ffd6e0', '#fff0f5', '#ffe5ec'];
    const shapes = ['❤️', '💕', '💗', '💖', '✨', '⭐', '🌟', '💫'];

    function createConfetti() {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';

        // Random choice between shape emoji or colored square
        if (Math.random() > 0.5) {
            confetti.textContent = shapes[Math.floor(Math.random() * shapes.length)];
            confetti.style.fontSize = (Math.random() * 15 + 15) + 'px';
            confetti.style.width = 'auto';
            confetti.style.height = 'auto';
        } else {
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            confetti.style.width = (Math.random() * 10 + 5) + 'px';
            confetti.style.height = (Math.random() * 10 + 5) + 'px';
        }

        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';

        confettiContainer.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 4000);
    }

    // Create lots of confetti
    for (let i = 0; i < 100; i++) {
        setTimeout(createConfetti, i * 30);
    }

    // Continue creating confetti
    const confettiInterval = setInterval(() => {
        for (let i = 0; i < 5; i++) {
            createConfetti();
        }
    }, 200);

    // Stop after 10 seconds
    setTimeout(() => {
        clearInterval(confettiInterval);
    }, 10000);
}

// ===== SOUND EFFECTS (Optional) =====
function playHeartSound() {
    // Create a simple audio context for a soft sound
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = 800;
        oscillator.type = 'sine';

        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.3);
    } catch (e) {
        // Audio not supported, that's okay
    }
}

// ===== SPARKLE CURSOR EFFECT =====
document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.95) {
        createSparkle(e.clientX, e.clientY);
    }
});

function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.textContent = '✨';
    sparkle.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        font-size: 15px;
        pointer-events: none;
        z-index: 9999;
        animation: sparkleAnim 1s ease-out forwards;
    `;

    document.body.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, 1000);
}

// Add sparkle animation to stylesheet
const style = document.createElement('style');
style.textContent = `
    @keyframes sparkleAnim {
        0% {
            opacity: 1;
            transform: scale(1) translateY(0);
        }
        100% {
            opacity: 0;
            transform: scale(0) translateY(-30px);
        }
    }
`;
document.head.appendChild(style);

// ===== EASTER EGG: KONAMI CODE =====
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);

    if (konamiCode.join(',') === konamiSequence.join(',')) {
        // Extra love explosion!
        for (let i = 0; i < 50; i++) {
            setTimeout(createFloatingHeart, i * 50);
        }

        document.body.style.animation = 'rainbowBg 3s ease';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 3000);
    }
});

// Rainbow background animation for easter egg
const rainbowStyle = document.createElement('style');
rainbowStyle.textContent = `
    @keyframes rainbowBg {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(rainbowStyle);

console.log('💕 Bu site seni affetmesi için yapıldı... 💕');
console.log('🌹 Umarım işe yarar! 🌹');
