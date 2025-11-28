const canvas = document.getElementById('cosmosCanvas');
const ctx = canvas.getContext('2d');

// --- Configuration & State ---
const state = {
    step: 0,
    width: 0,
    height: 0,
    particles: [],
    attractors: [],
    animationFrameId: null
};

const steps = [
    {
        title: "1. インフレーションの量子ゆらぎ",
        description: "宇宙の始まり。ミクロな世界で「量子ゆらぎ」という小さなエネルギーの波が生まれました。まだ物質はなく、エネルギーのわずかな震えがあるだけです。",
        init: initStep0,
        update: updateStep0
    },
    {
        title: "2. 密度ゆらぎ",
        description: "インフレーション（急激な膨張）によって、その小さな波が引き伸ばされ、宇宙全体に「密度のムラ」ができました。濃い場所と薄い場所が生まれます。",
        init: initStep1,
        update: updateStep1
    },
    {
        title: "3. ダークマターの重力地形",
        description: "目に見えない「ダークマター」が重力で集まり始めます。これが物質を引き寄せる「重力のくぼみ（井戸）」を作ります。紫色の光がダークマターの集まりを表しています。",
        init: initStep2,
        update: updateStep2
    },
    {
        title: "4. バリオン（ガス）の流入",
        description: "重力のくぼみに、私たちが知っている物質（ガス）が流れ込みます。まるで水が谷に集まるように、青白いガスがダークマターの濃い部分へ落ちていきます。",
        init: initStep3,
        update: updateStep3
    },
    {
        title: "5. 銀河の形成",
        description: "集まったガスから星が生まれ、やがてそれらが集まって輝く「銀河」が形成されました。回転しながら輝く星々の集団が宇宙に現れます。",
        init: initStep4,
        update: updateStep4
    }
];

// --- Resize Handling ---
function resize() {
    state.width = window.innerWidth;
    state.height = window.innerHeight;
    canvas.width = state.width;
    canvas.height = state.height;
    // Re-initialize current step on resize if needed, or just let particles adjust
    // For simplicity, we might just keep running, but some steps depend on center
}
window.addEventListener('resize', resize);
resize();

// --- UI Controls ---
const titleEl = document.getElementById('step-title');
const descEl = document.getElementById('step-description');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const dotsContainer = document.getElementById('dots-container');

function updateUI() {
    const currentStep = steps[state.step];
    titleEl.textContent = currentStep.title;
    descEl.textContent = currentStep.description;

    prevBtn.disabled = state.step === 0;
    nextBtn.disabled = state.step === steps.length - 1;

    // Update dots
    dotsContainer.innerHTML = '';
    steps.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (i === state.step) dot.classList.add('active');
        dotsContainer.appendChild(dot);
    });
}

prevBtn.addEventListener('click', () => {
    if (state.step > 0) {
        state.step--;
        loadStep(state.step);
    }
});

nextBtn.addEventListener('click', () => {
    if (state.step < steps.length - 1) {
        state.step++;
        loadStep(state.step);
    }
});

function loadStep(index) {
    state.step = index;
    updateUI();
    // Clear particles or transition them
    // For simplicity, we'll re-initialize particles for the new step logic
    // But to make it smooth, we could try to reuse them.
    // Let's call the specific init function for the step.
    steps[index].init();
}

// --- Visualization Logic ---

// Helper: Random Range
function random(min, max) {
    return Math.random() * (max - min) + min;
}

// Particle Class
class Particle {
    constructor(x, y, type = 'noise') {
        this.x = x;
        this.y = y;
        this.vx = 0;
        this.vy = 0;
        this.size = random(1, 3);
        this.type = type; // 'noise', 'darkmatter', 'baryon', 'star'
        this.alpha = random(0.1, 0.5);
        this.target = null; // For attraction
    }

    draw(ctx) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        
        if (this.type === 'noise') {
            ctx.fillStyle = `rgba(255, 255, 255, ${this.alpha})`;
        } else if (this.type === 'darkmatter') {
            ctx.fillStyle = `rgba(100, 0, 150, ${this.alpha * 0.5})`; // Purple, subtle
        } else if (this.type === 'baryon') {
            ctx.fillStyle = `rgba(100, 200, 255, ${this.alpha})`; // Cyan
        } else if (this.type === 'star') {
            ctx.fillStyle = `rgba(255, 250, 200, ${this.alpha + 0.3})`; // Yellowish white
        }
        
        ctx.fill();
    }
}

// Step 0: Quantum Fluctuations (White Noise)
function initStep0() {
    state.particles = [];
    const count = 2000;
    for (let i = 0; i < count; i++) {
        state.particles.push(new Particle(random(0, state.width), random(0, state.height), 'noise'));
    }
}

function updateStep0() {
    ctx.fillStyle = 'rgba(5, 5, 5, 0.2)'; // Trail effect
    ctx.fillRect(0, 0, state.width, state.height);

    state.particles.forEach(p => {
        // Jitter
        p.x += random(-2, 2);
        p.y += random(-2, 2);
        
        // Wrap around
        if (p.x < 0) p.x = state.width;
        if (p.x > state.width) p.x = 0;
        if (p.y < 0) p.y = state.height;
        if (p.y > state.height) p.y = 0;

        p.draw(ctx);
    });
}

// Step 1: Density Fluctuations (Clumping)
function initStep1() {
    // Reuse particles if possible, or respawn
    if (state.particles.length === 0) initStep0();
    
    // Assign random "density targets" to simulate clumping
    // We can use a few random centers
    state.attractors = [];
    for(let i=0; i<5; i++) {
        state.attractors.push({
            x: random(state.width * 0.2, state.width * 0.8),
            y: random(state.height * 0.2, state.height * 0.8),
            strength: random(0.5, 1.5)
        });
    }
}

function updateStep1() {
    ctx.fillStyle = 'rgba(5, 5, 5, 0.1)';
    ctx.fillRect(0, 0, state.width, state.height);

    state.particles.forEach(p => {
        // Move slowly towards nearest attractor to simulate density growth
        let closest = state.attractors[0];
        let minDist = 99999;
        
        state.attractors.forEach(a => {
            const dx = a.x - p.x;
            const dy = a.y - p.y;
            const dist = Math.sqrt(dx*dx + dy*dy);
            if (dist < minDist) {
                minDist = dist;
                closest = a;
            }
        });

        if (closest) {
            const dx = closest.x - p.x;
            const dy = closest.y - p.y;
            // Very gentle drift
            p.vx += dx * 0.0001;
            p.vy += dy * 0.0001;
            p.vx *= 0.95; // Friction
            p.vy *= 0.95;
            
            p.x += p.vx + random(-1, 1); // Still some noise
            p.y += p.vy + random(-1, 1);
        }

        p.draw(ctx);
    });
}

// Step 2: Dark Matter Halos (Deepening Wells)
function initStep2() {
    // Convert particles to 'darkmatter' type visually
    state.particles.forEach(p => {
        p.type = 'darkmatter';
        p.size = random(2, 6); // Bigger, fuzzier
    });
    // Keep attractors from Step 1
    if (state.attractors.length === 0) initStep1();
}

function updateStep2() {
    ctx.fillStyle = 'rgba(5, 5, 5, 0.2)';
    ctx.fillRect(0, 0, state.width, state.height);

    // Draw gravity wells (faint circles)
    state.attractors.forEach(a => {
        const g = ctx.createRadialGradient(a.x, a.y, 10, a.x, a.y, 200);
        g.addColorStop(0, 'rgba(50, 0, 100, 0.1)');
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(a.x, a.y, 200, 0, Math.PI*2);
        ctx.fill();
    });

    state.particles.forEach(p => {
        // Stronger attraction
        let closest = state.attractors[0];
        let minDist = 99999;
        state.attractors.forEach(a => {
            const dx = a.x - p.x;
            const dy = a.y - p.y;
            const dist = Math.sqrt(dx*dx + dy*dy);
            if (dist < minDist) {
                minDist = dist;
                closest = a;
            }
        });

        const dx = closest.x - p.x;
        const dy = closest.y - p.y;
        p.vx += dx * 0.0005;
        p.vy += dy * 0.0005;
        p.vx *= 0.9;
        p.vy *= 0.9;
        p.x += p.vx;
        p.y += p.vy;

        p.draw(ctx);
    });
}

// Step 3: Baryon Inflow (Gas falling in)
function initStep3() {
    // Add new particles for Baryons
    const baryonCount = 500;
    for (let i = 0; i < baryonCount; i++) {
        // Spawn from edges or random
        state.particles.push(new Particle(random(0, state.width), random(0, state.height), 'baryon'));
    }
}

function updateStep3() {
    ctx.fillStyle = 'rgba(5, 5, 5, 0.2)';
    ctx.fillRect(0, 0, state.width, state.height);

    state.particles.forEach(p => {
        if (p.type === 'darkmatter') {
            // Dark matter stays relatively stable in clumps
            p.draw(ctx);
            return;
        }

        // Baryons fall fast into wells
        let closest = state.attractors[0];
        let minDist = 99999;
        state.attractors.forEach(a => {
            const dx = a.x - p.x;
            const dy = a.y - p.y;
            const dist = Math.sqrt(dx*dx + dy*dy);
            if (dist < minDist) {
                minDist = dist;
                closest = a;
            }
        });

        const dx = closest.x - p.x;
        const dy = closest.y - p.y;
        p.vx += dx * 0.001;
        p.vy += dy * 0.001;
        p.vx *= 0.92;
        p.vy *= 0.92;
        p.x += p.vx;
        p.y += p.vy;

        p.draw(ctx);
    });
}

// Step 4: Galaxy Formation (Rotation)
function initStep4() {
    // Convert baryons to stars
    state.particles.forEach(p => {
        if (p.type === 'baryon') {
            p.type = 'star';
            p.size = random(1, 2);
        }
    });
}

function updateStep4() {
    ctx.fillStyle = 'rgba(5, 5, 5, 0.3)'; // Less trails for cleaner look
    ctx.fillRect(0, 0, state.width, state.height);

    state.particles.forEach(p => {
        if (p.type === 'darkmatter') {
             // Fade out dark matter slightly or keep it background
             p.draw(ctx);
             return;
        }

        // Stars rotate around attractors
        let closest = state.attractors[0];
        let minDist = 99999;
        state.attractors.forEach(a => {
            const dx = a.x - p.x;
            const dy = a.y - p.y;
            const dist = Math.sqrt(dx*dx + dy*dy);
            if (dist < minDist) {
                minDist = dist;
                closest = a;
            }
        });

        const dx = closest.x - p.x;
        const dy = closest.y - p.y;
        const dist = Math.sqrt(dx*dx + dy*dy);

        // Orbital velocity approximation
        // Tangent vector (-dy, dx)
        const speed = 50 / (dist + 10); // Faster near center
        
        p.vx += (dx * 0.001) + (-dy * 0.0005 * speed); // Attraction + Rotation
        p.vy += (dy * 0.001) + (dx * 0.0005 * speed);
        
        p.vx *= 0.95;
        p.vy *= 0.95;
        p.x += p.vx;
        p.y += p.vy;

        p.draw(ctx);
    });
}


// --- Main Loop ---
function loop() {
    steps[state.step].update();
    state.animationFrameId = requestAnimationFrame(loop);
}

// Start
loadStep(0);
loop();
