// ============================
// Floating Hearts
// ============================
function createFloatingHearts() {
    const container = document.getElementById('heartsContainer');
    const hearts = ['💕', '💗', '💖', '💓', '💝', '🩷', '♥', '🌸', '✨'];
    
    function spawnHeart() {
        const heart = document.createElement('span');
        heart.classList.add('floating-heart');
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 1.2 + 0.8) + 'rem';
        heart.style.animationDuration = (Math.random() * 6 + 8) + 's';
        heart.style.animationDelay = Math.random() * 2 + 's';
        container.appendChild(heart);
        
        setTimeout(() => heart.remove(), 16000);
    }
    
    // Initial burst
    for (let i = 0; i < 8; i++) {
        setTimeout(spawnHeart, i * 300);
    }
    
    // Continuous hearts
    setInterval(spawnHeart, 2000);
}

// ============================
// Sparkles
// ============================
function createSparkles() {
    const container = document.getElementById('sparklesContainer');
    
    function spawnSparkle() {
        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle');
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.width = (Math.random() * 4 + 3) + 'px';
        sparkle.style.height = sparkle.style.width;
        sparkle.style.animationDuration = (Math.random() * 2 + 1.5) + 's';
        sparkle.style.animationDelay = Math.random() * 3 + 's';
        
        const colors = ['#ff85a2', '#ffb088', '#c9a5e8', '#ff5580', '#ffd700'];
        sparkle.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        container.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 6000);
    }
    
    for (let i = 0; i < 15; i++) {
        setTimeout(spawnSparkle, i * 200);
    }
    
    setInterval(spawnSparkle, 800);
}

// ============================
// Scroll Animations (Intersection Observer)
// ============================
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Message card
    const messageCard = document.getElementById('messageCard');
    if (messageCard) observer.observe(messageCard);
    
    // Reason cards
    document.querySelectorAll('.reason-card').forEach(card => {
        observer.observe(card);
    });
    
    // Promise items
    document.querySelectorAll('.promise-item').forEach(item => {
        observer.observe(item);
    });
}

// ============================
// Confetti Engine
// ============================
class ConfettiEngine {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.particles = [];
        this.running = false;
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    burst(count = 150) {
        const colors = ['#ff85a2', '#ff5580', '#ffb088', '#c9a5e8', '#ffe082', '#ffd700', '#ff69b4', '#ff1493'];
        
        for (let i = 0; i < count; i++) {
            this.particles.push({
                x: this.canvas.width / 2 + (Math.random() - 0.5) * 200,
                y: this.canvas.height / 2,
                vx: (Math.random() - 0.5) * 20,
                vy: (Math.random() - 0.5) * 20 - 8,
                color: colors[Math.floor(Math.random() * colors.length)],
                size: Math.random() * 8 + 4,
                rotation: Math.random() * 360,
                rotationSpeed: (Math.random() - 0.5) * 10,
                gravity: 0.15,
                life: 1,
                decay: Math.random() * 0.01 + 0.005,
                shape: Math.random() > 0.5 ? 'rect' : 'circle'
            });
        }
        
        if (!this.running) {
            this.running = true;
            this.animate();
        }
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles = this.particles.filter(p => p.life > 0);
        
        this.particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += p.gravity;
            p.vx *= 0.99;
            p.rotation += p.rotationSpeed;
            p.life -= p.decay;
            
            this.ctx.save();
            this.ctx.translate(p.x, p.y);
            this.ctx.rotate((p.rotation * Math.PI) / 180);
            this.ctx.globalAlpha = p.life;
            this.ctx.fillStyle = p.color;
            
            if (p.shape === 'rect') {
                this.ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
            } else {
                this.ctx.beginPath();
                this.ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
                this.ctx.fill();
            }
            
            this.ctx.restore();
        });
        
        if (this.particles.length > 0) {
            requestAnimationFrame(() => this.animate());
        } else {
            this.running = false;
        }
    }
}

// ============================
// Forgiveness Buttons
// ============================
function setupButtons() {
    const btnYes = document.getElementById('btnYes');
    const btnThinking = document.getElementById('btnThinking');
    const responseMessage = document.getElementById('responseMessage');
    const confettiEngine = new ConfettiEngine(document.getElementById('confettiCanvas'));
    
    btnYes.addEventListener('click', () => {
        // Make face happy
        const faceCircle = document.querySelector('.face-circle');
        faceCircle.classList.add('happy');
        
        // Show response
        responseMessage.innerHTML = '🥹 Thank you so much!! You just made my entire world brighter! 🌈💕✨';
        responseMessage.classList.add('show');
        responseMessage.style.color = '#ff5580';
        
        // Burst confetti multiple times
        confettiEngine.burst(200);
        setTimeout(() => confettiEngine.burst(100), 500);
        setTimeout(() => confettiEngine.burst(100), 1000);
        
        // Extra hearts burst
        const container = document.getElementById('heartsContainer');
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const heart = document.createElement('span');
                heart.classList.add('floating-heart');
                heart.textContent = ['💕', '💗', '💖', '🎉', '✨', '🌟'][Math.floor(Math.random() * 6)];
                heart.style.left = Math.random() * 100 + '%';
                heart.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
                heart.style.animationDuration = (Math.random() * 4 + 4) + 's';
                container.appendChild(heart);
                setTimeout(() => heart.remove(), 8000);
            }, i * 100);
        }
        
        // Disable buttons
        btnYes.style.pointerEvents = 'none';
        btnThinking.style.pointerEvents = 'none';
        btnThinking.style.opacity = '0.4';
    });
    
    btnThinking.addEventListener('click', () => {
        responseMessage.innerHTML = "That's completely okay... I'll wait forever if I have to. 🥺💗<br>Take all the time you need.";
        responseMessage.classList.add('show');
        responseMessage.style.color = '#7d6079';
        
        // Gentle hearts
        const container = document.getElementById('heartsContainer');
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const heart = document.createElement('span');
                heart.classList.add('floating-heart');
                heart.textContent = '💗';
                heart.style.left = Math.random() * 100 + '%';
                heart.style.animationDuration = '10s';
                container.appendChild(heart);
                setTimeout(() => heart.remove(), 10000);
            }, i * 300);
        }
    });
}

// ============================
// Hug Counter
// ============================
function setupHugCounter() {
    const btnHug = document.getElementById('btnHug');
    const hugCounter = document.getElementById('hugCounter');
    const hugExplosion = document.getElementById('hugExplosion');
    let count = parseInt(localStorage.getItem('hugCount') || '0');
    hugCounter.textContent = count;
    
    btnHug.addEventListener('click', () => {
        count++;
        hugCounter.textContent = count;
        localStorage.setItem('hugCount', count);
        
        // Bump animation
        hugCounter.classList.add('bump');
        setTimeout(() => hugCounter.classList.remove('bump'), 300);
        
        // Spawn hug emojis
        const emojis = ['🤗', '💕', '🥰', '💗', '🫂', '✨'];
        for (let i = 0; i < 5; i++) {
            const emoji = document.createElement('span');
            emoji.classList.add('hug-emoji');
            emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            emoji.style.setProperty('--x', (Math.random() - 0.5) * 120 + 'px');
            emoji.style.setProperty('--r', (Math.random() - 0.5) * 90 + 'deg');
            emoji.style.animationDelay = i * 0.08 + 's';
            hugExplosion.appendChild(emoji);
            setTimeout(() => emoji.remove(), 1600);
        }
    });
}

// ============================
// Mouse Follow Eyes
// ============================
function setupEyeTracking() {
    const face = document.querySelector('.face-circle');
    if (!face) return;
    
    document.addEventListener('mousemove', (e) => {
        const faceRect = face.getBoundingClientRect();
        const faceCX = faceRect.left + faceRect.width / 2;
        const faceCY = faceRect.top + faceRect.height / 2;
        
        const angle = Math.atan2(e.clientY - faceCY, e.clientX - faceCX);
        const distance = Math.min(3, Math.hypot(e.clientX - faceCX, e.clientY - faceCY) / 80);
        
        const pupils = document.querySelectorAll('.pupil');
        pupils.forEach(pupil => {
            pupil.style.transform = `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px)`;
            pupil.style.animation = 'none';
        });
    });
}

// ============================
// Dynamic Content (replaces PHP)
// ============================
function setupDynamicContent() {
    const hour = new Date().getHours();
    let greeting, greetEmoji;
    if (hour < 12) { greeting = 'Good Morning'; greetEmoji = '🌅'; }
    else if (hour < 17) { greeting = 'Good Afternoon'; greetEmoji = '☀️'; }
    else if (hour < 21) { greeting = 'Good Evening'; greetEmoji = '🌇'; }
    else { greeting = 'Hey There, Night Owl'; greetEmoji = '🌙'; }

    document.getElementById('greetingBadge').textContent = `${greetEmoji} ${greeting}`;

    const sorryMessages = [
        "I'm really, truly, deeply sorry 🥺",
        "My heart aches knowing I hurt you 💔",
        "If I could turn back time, I would 🕐",
        "You're too precious to lose 🌸",
        "I'll spend forever making it up to you 💕",
    ];
    document.getElementById('randomMessage').textContent =
        sorryMessages[Math.floor(Math.random() * sorryMessages.length)];

    const now = new Date();
    const dateStr = now.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    const timeStr = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
    document.getElementById('dateStamp').textContent = `${dateStr} — ${timeStr}`;
    document.getElementById('footerDate').textContent = `Crafted on ${dateStr}`;
}

// ============================
// Initialize
// ============================
document.addEventListener('DOMContentLoaded', () => {
    setupDynamicContent();
    createFloatingHearts();
    createSparkles();
    setupScrollAnimations();
    setupButtons();
    setupHugCounter();
    setupEyeTracking();
});
