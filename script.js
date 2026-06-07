// ============================================
// BEST FRIEND DAY - SCRIPT
// Particles, Envelope, Confetti & Magic ✨
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    setupEnvelope();
    setupConfetti();
    setupScrollAnimations();
});
// === FLOATING PARTICLES ===
function createParticles() {
    const container = document.getElementById('particles');
    const colors = [
        'rgba(240, 101, 149, 0.4)',
        'rgba(161, 140, 209, 0.4)',
        'rgba(251, 194, 235, 0.3)',
        'rgba(255, 212, 59, 0.3)',
        'rgba(204, 93, 232, 0.3)',
        'rgba(255, 150, 113, 0.3)',
    ];
    for (let i = 0; i < 35; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        const size = Math.random() * 6 + 2;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const left = Math.random() * 100;
        const duration = Math.random() * 15 + 10;
        const delay = Math.random() * 15;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.background = color;
        particle.style.boxShadow = `0 0 ${size * 2}px ${color}`;
        particle.style.left = `${left}%`;
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${delay}s`;
        container.appendChild(particle);
    }
}
// === ENVELOPE INTERACTION ===
function setupEnvelope() {
    const envelope = document.getElementById('envelope');
    const letterContent = document.getElementById('letterContent');
    envelope.addEventListener('click', () => {
        envelope.classList.add('opened');
        
        setTimeout(() => {
            letterContent.classList.add('visible');
        }, 400);
        // Add a little sparkle burst
        createSparkBurst(envelope.getBoundingClientRect());
    });
}
function createSparkBurst(rect) {
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const emojis = ['💖', '✨', '🌸', '💕', '⭐', '🦋', '💫'];
    for (let i = 0; i < 12; i++) {
        const spark = document.createElement('div');
        spark.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        spark.style.position = 'fixed';
        spark.style.left = `${centerX}px`;
        spark.style.top = `${centerY}px`;
        spark.style.fontSize = `${Math.random() * 20 + 14}px`;
        spark.style.pointerEvents = 'none';
        spark.style.zIndex = '9999';
        spark.style.transition = 'all 1s ease-out';
        document.body.appendChild(spark);
        const angle = (Math.PI * 2 * i) / 12;
        const distance = Math.random() * 120 + 60;
        
        requestAnimationFrame(() => {
            spark.style.left = `${centerX + Math.cos(angle) * distance}px`;
            spark.style.top = `${centerY + Math.sin(angle) * distance}px`;
            spark.style.opacity = '0';
            spark.style.transform = `scale(1.5) rotate(${Math.random() * 360}deg)`;
        });
        setTimeout(() => spark.remove(), 1200);
    }
}
// === CONFETTI SYSTEM ===
function setupConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    const ctx = canvas.getContext('2d');
    const btn = document.getElementById('confettiBtn');
    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);
    const confettiColors = [
        '#f5576c', '#ff6f91', '#ff9671', '#ffc75f',
        '#a18cd1', '#fbc2eb', '#f093fb', '#fc5c7d',
        '#e599f7', '#fcc2d7', '#ffd43b', '#ff85a2'
    ];
    let confettiPieces = [];
    let animating = false;
    class ConfettiPiece {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = -20;
            this.size = Math.random() * 10 + 5;
            this.color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
            this.speed = Math.random() * 3 + 2;
            this.angle = Math.random() * Math.PI * 2;
            this.spin = Math.random() * 0.2 - 0.1;
            this.drift = Math.random() * 2 - 1;
            this.opacity = 1;
            this.shape = Math.random() > 0.5 ? 'rect' : 'circle';
            this.wobble = Math.random() * 10;
            this.wobbleSpeed = Math.random() * 0.05 + 0.02;
        }
        update() {
            this.y += this.speed;
            this.x += this.drift + Math.sin(this.wobble) * 0.5;
            this.angle += this.spin;
            this.wobble += this.wobbleSpeed;
            if (this.y > canvas.height + 20) {
                this.opacity -= 0.02;
            }
            return this.opacity > 0;
        }
        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.angle);
            ctx.globalAlpha = this.opacity;
            ctx.fillStyle = this.color;
            if (this.shape === 'rect') {
                ctx.fillRect(-this.size / 2, -this.size / 4, this.size, this.size / 2);
            } else {
                ctx.beginPath();
                ctx.arc(0, 0, this.size / 3, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.restore();
        }
    }
    function launchConfetti() {
        for (let i = 0; i < 150; i++) {
            setTimeout(() => {
                confettiPieces.push(new ConfettiPiece());
            }, Math.random() * 2000);
        }
        if (!animating) {
            animating = true;
            animate();
        }
        // Also add floating hearts
        launchHearts();
    }
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        confettiPieces = confettiPieces.filter(p => {
            p.draw();
            return p.update();
        });
        if (confettiPieces.length > 0) {
            requestAnimationFrame(animate);
        } else {
            animating = false;
        }
    }
    btn.addEventListener('click', launchConfetti);
}
// === FLOATING HEARTS ON CONFETTI ===
function launchHearts() {
    const hearts = ['💖', '💕', '💗', '💝', '🌸', '✨', '👑', '💎'];
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.position = 'fixed';
            heart.style.left = `${Math.random() * 100}vw`;
            heart.style.top = '100vh';
            heart.style.fontSize = `${Math.random() * 30 + 20}px`;
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '9998';
            heart.style.transition = `all ${Math.random() * 3 + 3}s ease-out`;
            document.body.appendChild(heart);
            requestAnimationFrame(() => {
                heart.style.top = `-100px`;
                heart.style.left = `${parseFloat(heart.style.left) + (Math.random() * 20 - 10)}vw`;
                heart.style.opacity = '0';
                heart.style.transform = `rotate(${Math.random() * 360}deg) scale(${Math.random() + 0.5})`;
            });
            setTimeout(() => heart.remove(), 5000);
        }, Math.random() * 2000);
    }
}
// === SCROLL ANIMATIONS ===
function setupScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
            }
        });
    }, observerOptions);
    // Observe reason cards
    document.querySelectorAll('.reason-card').forEach(card => {
        observer.observe(card);
    });
    // Observe timeline items
    document.querySelectorAll('.timeline-item').forEach(item => {
        observer.observe(item);
    });
    // Smooth scroll for scroll button
    const scrollBtn = document.getElementById('scrollBtn');
    scrollBtn.addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('letter').scrollIntoView({ behavior: 'smooth' });
    });
    // Parallax effect on hero
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero-content');
        if (hero && scrolled < window.innerHeight) {
            hero.style.transform = `translateY(${scrolled * 0.3}px)`;
            hero.style.opacity = 1 - (scrolled / window.innerHeight) * 0.8;
        }
    });
}
// === CURSOR TRAIL (subtle) ===
document.addEventListener('mousemove', (e) => {
    // Only create trail occasionally for performance
    if (Math.random() > 0.85) {
        const trail = document.createElement('div');
        trail.style.position = 'fixed';
        trail.style.left = `${e.clientX}px`;
        trail.style.top = `${e.clientY}px`;
        trail.style.width = '6px';
        trail.style.height = '6px';
        trail.style.borderRadius = '50%';
        trail.style.background = `hsl(${Math.random() * 60 + 320}, 80%, 70%)`;
        trail.style.boxShadow = `0 0 10px hsl(${Math.random() * 60 + 320}, 80%, 70%)`;
        trail.style.pointerEvents = 'none';
        trail.style.zIndex = '9997';
        trail.style.transition = 'all 1s ease-out';
        document.body.appendChild(trail);
        requestAnimationFrame(() => {
            trail.style.opacity = '0';
            trail.style.transform = `scale(0) translate(${Math.random() * 40 - 20}px, ${Math.random() * 40 - 20}px)`;
        });
        setTimeout(() => trail.remove(), 1200);
    }
});
