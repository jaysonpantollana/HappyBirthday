/* ==========================================
   FLOWER.JS - Flower Growth Animation
   ========================================== */

const Flower = (() => {
    const container = document.getElementById('flower-container');
    const flower = document.getElementById('flower');
    let animated = false;

    function animate() {
        if (animated || !flower) return;
        animated = true;

        const pot = flower.querySelector('.flower-pot');
        const stem = flower.querySelector('.flower-stem');
        const leftLeaf = flower.querySelector('.left-leaf');
        const rightLeaf = flower.querySelector('.right-leaf');
        const bud = flower.querySelector('.flower-bud');
        const bloom = flower.querySelector('.flower-bloom');
        const sparkles = flower.querySelector('.flower-sparkles');

        // Step 1: Show seed (0s)
        setTimeout(() => {
            pot.classList.add('visible');
        }, 500);

        // Step 2: Grow stem (0.5s - 2s)
        setTimeout(() => {
            stem.style.height = '120px';
        }, 1000);

        // Step 3: Show leaves (1.5s - 2.5s)
        setTimeout(() => {
            leftLeaf.classList.add('visible');
        }, 1800);

        setTimeout(() => {
            rightLeaf.classList.add('visible');
        }, 2200);

        // Step 4: Show bud (2.5s - 3s)
        setTimeout(() => {
            bud.classList.add('visible');
        }, 2800);

        // Step 5: Bloom! (3s - 4s)
        setTimeout(() => {
            bud.classList.remove('visible');
            bloom.classList.add('visible');
        }, 3500);

        // Step 6: Sparkles (4s)
        setTimeout(() => {
            sparkles.classList.add('visible');
        }, 4200);

        // Step 7: Gentle sway (4.5s+)
        setTimeout(() => {
            flower.style.animation = 'flowerSway 3s ease-in-out infinite';
        }, 4500);
    }

    function reset() {
        if (!flower) return;
        animated = false;

        const pot = flower.querySelector('.flower-pot');
        const stem = flower.querySelector('.flower-stem');
        const leftLeaf = flower.querySelector('.left-leaf');
        const rightLeaf = flower.querySelector('.right-leaf');
        const bud = flower.querySelector('.flower-bud');
        const bloom = flower.querySelector('.flower-bloom');
        const sparkles = flower.querySelector('.flower-sparkles');

        flower.style.animation = '';
        pot.classList.remove('visible');
        stem.style.height = '0';
        leftLeaf.classList.remove('visible');
        rightLeaf.classList.remove('visible');
        bud.classList.remove('visible');
        bloom.classList.remove('visible');
        sparkles.classList.remove('visible');
    }

    function init() {
        // Ready to animate when triggered
    }

    return { init, animate, reset };
})();
