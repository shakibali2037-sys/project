const canvas = document.getElementById('trail-canvas');
const ctx = canvas.getContext('2d');

let width, height;
let mouse = { x: 0, y: 0 };
let trail = [];
const trailLength = 50; // Length of the snake

// Resize canvas to fill window
function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

// Track mouse movement
window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

// Initialize mouse position to center initially to avoid jumping
mouse.x = window.innerWidth / 2;
mouse.y = window.innerHeight / 2;

function animate() {
    requestAnimationFrame(animate);

    // Clear canvas with a very slight fade effect for extra trails, or full clear
    ctx.clearRect(0, 0, width, height);

    // Add current mouse position to the start of the trail
    trail.push({ x: mouse.x, y: mouse.y });

    // Keep trail at constant length
    if (trail.length > trailLength) {
        trail.shift();
    }

    // Draw the snake/lightning trail
    if (trail.length > 1) {
        ctx.beginPath();
        ctx.moveTo(trail[0].x, trail[0].y);

        for (let i = 1; i < trail.length; i++) {
            // Smooth curve between points
            const p0 = trail[i - 1];
            const p1 = trail[i];
            const midX = (p0.x + p1.x) / 2;
            const midY = (p0.y + p1.y) / 2;
            
            // Quadratic curve for smoother snake look
            ctx.quadraticCurveTo(p0.x, p0.y, midX, midY);
        }
        
        ctx.lineTo(mouse.x, mouse.y);

        // Styling
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        
        // Gradient stroke
        const gradient = ctx.createLinearGradient(0, 0, width, height);
        gradient.addColorStop(0, '#7b2cbf'); // Purple
        gradient.addColorStop(0.5, '#3a86ff'); // Blue
        gradient.addColorStop(1, '#00ff99'); // Green
        
        ctx.strokeStyle = gradient;
        
        // Glow effect (Lighting)
        ctx.shadowBlur = 20;
        ctx.shadowColor = '#3a86ff';
        
        // Tapering width (Snake tail is smaller)
        // Since we can't easily vary width in a single strokePath efficiently without drawing segments,
        // we'll use a fixed width or draw segments. Drawing segments is better for the taper.
        
        // Let's redraw with segments for tapering width effect (Snake body)
        // Resetting path for the batched stroke above if we want simple execution, 
        // but for "snake" taper we need segments.
    }
    
    // Better Snake Implementation with Tapering Width
    drawTaperedSnake();
}

function drawTaperedSnake() {
     // We loop backwards to draw from head to tail or vice versa
     // Drawing separate segments to control width
     
     for (let i = 0; i < trail.length - 1; i++) {
         const p1 = trail[i];
         const p2 = trail[i + 1];
         
         ctx.beginPath();
         ctx.moveTo(p1.x, p1.y);
         ctx.lineTo(p2.x, p2.y);
         
         // Calculate width based on index (head is thicker)
         // i=0 is tail, i=length is head
         const size = (i / trail.length) * 8; // Max width 8px
         
         ctx.lineWidth = size;
         ctx.lineCap = 'round';
         
         // Dynamic color based on position
         const hue = (i * 2 + performance.now() / 10) % 360;
         ctx.strokeStyle = `hsl(${hue}, 80%, 60%)`;
         
         ctx.shadowBlur = 15; // Lighting glow
         ctx.shadowColor = `hsl(${hue}, 80%, 60%)`;
         
         ctx.stroke();
         ctx.closePath();
     }
}

animate();
