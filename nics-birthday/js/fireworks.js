/* ==========================================
   FIREWORKS.JS - Canvas Fireworks Display
   ========================================== */

const Fireworks = (() => {
    const canvas = document.getElementById('fireworks-canvas');
    const ctx = canvas ? canvas.getContext('2d') : null;
    let fireworks = [];
    let particles = [];
    let animationId = null;
    let active = false;

    const COLORS = [
        '#FFB6C1', '#FF69B4', '#FFD700', '#FF007F',
        '#FFD1DC', '#E6E6FA', '#FFFFFF', '#FF1493',
        '#FFC0CB', '#FFB7D5'
    ];

    function resize() {
        if (!canvas) return;
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    // ========== FIREWORK ==========
    class Firework {
        constructor(sx, sy, tx, ty) {
            this.x = sx;
            this.y = sy;
            this.tx = tx;
            this.ty = ty;
            this.distToTarget = Math.sqrt((tx - sx) ** 2 + (ty - sy) ** 2);
            this.distTraveled = 0;
            this.coordinates = [];
            this.coordinateCount = 3;
            while (this.coordinateCount--) {
                this.coordinates.push([this.x, this.y]);
            }
            this.angle = Math.atan2(ty - sy, tx - sx);
            this.speed = 3;
            this.acceleration = 1.05;
            this.brightness = Math.random() * 30 + 50;
            this.targetRadius = 1;
            this.type = Math.floor(Math.random() * 4); // 0: classic, 1: heart, 2: flower, 3: star
        }

        update(index) {
            this.coordinates.pop();
            this.coordinates.unshift([this.x, this.y]);
            this.speed *= this.acceleration;
            const vx = Math.cos(this.angle) * this.speed;
            const vy = Math.sin(this.angle) * this.speed;
            this.distTraveled = Math.sqrt(
                (this.x + vx - this.coordinates[this.coordinates.length - 1][0]) ** 2 +
                (this.y + vy - this.coordinates[this.coordinates.length - 1][1]) ** 2
            );

            if (this.distTraveled >= this.distToTarget) {
                createParticles(this.tx, this.ty, this.type);
                fireworks.splice(index, 1);
            } else {
                this.x += vx;
                this.y += vy;
            }
        }

        draw() {
            ctx.beginPath();
            ctx.moveTo(
                this.coordinates[this.coordinates.length - 1][0],
                this.coordinates[this.coordinates.length - 1][1]
            );
            ctx.lineTo(this.x, this.y);
            ctx.strokeStyle = COLORS[Math.floor(Math.random() * COLORS.length)];
            ctx.lineWidth = 2;
            ctx.stroke();
        }
    }

    // ========== PARTICLE ==========
    class Particle {
        constructor(x, y, type) {
            this.x = x;
            this.y = y;
            this.coordinates = [];
            this.coordinateCount = 5;
            while (this.coordinateCount--) {
                this.coordinates.push([this.x, this.y]);
            }
            this.type = type;

            if (type === 1) {
                // Heart shape
                this.angle = Math.random() * Math.PI * 2;
                this.speed = Math.random() * 5 + 2;
                // Heart parametric
                const t = Math.random() * Math.PI * 2;
                this.vx = 16 * Math.pow(Math.sin(t), 3) * 0.3;
                this.vy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 0.3;
                this.speed = Math.random() * 0.5 + 0.5;
            } else if (type === 2) {
                // Flower petals
                const petalAngle = Math.floor(Math.random() * 6) * (Math.PI / 3);
                const petalSpeed = Math.random() * 3 + 1;
                this.vx = Math.cos(petalAngle) * petalSpeed;
                this.vy = Math.sin(petalAngle) * petalSpeed;
            } else if (type === 3) {
                // Star shower
                const starAngle = Math.random() * Math.PI * 2;
                const starSpeed = Math.random() * 4 + 2;
                this.vx = Math.cos(starAngle) * starSpeed;
                this.vy = Math.sin(starAngle) * starSpeed;
                this.gravity = 0.03;
            } else {
                // Classic burst
                const angle = Math.random() * Math.PI * 2;
                const speed = Math.random() * 6 + 1;
                this.vx = Math.cos(angle) * speed;
                this.vy = Math.sin(angle) * speed;
            }

            this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
            this.gravity = this.gravity || 0.05;
            this.friction = 0.96;
            this.life = 1;
            this.decay = Math.random() * 0.015 + 0.01;
        }

        update(index) {
            this.coordinates.pop();
            this.coordinates.unshift([this.x, this.y]);
            this.vx *= this.friction;
            this.vy *= this.friction;
            this.vy += this.gravity;
            this.x += this.vx;
            this.y += this.vy;
            this.life -= this.decay;

            if (this.life <= 0) {
                particles.splice(index, 1);
            }
        }

        draw() {
            ctx.beginPath();
            ctx.moveTo(
                this.coordinates[this.coordinates.length - 1][0],
                this.coordinates[this.coordinates.length - 1][1]
            );
            ctx.lineTo(this.x, this.y);
            ctx.strokeStyle = this.color;
            ctx.lineWidth = 2;
            ctx.globalAlpha = this.life;
            ctx.stroke();
            ctx.globalAlpha = 1;

            // Draw glow
            ctx.beginPath();
            ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.globalAlpha = this.life * 0.5;
            ctx.fill();
            ctx.globalAlpha = 1;
        }
    }

    function createParticles(x, y, type) {
        const count = type === 1 ? 30 : type === 3 ? 40 : 50;
        for (let i = 0; i < count; i++) {
            particles.push(new Particle(x, y, type));
        }
    }

    function launchFirework() {
        if (!canvas) return;
        const sx = canvas.width / 2 + (Math.random() - 0.5) * canvas.width * 0.6;
        const sy = canvas.height;
        const tx = Math.random() * canvas.width * 0.8 + canvas.width * 0.1;
        const ty = Math.random() * canvas.height * 0.5 + canvas.height * 0.1;
        fireworks.push(new Firework(sx, sy, tx, ty));
    }

    function animate() {
        if (!ctx || !active) return;
        animationId = requestAnimationFrame(animate);

        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.globalCompositeOperation = 'lighter';

        let i = fireworks.length;
        while (i--) {
            fireworks[i].draw();
            fireworks[i].update(i);
        }

        i = particles.length;
        while (i--) {
            particles[i].draw();
            particles[i].update(i);
        }

        // Auto-launch fireworks
        if (Math.random() < 0.03) {
            launchFirework();
        }

        // Occasional double
        if (Math.random() < 0.01) {
            launchFirework();
            setTimeout(launchFirework, 200);
        }
    }

    function start() {
        if (active) return;
        active = true;
        resize();
        animate();

        // Initial burst
        for (let i = 0; i < 3; i++) {
            setTimeout(launchFirework, i * 300);
        }
    }

    function stop() {
        active = false;
        if (animationId) {
            cancelAnimationFrame(animationId);
            animationId = null;
        }
    }

    function init() {
        resize();
        window.addEventListener('resize', resize);
    }

    return { init, start, stop, launchFirework };
})();
