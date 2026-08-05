/* ==========================================
   FLOWER-V3.JS - Cute CSS Flower Garden
   ========================================== */

const Flower = (() => {
    const container = document.getElementById('flower-container');
    let animated = false;

    // A garden of cute flowers - emoji heads with CSS stems
    const GARDEN = [
        { emoji: '🌹', x: 8,  h: 160, scale: 1.2,  delay: 0,    color: '#e91e63' },
        { emoji: '🌸', x: 20, h: 130, scale: 1.0,  delay: 300,  color: '#f48fb1' },
        { emoji: '🌷', x: 33, h: 170, scale: 1.15, delay: 100,  color: '#ec407a' },
        { emoji: '🌺', x: 45, h: 145, scale: 0.95, delay: 500,  color: '#ff80ab' },
        { emoji: '🌹', x: 55, h: 180, scale: 1.3,  delay: 200,  color: '#d81b60' },
        { emoji: '🌸', x: 67, h: 125, scale: 0.9,  delay: 600,  color: '#f8bbd0' },
        { emoji: '🌷', x: 78, h: 155, scale: 1.1,  delay: 400,  color: '#ad1457' },
        { emoji: '🌺', x: 88, h: 140, scale: 1.0,  delay: 350,  color: '#ff80ab' },
        { emoji: '🌼', x: 15, h: 110, scale: 0.75, delay: 700,  color: '#fdd835' },
        { emoji: '🌼', x: 72, h: 105, scale: 0.7,  delay: 750,  color: '#ffee58' },
        { emoji: '🪻', x: 40, h: 120, scale: 0.8,  delay: 650,  color: '#ce93d8' },
        { emoji: '🪻', x: 60, h: 115, scale: 0.75, delay: 800,  color: '#ba68c8' },
    ];

    function createFlower(f, index) {
        const stemH = f.h;
        const id = 'gf' + index;

        const wrap = document.createElement('div');
        wrap.className = 'garden-flower';
        wrap.id = id;
        wrap.style.cssText = `
            position: absolute;
            bottom: 0;
            left: ${f.x}%;
            transform: translateX(-50%) scale(${f.scale});
            transform-origin: bottom center;
            z-index: ${Math.round(f.scale * 10)};
        `;

        // Stem (CSS div)
        const stem = document.createElement('div');
        stem.className = 'gf-stem';
        stem.style.cssText = `
            position: absolute;
            bottom: 0;
            left: 50%;
            transform: translateX(-50%);
            width: 4px;
            height: 0;
            background: linear-gradient(to top, #388e3c, #66bb6a);
            border-radius: 2px;
            transition: height ${1 + Math.random() * 0.5}s ease-out;
        `;

        // Left leaf
        const leafL = document.createElement('div');
        leafL.className = 'gf-leaf gf-leaf-l';
        leafL.style.cssText = `
            position: absolute;
            bottom: ${stemH * 0.35}px;
            left: 50%;
            width: 0; height: 0;
            border-style: solid;
            border-width: 0 0 14px 18px;
            border-color: transparent transparent #66bb6a transparent;
            transform: translateX(-22px) rotate(-15deg);
            opacity: 0;
            transition: opacity 0.5s ease, transform 0.5s ease;
            border-radius: 0 0 0 50%;
        `;

        // Right leaf
        const leafR = document.createElement('div');
        leafR.className = 'gf-leaf gf-leaf-r';
        leafR.style.cssText = `
            position: absolute;
            bottom: ${stemH * 0.45}px;
            left: 50%;
            width: 0; height: 0;
            border-style: solid;
            border-width: 0 18px 14px 0;
            border-color: transparent #81c784 transparent transparent;
            transform: translateX(4px) rotate(15deg);
            opacity: 0;
            transition: opacity 0.5s ease, transform 0.5s ease;
            border-radius: 0 0 50% 0;
        `;

        // Flower head (emoji)
        const head = document.createElement('div');
        head.className = 'gf-head';
        head.textContent = f.emoji;
        head.style.cssText = `
            position: absolute;
            bottom: ${stemH - 10}px;
            left: 50%;
            transform: translateX(-50%) scale(0);
            font-size: 2.8rem;
            line-height: 1;
            transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.4s ease;
            opacity: 0;
            filter: drop-shadow(0 2px 6px rgba(0,0,0,0.15));
            z-index: 2;
        `;

        // Sparkles
        const sparkle = document.createElement('div');
        sparkle.className = 'gf-sparkle';
        sparkle.style.cssText = `
            position: absolute;
            bottom: ${stemH + 10}px;
            left: 50%;
            transform: translateX(-50%);
            font-size: 1rem;
            opacity: 0;
            transition: opacity 0.5s ease;
            z-index: 3;
            white-space: nowrap;
            letter-spacing: 8px;
        `;
        sparkle.textContent = '✨ ✨ ✨';

        wrap.appendChild(stem);
        wrap.appendChild(leafL);
        wrap.appendChild(leafR);
        wrap.appendChild(head);
        wrap.appendChild(sparkle);

        return { wrap, id, stemH, delay: f.delay };
    }

    function growFlower(id, stemH, delay) {
        const wrap = document.getElementById(id);
        if (!wrap) return;

        const stem = wrap.querySelector('.gf-stem');
        const leafL = wrap.querySelector('.gf-leaf-l');
        const leafR = wrap.querySelector('.gf-leaf-r');
        const head = wrap.querySelector('.gf-head');
        const sparkle = wrap.querySelector('.gf-sparkle');

        // 1. Stem grows
        setTimeout(() => {
            stem.style.height = stemH + 'px';
        }, delay);

        // 2. Leaves pop
        setTimeout(() => {
            leafL.style.opacity = '1';
            leafL.style.transform = 'translateX(-22px) rotate(-15deg) scale(1)';
            leafR.style.opacity = '1';
            leafR.style.transform = 'translateX(4px) rotate(15deg) scale(1)';
        }, delay + 800);

        // 3. Flower head blooms
        setTimeout(() => {
            head.style.opacity = '1';
            head.style.transform = 'translateX(-50%) scale(1)';
        }, delay + 1400);

        // 4. Sparkles appear
        setTimeout(() => {
            sparkle.style.opacity = '1';
        }, delay + 1800);

        // 5. Start gentle sway after bloom
        setTimeout(() => {
            wrap.style.animation = `flowerSway ${3 + Math.random() * 2}s ease-in-out infinite`;
            wrap.style.animationDelay = (Math.random() * 2) + 's';
        }, delay + 2200);
    }

    function animate() {
        if (animated) return;
        animated = true;

        if (container) container.innerHTML = '';

        GARDEN.forEach((f, i) => {
            const { wrap, id, stemH, delay } = createFlower(f, i);
            container.appendChild(wrap);
            growFlower(id, stemH, delay);
        });
    }

    function reset() {
        animated = false;
        if (container) container.innerHTML = '';
    }

    function init() {}

    return { init, animate, reset };
})();
