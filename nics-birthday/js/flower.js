/* ==========================================
   FLOWER.JS - SVG Flower Garden Animation
   ========================================== */

const Flower = (() => {
    const container = document.getElementById('flower-container');
    let animated = false;

    // Flower configurations for a garden of flowers
    const FLOWERS = [
        { x: 50, delay: 0,    scale: 1.0, petalColor: '#FF69B4', centerColor: '#FFD700' },
        { x: 30, delay: 800,  scale: 0.75, petalColor: '#FFB6C1', centerColor: '#FFA500' },
        { x: 70, delay: 1200, scale: 0.85, petalColor: '#FF85A2', centerColor: '#FFD700' },
        { x: 18, delay: 1800, scale: 0.6, petalColor: '#FFD1DC', centerColor: '#FFEC8B' },
        { x: 82, delay: 2200, scale: 0.65, petalColor: '#FF7EB3', centerColor: '#FFD700' },
    ];

    function createFlowerSVG(petalColor, centerColor, id) {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', '0 0 200 300');
        svg.setAttribute('width', '200');
        svg.setAttribute('height', '300');
        svg.style.overflow = 'visible';

        // Stem
        const stem = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        stem.setAttribute('d', 'M100 300 Q95 220 100 150');
        stem.setAttribute('stroke', '#4CAF50');
        stem.setAttribute('stroke-width', '4');
        stem.setAttribute('fill', 'none');
        stem.setAttribute('stroke-linecap', 'round');
        stem.classList.add('stem-' + id);

        // Left leaf
        const leafL = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        leafL.setAttribute('d', 'M100 210 Q70 195 60 180 Q75 190 100 200');
        leafL.setAttribute('fill', '#66BB6A');
        leafL.setAttribute('opacity', '0');
        leafL.classList.add('leaf-' + id);

        // Right leaf
        const leafR = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        leafR.setAttribute('d', 'M100 190 Q130 175 140 160 Q125 175 100 185');
        leafR.setAttribute('fill', '#81C784');
        leafR.setAttribute('opacity', '0');
        leafR.classList.add('leaf-' + id);

        // Flower head group
        const head = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        head.classList.add('head-' + id);
        head.setAttribute('transform-origin', '100 120');

        // 6 petals arranged in a circle
        for (let i = 0; i < 6; i++) {
            const angle = (i * 60) * Math.PI / 180;
            const px = 100 + Math.cos(angle) * 35;
            const py = 120 + Math.sin(angle) * 35;

            const petal = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
            petal.setAttribute('cx', px);
            petal.setAttribute('cy', py);
            petal.setAttribute('rx', '22');
            petal.setAttribute('ry', '14');
            petal.setAttribute('transform', `rotate(${i * 60} ${px} ${py})`);
            petal.setAttribute('fill', petalColor);
            petal.setAttribute('opacity', '0');
            petal.classList.add('petal-' + id);

            head.appendChild(petal);
        }

        // Center circle
        const center = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        center.setAttribute('cx', '100');
        center.setAttribute('cy', '120');
        center.setAttribute('r', '0');
        center.setAttribute('fill', centerColor);
        center.setAttribute('stroke', '#FFF8E1');
        center.setAttribute('stroke-width', '2');
        center.classList.add('center-' + id);
        head.appendChild(center);

        // Sparkles
        const sparkleGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        sparkleGroup.classList.add('sparkles-' + id);
        sparkleGroup.setAttribute('opacity', '0');

        [[70, 80], [130, 85], [85, 60], [115, 65], [100, 50]].forEach(([sx, sy]) => {
            const sparkle = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            sparkle.setAttribute('x', sx);
            sparkle.setAttribute('y', sy);
            sparkle.setAttribute('font-size', '14');
            sparkle.textContent = '✨';
            sparkleGroup.appendChild(sparkle);
        });

        svg.appendChild(stem);
        svg.appendChild(leafL);
        svg.appendChild(leafR);
        svg.appendChild(head);
        svg.appendChild(sparkleGroup);

        return { svg, id };
    }

    function animateFlower(id, delay) {
        const stem = document.querySelector('.stem-' + id);
        const leaves = document.querySelectorAll('.leaf-' + id);
        const petals = document.querySelectorAll('.petal-' + id);
        const center = document.querySelector('.center-' + id);
        const sparkles = document.querySelector('.sparkles-' + id);

        if (!stem) return;

        // Step 1: Stem grows up (1.5s)
        setTimeout(() => {
            stem.style.transition = 'none';
            stem.style.strokeDasharray = '200';
            stem.style.strokeDashoffset = '200';
            requestAnimationFrame(() => {
                stem.style.transition = 'stroke-dashoffset 1.5s ease-out';
                stem.style.strokeDashoffset = '0';
            });
        }, delay);

        // Step 2: Leaves appear (after 1s)
        setTimeout(() => {
            leaves.forEach(leaf => {
                leaf.style.transition = 'opacity 0.6s ease';
                leaf.setAttribute('opacity', '1');
            });
        }, delay + 1000);

        // Step 3: Petals bloom (after 1.8s)
        setTimeout(() => {
            petals.forEach((petal, i) => {
                setTimeout(() => {
                    petal.style.transition = 'opacity 0.4s ease, transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
                    petal.style.opacity = '1';
                }, i * 100);
            });
        }, delay + 1800);

        // Step 4: Center appears (after 2.2s)
        setTimeout(() => {
            center.style.transition = 'r 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
            center.setAttribute('r', '16');
        }, delay + 2200);

        // Step 5: Sparkles (after 2.8s)
        setTimeout(() => {
            sparkles.style.transition = 'opacity 0.5s ease';
            sparkles.style.opacity = '1';
        }, delay + 2800);
    }

    function animate() {
        if (animated) return;
        animated = true;

        if (container) container.innerHTML = '';

        FLOWERS.forEach((f, index) => {
            const uid = 'fl' + index;
            const { svg } = createFlowerSVG(f.petalColor, f.centerColor, uid);

            // Wrap in a positioned div
            const wrapper = document.createElement('div');
            wrapper.style.cssText = `
                position: absolute;
                bottom: 0;
                left: ${f.x}%;
                transform: translateX(-50%) scale(${f.scale});
                transform-origin: bottom center;
                width: 200px;
                height: 300px;
            `;
            wrapper.appendChild(svg);

            container.appendChild(wrapper);
            animateFlower(uid, f.delay);
        });
    }

    function reset() {
        animated = false;
        if (container) container.innerHTML = '';
    }

    function init() {}

    return { init, animate, reset };
})();
