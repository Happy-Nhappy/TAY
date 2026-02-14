const canvas = document.getElementById('hearts-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let hearts = [];

function createHeart() {
    const heart = {
        x: Math.random() * canvas.width,
        y: canvas.height,
        size: Math.random() * 20 + 10,
        speed: Math.random() * 2 + 1,
        opacity: 1
    };
    hearts.push(heart);
}

function drawHeart(heart) {
    ctx.font = `${heart.size}px Arial`;
    ctx.fillStyle = `rgba(255, 20, 147, ${heart.opacity})`; // Pink color with opacity
    ctx.fillText('❤️', heart.x, heart.y);
}

function updateHearts() {
    hearts.forEach((heart, index) => {
        heart.y -= heart.speed;
        heart.opacity -= 0.01;
        if (heart.opacity <= 0) {
            hearts.splice(index, 1);
        }
    });
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hearts.forEach(drawHeart);
    updateHearts();
    requestAnimationFrame(animate);
}

// Create hearts periodically
setInterval(createHeart, 500);
animate();

// Resize canvas on window resize
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});