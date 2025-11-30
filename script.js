// Show Clock Function
function showClock(clockName) {
    document.querySelectorAll('.clock').forEach(c => c.classList.remove('active'));
    document.getElementById(clockName).classList.add('active');
}

// --- ROBOTIC BEEP SOUND (No mp3) ---
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playTick() {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "square";
    osc.frequency.value = 900;

    gain.gain.setValueAtTime(0.25, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.1);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + 0.1);
}

// --- UNIVERSAL CLOCK UPDATE ---
function updateTime() {
    const now = new Date();
    let h = now.getHours(), m = now.getMinutes(), s = now.getSeconds();

    const ampm = h >= 12 ? "PM" : "AM";
    const h12 = (h % 12) || 12;

    const h2 = String(h).padStart(2, '0');
    const m2 = String(m).padStart(2, '0');
    const s2 = String(s).padStart(2, '0');
    const h12p = String(h12).padStart(2, '0');

    // Digital
    document.getElementById("digital-clock").textContent = `${h2}:${m2}:${s2}`;

    // Neon
    document.getElementById("neon-clock").textContent = `${h12p}:${m2}:${s2}`;
    document.getElementById("neon-ampm").textContent = ampm;

    // Flip
    document.getElementById("flip-time").textContent = `${h2}:${m2}:${s2}`;

    // Analog
    document.querySelector(".hour").style.transform = `rotate(${(h % 12) * 30 + m*0.5}deg)`;
    document.querySelector(".minute").style.transform = `rotate(${m * 6}deg)`;
    document.querySelector(".second").style.transform = `rotate(${s * 6}deg)`;
}

updateTime();
setInterval(() => {
    updateTime();
    playTick();
}, 1000);

// --- THEME SYSTEM (AUTO SAVE) ---
(function loadTheme() {
    const saved = localStorage.getItem("theme");
    if (saved) document.body.className = saved;
})();
function setTheme(theme) {
    document.body.className = theme;
    localStorage.setItem("theme", theme);
}
