const piano = document.getElementById("piano");

/* ---------- AUDIO ---------- */
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playNote(freq) {
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = "sine";
  osc.frequency.value = freq;

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start();
  gain.gain.exponentialRampToValueAtTime(
    0.0001,
    audioCtx.currentTime + 1
  );
  osc.stop(audioCtx.currentTime + 1);
}

/* ---------- PIANO KEYS ---------- */
const blackPattern = [1, 1, 0, 1, 1, 1, 0]; // black key positions
let noteIndex = 0; // 88 notes total (A0 start)

/* Create 52 white keys */
for (let i = 0; i < 52; i++) {

  // White key
  const whiteKey = document.createElement("div");
  whiteKey.classList.add("white");

  const whiteFreq = 27.5 * Math.pow(2, noteIndex / 12);
  whiteKey.addEventListener("click", () => playNote(whiteFreq));

  piano.appendChild(whiteKey);
  noteIndex++;

  // Black key
  if (blackPattern[i % 7] === 1 && i < 51) {
    const blackKey = document.createElement("div");
    blackKey.classList.add("black");

    const blackFreq = 27.5 * Math.pow(2, noteIndex / 12);
    blackKey.style.left = `${(i * 40) + 28}px`;

    blackKey.addEventListener("click", (e) => {
      e.stopPropagation();
      playNote(blackFreq);
    });

    piano.appendChild(blackKey);
    noteIndex++;
  }
}
