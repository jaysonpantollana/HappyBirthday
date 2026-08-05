/* ==========================================
   PARTICLES.JS - Sparkle Trail, Confetti, Hearts
   ========================================== */

const Particles = (() => {
    // ========== SPARKLE TRAIL ==========
    const sparkleCanvas = document.getElementById('sparkle-canvas');
    const sparkleCtx = sparkleCanvas ? sparkleCanvas.getContext('2d') : null;
    let sparkles = [];
    let mouseX = 0, mouseY = 0;
    let sparkleEnabled = true;

    function resizeSparkleCanvas() {
        if (!sparkleCanvas) return;
        sparkleCanvas.width = window.innerWidth;
        sparkleCanvas.height = window.innerHeight;
    }

    function createSparkle(x, y) {
        const colors = ['#FFB6C1', '#FF69B4', '#FFD700', '#FF007F', '#FFD1DC', '#E6E6FA'];
        return {
            x,
            y,
            vx: (Math.random() - 0.5) * 3,
            vy: (Math.random() - 0.5) * 3,
            size: Math.random() * 4 + 2,
            color: colors[Math.floor(Math.random() * colors.length)],
            life: 1,
            decay: Math.random() * 0.02 + 0.015,
            rotation: Math.random() * Math.PI * 2,
            rotSpeed: (Math.random() - 0.5) * 0.2
        };
    }

    function updateSparkles() {
        if (!sparkleCtx) return;
        sparkleCtx.clearRect(0, 0, sparkleCanvas.width, sparkleCanvas.height);

        for (let i = sparkles.length - 1; i >= 0; i--) {
            const s = sparkles[i];
            s.x += s.vx;
            s.y += s.vy;
            s.life -= s.decay;
            s.rotation += s.rotSpeed;

            if (s.life <= 0) {
                sparkles.splice(i, 1);
                continue;
            }

            sparkleCtx.save();
            sparkleCtx.translate(s.x, s.y);
            sparkleCtx.rotate(s.rotation);
            sparkleCtx.globalAlpha = s.life;
            sparkleCtx.fillStyle = s.color;
            sparkleCtx.shadowColor = s.color;
            sparkleCtx.shadowBlur = 8;

            // Draw star shape
            sparkleCtx.beginPath();
            for (let j = 0; j < 4; j++) {
                const angle = (j * Math.PI) / 2;
                sparkleCtx.moveTo(0, 0);
                sparkleCtx.lineTo(
                    Math.cos(angle) * s.size,
                    Math.sin(angle) * s.size
                );
            }
            sparkleCtx.stroke();
            sparkleCtx.lineWidth = 1.5;
            sparkleCtx.stroke();

            // Center dot
            sparkleCtx.beginPath();
            sparkleCtx.arc(0, 0, s.size * 0.4, 0, Math.PI * 2);
            sparkleCtx.fill();

            sparkleCtx.restore();
        }
    }

    function onMouseMove(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (sparkleEnabled) {
            for (let i = 0; i < 2; i++) {
                sparkles.push(createSparkle(
                    mouseX + (Math.random() - 0.5) * 10,
                    mouseY + (Math.random() - 0.5) * 10
                ));
            }
        }
    }

    // ========== CONFETTI ==========
    const confettiCanvas = document.getElementById('confetti-canvas');
    const confettiCtx = confettiCanvas ? confettiCanvas.getContext('2d') : null;
    let confettiPieces = [];
    let confettiActive = false;

    function resizeConfettiCanvas() {
        if (!confettiCanvas) return;
        confettiCanvas.width = window.innerWidth;
        confettiCanvas.height = window.innerHeight;
    }

    function createConfettiPiece() {
        const shapes = ['heart', 'star', 'circle', 'rect'];
        const colors = ['#FFB6C1', '#FF69B4', '#FFD700', '#FF007F', '#E6E6FA', '#FFD1DC', '#98FB98'];
        return {
            x: Math.random() * window.innerWidth,
            y: -20,
            w: Math.random() * 12 + 6,
            h: Math.random() * 8 + 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            shape: shapes[Math.floor(Math.random() * shapes.length)],
            vx: (Math.random() - 0.5) * 4,
            vy: Math.random() * 3 + 2,
            rotation: Math.random() * 360,
            rotSpeed: (Math.random() - 0.5) * 10,
            life: 1,
            decay: 0.002 + Math.random() * 0.003
        };
    }

    function drawConfettiPiece(ctx, p) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;

        switch (p.shape) {
            case 'heart':
                drawHeart(ctx, 0, 0, p.w);
                break;
            case 'star':
                drawMiniStar(ctx, 0, 0, p.w / 2);
                break;
            case 'circle':
                ctx.beginPath();
                ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2);
                ctx.fill();
                break;
            case 'rect':
                ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
                break;
        }
        ctx.restore();
    }

    function drawHeart(ctx, x, y, size) {
        const s = size / 2;
        ctx.beginPath();
        ctx.moveTo(x, y + s * 0.4);
        ctx.bezierCurveTo(x, y - s * 0.2, x - s * 0.6, y - s * 0.6, x - s, y);
        ctx.bezierCurveTo(x - s * 1.4, y + s * 0.4, x, y + s, x, y + s * 1.2);
        ctx.bezierCurveTo(x, y + s, x + s * 1.4, y + s * 0.4, x + s, y);
        ctx.bezierCurveTo(x + s * 0.6, y - s * 0.6, x, y - s * 0.2, x, y + s * 0.4);
        ctx.fill();
    }

    function drawMiniStar(ctx, x, y, r) {
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
            const angle = (i * 4 * Math.PI) / 5 - Math.PI / 2;
            const px = x + r * Math.cos(angle);
            const py = y + r * Math.sin(angle);
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }

    function updateConfetti() {
        if (!confettiCtx) return;
        confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

        for (let i = confettiPieces.length - 1; i >= 0; i--) {
            const p = confettiPieces[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.05;
            p.rotation += p.rotSpeed;
            p.life -= p.decay;

            if (p.life <= 0 || p.y > window.innerHeight + 50) {
                confettiPieces.splice(i, 1);
                continue;
            }

            drawConfettiPiece(confettiCtx, p);
        }

        if (confettiPieces.length === 0 && confettiActive) {
            confettiActive = false;
        }
    }

    function triggerConfetti() {
        confettiActive = true;
        for (let i = 0; i < 150; i++) {
            confettiPieces.push(createConfettiPiece());
        }
    }

    // ========== POPPABLE HEARTS ==========
    let heartCount = 0;

    function spawnPoppableHeart() {
        const container = document.getElementById('pophearts');
        if (!container) return;

        const heart = document.createElement('div');
        heart.className = 'pop-heart';
        heart.textContent = '💖';
        heart.style.left = Math.random() * 90 + 5 + '%';
        heart.style.animationDuration = (Math.random() * 4 + 5) + 's';

        heart.addEventListener('click', (e) => {
            e.stopPropagation();
            heart.classList.add('popped');
            heartCount++;
            const countEl = document.getElementById('heart-count');
            if (countEl) countEl.textContent = heartCount;

            const scoreEl = document.getElementById('heart-score');
            if (scoreEl) scoreEl.classList.add('visible');

            // Spawn mini hearts
            for (let i = 0; i < 5; i++) {
                const mini = document.createElement('div');
                mini.textContent = '💗';
                mini.style.cssText = `
                    position: fixed;
                    left: ${e.clientX}px;
                    top: ${e.clientY}px;
                    font-size: 14px;
                    pointer-events: none;
                    z-index: 9999;
                    --tx: ${(Math.random() - 0.5) * 100}px;
                    --ty: ${(Math.random() - 0.5) * 100 - 50}px;
                    animation: miniHeartBurst 0.6s ease-out forwards;
                `;
                document.body.appendChild(mini);
                setTimeout(() => mini.remove(), 600);
            }

            setTimeout(() => heart.remove(), 400);
        });

        container.appendChild(heart);
        setTimeout(() => {
            if (heart.parentNode) heart.remove();
        }, 10000);
    }

    // ========== POPPABLE BALLOONS ==========
    function spawnPoppableBalloon() {
        const container = document.getElementById('popballoons');
        if (!container) return;

        const balloon = document.createElement('div');
        balloon.className = 'pop-balloon';
        const balloonEmojis = ['🎈', '🩷', '🎀'];
        balloon.textContent = balloonEmojis[Math.floor(Math.random() * balloonEmojis.length)];
        balloon.style.left = Math.random() * 90 + 5 + '%';
        balloon.style.animationDuration = (Math.random() * 5 + 6) + 's';

        balloon.addEventListener('click', (e) => {
            e.stopPropagation();
            balloon.classList.add('popped');

            // Trigger mini confetti burst at click position
            for (let i = 0; i < 12; i++) {
                const piece = createConfettiPiece();
                piece.x = e.clientX;
                piece.y = e.clientY;
                piece.vy = (Math.random() - 0.5) * 6;
                piece.vx = (Math.random() - 0.5) * 8;
                piece.decay = 0.01;
                confettiPieces.push(piece);
            }

            setTimeout(() => balloon.remove(), 400);
        });

        container.appendChild(balloon);
        setTimeout(() => {
            if (balloon.parentNode) balloon.remove();
        }, 12000);
    }

    // ========== INIT ==========
    function init() {
        resizeSparkleCanvas();
        resizeConfettiCanvas();

        window.addEventListener('resize', () => {
            resizeSparkleCanvas();
            resizeConfettiCanvas();
        });

        document.addEventListener('mousemove', onMouseMove);

        // Animation loop
        function animate() {
            updateSparkles();
            updateConfetti();
            requestAnimationFrame(animate);
        }
        animate();

        // Spawn hearts periodically
        setInterval(() => {
            if (!document.getElementById('celebration').classList.contains('hidden')) {
                spawnPoppableHeart();
            }
        }, 3000);

        // Spawn balloons periodically
        setInterval(() => {
            if (!document.getElementById('celebration').classList.contains('hidden')) {
                spawnPoppableBalloon();
            }
        }, 4000);
    }

    return {
        init,
        triggerConfetti
    };
})();
