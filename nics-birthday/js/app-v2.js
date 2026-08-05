/* ==========================================
   APP.JS - Main Application Logic
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ========== DOM ELEMENTS ==========
    const welcomeGate = document.getElementById('welcome-gate');
    const celebration = document.getElementById('celebration');
    const enterBtn = document.getElementById('enter-btn');
    const replayBtn = document.getElementById('replay-btn');
    const confettiBtn = document.getElementById('confetti-btn');
    const cardContainer = document.getElementById('card-container');
    const cardMessage = document.getElementById('card-message');

    // ========== FLOATING HEARTS (Landing) ==========
    function createFloatingHearts() {
        const container = document.getElementById('floating-hearts');
        if (!container) return;

        const hearts = ['💖', '💗', '💕', '💓', '💞', '💘', '❤️', '🩷'];

        for (let i = 0; i < 20; i++) {
            const heart = document.createElement('div');
            heart.className = 'floating-heart';
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.fontSize = (Math.random() * 16 + 14) + 'px';
            heart.style.animationDuration = (Math.random() * 6 + 5) + 's';
            heart.style.animationDelay = (Math.random() * 8) + 's';
            container.appendChild(heart);
        }
    }

    // ========== TWINKLING STARS (Landing) ==========
    function createTwinklingStars() {
        const container = document.getElementById('twinkling-stars');
        if (!container) return;

        for (let i = 0; i < 50; i++) {
            const star = document.createElement('div');
            star.className = 'twinkle-star';
            star.style.left = Math.random() * 100 + '%';
            star.style.top = Math.random() * 100 + '%';
            star.style.animationDuration = (Math.random() * 2 + 1.5) + 's';
            star.style.animationDelay = (Math.random() * 3) + 's';
            star.style.width = (Math.random() * 3 + 2) + 'px';
            star.style.height = star.style.width;
            container.appendChild(star);
        }
    }

    // ========== ENTER BUTTON RIPPLE ==========
    if (enterBtn) {
        enterBtn.addEventListener('click', function (e) {
            // Start music IMMEDIATELY on user click (browser policy requires this)
            console.log('Enter clicked - starting music...');
            Music.play();

            // Ripple effect
            const ripple = this.querySelector('.btn-ripple');
            if (ripple) {
                ripple.classList.add('active');
                setTimeout(() => ripple.classList.remove('active'), 600);
            }

            // Transition to celebration
            setTimeout(() => {
                welcomeGate.style.animation = 'gateExit 0.8s ease-in forwards';
                setTimeout(() => {
                    welcomeGate.classList.add('hidden');
                    celebration.classList.remove('hidden');
                    celebration.style.animation = 'celebrationEnter 1s ease-out';
                    startCelebration();
                }, 800);
            }, 300);
        });
    }

    // ========== START CELEBRATION ==========
    let celebrationStarted = false;

    function startCelebration() {
        if (celebrationStarted) return;
        celebrationStarted = true;

        // Start fireworks
        Fireworks.start();

        // Start flower animation after delay
        setTimeout(() => Flower.animate(), 1500);

        // Show card with delay
        if (cardContainer) {
            cardContainer.style.animation = 'cardSlideIn 0.8s ease-out 3s both';
        }

        // Start typewriter after card appears
        setTimeout(() => {
            startTypewriter();
        }, 4000);

        // Start music on user interaction
        Music.startOnInteraction();

        // Trigger initial confetti
        setTimeout(() => {
            Particles.triggerConfetti();
        }, 2000);
    }

    // ========== TYPEWRITER EFFECT ==========
    const BIRTHDAY_MESSAGE = `Dear Nics,

On this special day, I want you to know how truly amazing you are! Your smile lights up every room, and your kindness touches everyone around you.

May this birthday bring you all the love, joy, and happiness your heart can hold. You deserve every beautiful thing this world has to offer!

Wishing you a day as wonderful and special as you are. May all your dreams come true this year!

Stay wonderful, stay amazing, always! 🌸

With all my love ❤️`;

    let typewriterIndex = 0;
    let typewriterInterval = null;

    function startTypewriter() {
        if (!cardMessage) return;
        cardMessage.innerHTML = '';
        typewriterIndex = 0;

        const cursor = document.createElement('span');
        cursor.className = 'cursor';

        typewriterInterval = setInterval(() => {
            if (typewriterIndex < BIRTHDAY_MESSAGE.length) {
                const char = BIRTHDAY_MESSAGE.charAt(typewriterIndex);
                if (char === '\n') {
                    cardMessage.appendChild(document.createElement('br'));
                } else {
                    cardMessage.appendChild(document.createTextNode(char));
                }
                typewriterIndex++;
                cardMessage.appendChild(cursor);

                // Scroll to bottom of message
                cardMessage.scrollTop = cardMessage.scrollHeight;
            } else {
                clearInterval(typewriterInterval);
                // Remove cursor after done
                setTimeout(() => cursor.remove(), 2000);
            }
        }, 45);
    }

    // ========== CONFETTI BUTTON ==========
    if (confettiBtn) {
        confettiBtn.addEventListener('click', () => {
            Particles.triggerConfetti();
            confettiBtn.style.transform = 'scale(1.3) rotate(20deg)';
            setTimeout(() => {
                confettiBtn.style.transform = '';
            }, 300);
        });
    }

    // ========== REPLAY BUTTON ==========
    if (replayBtn) {
        replayBtn.addEventListener('click', () => {
            celebrationStarted = false;

            // Reset flower
            Flower.reset();

            // Reset card
            if (cardMessage) {
                cardMessage.innerHTML = '';
                clearInterval(typewriterInterval);
            }
            if (cardContainer) {
                cardContainer.style.animation = '';
            }

            // Stop and restart fireworks
            Fireworks.stop();
            setTimeout(() => Fireworks.start(), 500);

            // Restart flower animation
            setTimeout(() => Flower.animate(), 1500);

            // Restart typewriter
            setTimeout(() => startTypewriter(), 3000);

            // Confetti burst
            Particles.triggerConfetti();
        });
    }

    // ========== PARALLAX ON LANDING ==========
    if (welcomeGate) {
        welcomeGate.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 20;
            const y = (e.clientY / window.innerHeight - 0.5) * 20;

            const content = welcomeGate.querySelector('.welcome-content');
            if (content) {
                content.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
            }
        });
    }

    // ========== INIT ==========
    Particles.init();
    Fireworks.init();
    Flower.init();
    Music.init();

    createFloatingHearts();
    createTwinklingStars();
});
