// Matrix Background
const canvas = document.getElementById('matrix-canvas');
if (canvas) {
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
}
