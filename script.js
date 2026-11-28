// 1. 信封開啟邏輯
const envelope = document.getElementById('envelope');
const envelopeContainer = document.getElementById('envelope-container');
const cardContainer = document.getElementById('card-container');

envelope.addEventListener('click', () => {
    envelope.classList.add('open');
    playBirthdayTune(); // 播放生日快樂歌旋律
    setTimeout(() => {
        envelopeContainer.classList.add('hidden');
        cardContainer.classList.remove('hidden');
        fireConfetti();
        initScratchCard();
    }, 600);
});

// 2. 吹熄蠟燭邏輯
const candle = document.getElementById('candle');
const flame = document.getElementById('flame');
const cakeHint = document.getElementById('cake-hint');
let isBlown = false;

candle.addEventListener('click', () => {
    if (!isBlown) {
        flame.style.display = 'none';
        cakeHint.textContent = '🎉 願望一定會實現！生日快樂！';
        isBlown = true;
        fireConfetti();
    }
});

// 3. 彩帶特效
function fireConfetti() {
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
    });
}

// 4. 內建網頁合成器播放「生日快樂歌」前兩句
function playBirthdayTune() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    
    // 音符頻率與拍子 (祝你生日快樂 x 2)
    const notes = [
        { freq: 261.63, dur: 0.3 }, { freq: 261.63, dur: 0.3 },
        { freq: 293.66, dur: 0.6 }, { freq: 261.63, dur: 0.6 },
        { freq: 349.23, dur: 0.6 }, { freq: 329.63, dur: 1.0 },
        { freq: 261.63, dur: 0.3 }, { freq: 261.63, dur: 0.3 },
        { freq: 293.66, dur: 0.6 }, { freq: 261.63, dur: 0.6 },
        { freq: 392.00, dur: 0.6 }, { freq: 349.23, dur: 1.0 }
    ];

    let time = ctx.currentTime + 0.1;
    notes.forEach(note => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(note.freq, time);
        gain.gain.setValueAtTime(0.15, time);
        gain.gain.exponentialRampToValueAtTime(0.001, time + note.dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(time);
        osc.stop(time + note.dur);
        time += note.dur;
    });
}

// 5. 刮刮樂功能（支援電腦滑鼠與手機觸控）
function initScratchCard() {
    const canvas = document.getElementById('scratch-canvas');
    const ctx = canvas.getContext('2d');
    let isDrawing = false;

    // 繪製銀色塗層
    ctx.fillStyle = '#adb5bd';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#495057';
    ctx.font = 'bold 16px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('✨ 用手指或滑鼠刮開 ✨', canvas.width / 2, canvas.height / 2 + 6);

    ctx.globalCompositeOperation = 'destination-out';

    function getPos(e) {
        const rect = canvas.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        return {
            x: clientX - rect.left,
            y: clientY - rect.top
        };
    }

    function scratch(e) {
        if (!isDrawing) return;
        e.preventDefault();
        const pos = getPos(e);
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 18, 0, Math.PI * 2);
        ctx.fill();
    }

    canvas.addEventListener('mousedown', (e) => { isDrawing = true; scratch(e); });
    canvas.addEventListener('mousemove', scratch);
    window.addEventListener('mouseup', () => { isDrawing = false; });

    canvas.addEventListener('touchstart', (e) => { isDrawing = true; scratch(e); });
    canvas.addEventListener('touchmove', scratch);
    window.addEventListener('touchend', () => { isDrawing = false; });
}
