// script.js

// Function to show the birthday surprise
function showSurprise() {
    // Hide the button
    document.getElementById('button-container').style.display = 'none';

    // Show the surprise message
    var message = document.getElementById('surprise-message');
    message.style.display = 'block';

    // Start animations
    startCelebration();
}

/* ------------------------------
   Confetti + Balloons Animation
   ------------------------------ */
function startCelebration() {
    const canvas = document.getElementById("confetti-canvas");
    const ctx = canvas.getContext("2d");

    // Make canvas full screen
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Confetti setup
    const confettiPieces = [];
    const confettiColors = ["#FFD700", "#1E90FF", "#FF69B4", "#32CD32", "#FF4500"];
    for (let i = 0; i < 150; i++) {
        confettiPieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            w: 8,
            h: 14,
            color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
            speed: Math.random() * 3 + 2,
            rotation: Math.random() * 360,
        });
    }

    // Balloons setup
    const balloons = [];
    const balloonColors = ["#FF0000", "#00CED1", "#FFD700", "#FF69B4", "#32CD32", "#1E90FF"];
    for (let i = 0; i < 20; i++) {
        balloons.push({
            x: Math.random() * canvas.width,
            y: canvas.height + Math.random() * 200,
            r: 25 + Math.random() * 15,
            color: balloonColors[Math.floor(Math.random() * balloonColors.length)],
            speed: 1 + Math.random() * 2,
            swaySpeed: Math.random() * 0.02 + 0.01,
            swayOffset: Math.random() * Math.PI * 2,
        });
    }

    // Draw loop
    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw confetti
        confettiPieces.forEach((p) => {
            ctx.save();
            ctx.translate(p.x + p.w / 2, p.y + p.h / 2);
            ctx.rotate((p.rotation * Math.PI) / 180);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
            ctx.restore();

            p.y += p.speed;
            p.rotation += p.speed;

            if (p.y > canvas.height) {
                p.y = -20;
                p.x = Math.random() * canvas.width;
            }
        });

        // Draw balloons
        balloons.forEach((b) => {
            b.x += Math.sin(Date.now() * b.swaySpeed + b.swayOffset) * 0.5;
            b.y -= b.speed;

            // Balloon shape
            ctx.beginPath();
            ctx.ellipse(b.x, b.y, b.r * 0.8, b.r, 0, 0, Math.PI * 2);
            ctx.fillStyle = b.color;
            ctx.fill();
            ctx.closePath();

            // String
            ctx.beginPath();
            ctx.moveTo(b.x, b.y + b.r);
            ctx.lineTo(b.x, b.y + b.r + 40);
            ctx.strokeStyle = "#555";
            ctx.stroke();

            if (b.y < -50) {
                b.y = canvas.height + 50;
                b.x = Math.random() * canvas.width;
            }
        });

        requestAnimationFrame(draw);
    }

    draw();
}

// Resize canvas on window resize
window.addEventListener("resize", () => {
    const canvas = document.getElementById("confetti-canvas");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});
/* ------------------------------
   Slideshow rotation
   ------------------------------ */
let currentSlide = 0;

function showSlides() {
    let slides = document.querySelectorAll("#slideshow .slide");
    
    // Hide all slides
    slides.forEach(slide => slide.classList.remove("active"));
    
    // Show current slide
    slides[currentSlide].classList.add("active");
    
    // Move to next slide
    currentSlide = (currentSlide + 1) % slides.length;
}

// Start slideshow rotation
setInterval(showSlides, 4000); // change every 4s
