const canvas = document.getElementById('bubbleCanvas');
const ctx = canvas.getContext('2d');

let squares = [];
const squareCount = 100;
let mouse = { x: null, y: null };

// Resize canvas
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Generate colorful squares
function initSquares() {
    squares = [];
    for (let i = 0; i < squareCount; i++) {
        squares.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 10 + 5,
            color: `hsl(${Math.random() * 360}, 80%, 60%)`,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
        });
    }
}
initSquares();

// Track mouse
document.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

// Push strength & range
const PUSH_RADIUS = 100;
const PUSH_FORCE = 2;

// Animation loop
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    squares.forEach(square => {
        // Distance between square and mouse
        let dx = square.x - mouse.x;
        let dy = square.y - mouse.y;
        let distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < PUSH_RADIUS) {
            let angle = Math.atan2(dy, dx);
            let force = (PUSH_RADIUS - distance) / PUSH_RADIUS;
            let pushX = Math.cos(angle) * force * PUSH_FORCE;
            let pushY = Math.sin(angle) * force * PUSH_FORCE;

            square.vx += pushX;
            square.vy += pushY;
        }

        // Apply velocity and friction
        square.x += square.vx;
        square.y += square.vy;

        square.vx *= 0.95;  // friction
        square.vy *= 0.95;

        // Wrap around screen
        if (square.x < 0) square.x = canvas.width;
        if (square.x > canvas.width) square.x = 0;
        if (square.y < 0) square.y = canvas.height;
        if (square.y > canvas.height) square.y = 0;

        // Draw square
        ctx.fillStyle = square.color;
        ctx.fillRect(square.x, square.y, square.size, square.size);
    });

    requestAnimationFrame(animate);
}

animate();
