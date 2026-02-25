// Matrix Background
const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');
function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
window.addEventListener('resize', resize); resize();
const alphabet = "01010101ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const drops = Array.from({ length: Math.floor(window.innerWidth / 16) }, () => 1);
function draw() {
    ctx.fillStyle = "rgba(2, 2, 5, 0.1)"; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#ffd640"; ctx.font = "16px monospace";
    drops.forEach((y, i) => {
        ctx.fillText(alphabet[Math.floor(Math.random()*alphabet.length)], i*16, y*16);
        if(y*16 > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
    });
}
setInterval(draw, 40);

// Hamburger Menu
const hBtn = document.getElementById('hamburgerBtn');
const mMenu = document.getElementById('mobileMenu');
hBtn.onclick = () => { hBtn.classList.toggle('active'); mMenu.classList.toggle('active'); };
function closeMenu() { hBtn.classList.remove('active'); mMenu.classList.remove('active'); }
window.closeMenu = closeMenu;

// Typewriter
const words = ["SYNTHETIC.", "LIMITLESS.", "AUTONOMOUS.", "INTELLIGENT.", "ON-DEMAND."];
let wIdx = 0, cIdx = 0, isDel = false;
function type() {
    const cur = words[wIdx];
    const target = document.getElementById('typewriter');
    target.textContent = isDel ? cur.substring(0, cIdx--) : cur.substring(0, cIdx++);
    if(!isDel && cIdx > cur.length) { isDel = true; setTimeout(type, 2000); }
    else if(isDel && cIdx === 0) { isDel = false; wIdx = (wIdx + 1) % words.length; setTimeout(type, 500); }
    else setTimeout(type, isDel ? 60 : 120);
}
type();

// Slider & Detail Logic
const personas = [
    { name: 'AURA-01', eth: 'Nordic', img: 'https://cdn.midjourney.com/5a29b67b-d7f1-4cd9-b451-7d8dbfe6f7c0/0_2.png', brief: 'Optimized for high-end cinematic consistency. Features advanced micro-expression mapping and photorealistic skin subsurface scattering.' },
    { name: 'KAI-88', eth: 'Europe', img: 'https://cdn.midjourney.com/e313108a-0498-45c0-9c7c-497c11e39af1/0_0.png', brief: 'Designed for high-action performance. Neural weights balanced for intense emotional range and dynamic physical movement.' },
    { name: 'NOVA-X', eth: 'Mixed', img: 'https://cdn.midjourney.com/71fd83e7-18a5-4505-8afc-1a7ffd519a2d/0_1.png', brief: 'Versatile archetype for global fashion campaigns. High-fashion structural symmetry with 8K texture fidelity.' },
    { name: 'Karin', eth: 'Middle East', img: 'https://cdn.midjourney.com/4d8f53d7-8581-4298-8a27-6441dc51b84e/0_2.png', brief: 'Corporate and lifestyle specialist. Optimized for natural speech synthesis and soft, approachable facial geometry.' },
    { name: 'Adela', eth: 'Latino', img: 'https://cdn.midjourney.com/bfc273bd-484a-4489-92d0-b87935c7326b/0_3.png', brief: 'Warm, authentic persona for mass-market appeal. Features high-diversity seed parameters for multi-context commercial use.' },
    { name: 'LUX-17', eth: 'Scandinavian', img: 'https://cdn.midjourney.com/692ae4b7-5cb8-4f7a-b5f6-5f2ccbb7f582/0_3.png', brief: 'Minimalist luxury archetype. Tuned for high-end fashion, editorial framing, and monochrome-heavy art direction.' },
    { name: 'RHEA', eth: 'Latino', img: 'https://cdn.midjourney.com/4d8f53d7-8581-4298-8a27-6441dc51b84e/0_0.png', brief: 'Tech-forward spokesperson optimized for product explainer content, live events, and multilingual delivery.' },
    { name: 'ONYX-5', eth: 'Afro-Caribbean', img: 'https://cdn.midjourney.com/22da75f7-345c-462b-b08b-baffb01e765c/0_0.png', brief: 'High-contrast cinematic profile with strong silhouette clarity. Built for trailers, sports, and motion-heavy ads.' },
    { name: 'MIRA', eth: 'East Asian', img: 'https://cdn.midjourney.com/4eb6c4f4-f6d9-421f-9568-507ad0488e6e/0_2.png', brief: 'Soft commercial lifestyle persona. Balanced warmth and precision for beauty, wellness, and retail campaigns.' }
];

const track = document.getElementById('slider-track');
const viewport = document.getElementById('slider-viewport');
const leftBtn = document.getElementById('slider-left');
const rightBtn = document.getElementById('slider-right');
function buildTrack() {
    track.innerHTML = '';
    const cardStep = 250;
    const minItems = Math.ceil((viewport.clientWidth + cardStep) / cardStep);
    const repeats = Math.max(1, Math.ceil(minItems / personas.length));
    const base = Array.from({ length: repeats }, () => personas).flat();
    const looped = base.concat(base);
    looped.forEach(p => {
        const card = document.createElement('div');
        card.className = 'actor-card';
        card.onclick = () => {
            document.getElementById('det-name').innerText = p.name;
            document.getElementById('det-eth').innerText = p.eth;
            document.getElementById('det-img').src = p.img;
            document.getElementById('det-brief').innerText = p.brief;
            document.getElementById('detail-view').scrollIntoView({behavior:'smooth'});
        };
        card.innerHTML = `<img src="${p.img}"><div class="card-overlay"><h4>${p.name}</h4><small class="actor-ethnicity">${p.eth}</small></div>`;
        track.appendChild(card);
    });
}

let autoScroll = true;
let resumeTimer = null;
const scrollSpeed = 0.6;
let loopSize = 0;
let position = 0;
let dragging = false;
let lastX = 0;

function initLoop() {
    loopSize = track.scrollWidth / 2;
    position = 0;
    track.style.transform = `translateX(${-position}px)`;
}

function rebuildTrack(preservePosition = false) {
    const progress = preservePosition && loopSize ? (position / loopSize) : 0;
    buildTrack();
    loopSize = track.scrollWidth / 2;
    position = loopSize ? progress * loopSize : 0;
    wrapPosition();
    track.style.transform = `translateX(${-position}px)`;
}

function wrapPosition() {
    if (!loopSize) return;
    position = ((position % loopSize) + loopSize) % loopSize;
}

function step() {
    if (autoScroll) {
        position += scrollSpeed;
        wrapPosition();
        track.style.transform = `translateX(${-position}px)`;
    }
    requestAnimationFrame(step);
}

function pauseAuto() {
    autoScroll = false;
    if (resumeTimer) clearTimeout(resumeTimer);
}

function resumeAuto() {
    if (resumeTimer) clearTimeout(resumeTimer);
    resumeTimer = setTimeout(() => { autoScroll = true; }, 1200);
}

viewport.addEventListener('pointerdown', (e) => {
    dragging = true;
    lastX = e.clientX;
    viewport.classList.add('is-dragging');
    pauseAuto();
});
viewport.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    lastX = e.clientX;
    position -= dx;
    wrapPosition();
    track.style.transform = `translateX(${-position}px)`;
    e.preventDefault();
});
viewport.addEventListener('pointerup', () => {
    dragging = false;
    viewport.classList.remove('is-dragging');
    resumeAuto();
});
viewport.addEventListener('pointercancel', () => {
    dragging = false;
    viewport.classList.remove('is-dragging');
    resumeAuto();
});
viewport.addEventListener('pointerleave', () => {
    if (!dragging) return;
    dragging = false;
    viewport.classList.remove('is-dragging');
    resumeAuto();
});

rebuildTrack(false);
requestAnimationFrame(step);

const arrowStep = 220;
function nudge(dir) {
    pauseAuto();
    position += dir * arrowStep;
    wrapPosition();
    track.style.transform = `translateX(${-position}px)`;
    resumeAuto();
}

let holdTimer = null;
let holdActive = false;
let suppressClick = false;
function startHold(dir) {
    pauseAuto();
    holdActive = true;
    holdTimer = setInterval(() => {
        position += dir * 10;
        wrapPosition();
        track.style.transform = `translateX(${-position}px)`;
    }, 16);
}
function stopHold() {
    if (holdTimer) clearInterval(holdTimer);
    holdTimer = null;
    if (holdActive) suppressClick = true;
    holdActive = false;
    resumeAuto();
}

leftBtn.addEventListener('click', () => { if (suppressClick) { suppressClick = false; return; } nudge(-1); });
rightBtn.addEventListener('click', () => { if (suppressClick) { suppressClick = false; return; } nudge(1); });
leftBtn.addEventListener('pointerdown', () => startHold(-1));
rightBtn.addEventListener('pointerdown', () => startHold(1));
leftBtn.addEventListener('pointerup', stopHold);
rightBtn.addEventListener('pointerup', stopHold);
leftBtn.addEventListener('pointerleave', stopHold);
rightBtn.addEventListener('pointerleave', stopHold);
leftBtn.addEventListener('pointercancel', stopHold);
rightBtn.addEventListener('pointercancel', stopHold);

window.addEventListener('resize', () => {
    rebuildTrack(true);
});
