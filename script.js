/**
 * ============================================================================
 * 1. PENGATURAN LIRIK & WAKTU (DISESUAIKAN DENGAN LAGU1.MP3)
 * ============================================================================
 */
const LYRICS_SCRIPT = [
  {
    time: 0.4,
    obj: "cosmos",
    method: "steady",
    arg1: "step_outside",
    key: "vibe",
    arg2: "let's go steady, let's go out",
    speed: 38
  },
  {
    time: 2.3,
    obj: "orbit",
    method: "announce",
    arg1: "wide_sky",
    key: "loud",
    arg2: "and tell the whole damn world how",
    speed: 40
  },
  {
    time: 4.5,
    obj: "nebula",
    method: "awaken",
    arg1: "one_night",
    key: "spark",
    arg2: "i was born in bed and i stopped the internet",
    speed: 38
  },
  {
    time: 10.8,
    obj: "starlight",
    method: "sense",
    arg1: "inner_glow",
    key: "intuition",
    arg2: "it's feminine intuition",
    speed: 40
  },
  {
    time: 13.5,
    obj: "galaxy",
    method: "picture",
    arg1: "always_seen",
    key: "vision",
    arg2: "'cause i always had a vision of us standing like this",
    speed: 38
  },
  {
    time: 18.2,
    obj: "aurora",
    method: "move",
    arg1: "back_row",
    key: "rhythm",
    arg2: "i'm a press up in the back, do my new",
    speed: 40
  },
  {
    time: 21.6,
    obj: "horizon",
    method: "shine",
    arg1: "golden_hall",
    key: "frame",
    arg2: "look like an angel on the walls of versailles",
    speed: 38
  },
  {
    time: 25.6,
    obj: "universe",
    method: "feel",
    arg1: "peak_light",
    key: "alive",
    arg2: "the most alive i've ever been",
    speed: 40
  },
  {
    time: 29.5,
    obj: "midnight",
    method: "whisper",
    arg1: "dark_orbit",
    key: "close",
    arg2: "then kiss me in the night",
    speed: 42
  }
];

/**
 * ============================================================================
 * 2. MESIN LATAR BELAKANG KOSMIK (BINTANG, NEBULA, METEOR & PARTIKEL KETIKAN)
 * ============================================================================
 */
class CosmicField {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.stars = [];
    this.meteors = [];
    this.sparkParticles = [];
    this.width = 0;
    this.height = 0;
    this.audioEnergy = 0;

    this.resize();
    window.addEventListener("resize", () => this.resize());
    this.initStars();
  }

  resize() {
    this.width = this.canvas.width = window.innerWidth;
    this.height = this.canvas.height = window.innerHeight;
  }

  initStars() {
    this.stars = [];
    const totalStars = Math.min(240, Math.floor((this.width * this.height) / 6500));
    const starColors = ["#ffffff", "#bae6fd", "#e9d5ff", "#fbcfe8", "#fef08a"];

    for (let i = 0; i < totalStars; i++) {
      this.stars.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        radius: Math.random() * 1.7 + 0.3,
        alpha: Math.random() * 0.8 + 0.2,
        twinkleSpeed: Math.random() * 0.025 + 0.006,
        twinkleDir: Math.random() > 0.5 ? 1 : -1,
        driftX: (Math.random() - 0.5) * 0.08,
        driftY: (Math.random() - 0.5) * 0.08,
        color: starColors[Math.floor(Math.random() * starColors.length)]
      });
    }
  }

  spawnMeteor() {
    if (Math.random() < 0.008 && this.meteors.length < 2) {
      this.meteors.push({
        x: Math.random() * this.width * 0.85,
        y: Math.random() * this.height * 0.35,
        len: Math.random() * 90 + 60,
        speed: Math.random() * 9 + 7,
        angle: Math.PI / 4 + (Math.random() * 0.15 - 0.075),
        alpha: 1
      });
    }
  }

  emitTypingSpark(screenX, screenY) {
    const palette = ["#38bdf8", "#c084fc", "#fb7185", "#facc15", "#34d399"];
    for (let i = 0; i < 3; i++) {
      this.sparkParticles.push({
        x: screenX,
        y: screenY,
        vx: (Math.random() - 0.5) * 2.2,
        vy: (Math.random() - 0.8) * 2.2,
        size: Math.random() * 2.2 + 0.8,
        alpha: 0.95,
        color: palette[Math.floor(Math.random() * palette.length)]
      });
    }
  }

  render() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    const bgGrad = ctx.createRadialGradient(
      this.width * 0.5,
      this.height * 0.45,
      40,
      this.width * 0.5,
      this.height * 0.5,
      Math.max(this.width, this.height) * 0.85
    );
    bgGrad.addColorStop(0, "#0b0924");
    bgGrad.addColorStop(0.55, "#060516");
    bgGrad.addColorStop(1, "#020108");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, this.width, this.height);

    for (const s of this.stars) {
      s.x += s.driftX;
      s.y += s.driftY;

      if (s.x < 0) s.x = this.width;
      if (s.x > this.width) s.x = 0;
      if (s.y < 0) s.y = this.height;
      if (s.y > this.height) s.y = 0;

      s.alpha += s.twinkleSpeed * s.twinkleDir;
      if (s.alpha >= 1) {
        s.alpha = 1;
        s.twinkleDir = -1;
      } else if (s.alpha <= 0.15) {
        s.alpha = 0.15;
        s.twinkleDir = 1;
      }

      const pulseRadius = s.radius + this.audioEnergy * 0.9;
      ctx.beginPath();
      ctx.arc(s.x, s.y, pulseRadius, 0, Math.PI * 2);
      ctx.fillStyle = s.color;
      ctx.globalAlpha = Math.min(1, s.alpha + this.audioEnergy * 0.25);
      ctx.fill();
    }

    this.spawnMeteor();
    for (let i = this.meteors.length - 1; i >= 0; i--) {
      const m = this.meteors[i];
      const endX = m.x - Math.cos(m.angle) * m.len;
      const endY = m.y - Math.sin(m.angle) * m.len;

      const grad = ctx.createLinearGradient(m.x, m.y, endX, endY);
      grad.addColorStop(0, `rgba(255, 255, 255, ${m.alpha})`);
      grad.addColorStop(1, "rgba(56, 189, 248, 0)");

      ctx.beginPath();
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(endX, endY);
      ctx.stroke();

      m.x += Math.cos(m.angle) * m.speed;
      m.y += Math.sin(m.angle) * m.speed;
      m.alpha -= 0.016;

      if (m.alpha <= 0) {
        this.meteors.splice(i, 1);
      }
    }

    for (let i = this.sparkParticles.length - 1; i >= 0; i--) {
      const p = this.sparkParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= 0.025;

      if (p.alpha <= 0) {
        this.sparkParticles.splice(i, 1);
        continue;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.fill();
    }

    ctx.globalAlpha = 1;
    requestAnimationFrame(() => this.render());
  }
}

/**
 * ============================================================================
 * 3. KONTROL UTAMA, AUTO-PANNING KAMERA & ANIMASI KETIKAN SINTAKS
 * ============================================================================
 */
document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("cosmicCanvas");
  const cosmic = new CosmicField(canvas);
  cosmic.render();

  const startOverlay = document.getElementById("startOverlay");
  const launchBtn = document.getElementById("launchBtn");
  const hudControls = document.getElementById("hudControls");
  const playPauseBtn = document.getElementById("playPauseBtn");
  const restartBtn = document.getElementById("restartBtn");
  const progressBar = document.getElementById("progressBar");
  const timeDisplay = document.getElementById("timeDisplay");

  const audio = document.getElementById("bgAudio");
  const cameraRig = document.getElementById("cameraRig");
  const codeContainer = document.getElementById("codeContainer");
  const glow1 = document.querySelector(".glow-1");
  const glow2 = document.querySelector(".glow-2");

  let audioCtx, analyser, dataArray;
  let isPlaying = false;
  let currentLineIndex = -1;
  let activeTypingTimer = null;

  let camX = 0;
  let camY = 0;

  function setupAudioAnalyser() {
    if (audioCtx) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContext();
      const source = audioCtx.createMediaElementSource(audio);
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 64;
      source.connect(analyser);
      analyser.connect(audioCtx.destination);
      dataArray = new Uint8Array(analyser.frequencyBinCount);
    } catch (e) {
      analyser = null;
    }
  }

  function updateAudioReactivity() {
    if (analyser && isPlaying) {
      analyser.getByteFrequencyData(dataArray);
      let bassSum = 0;
      for (let i = 0; i < 6; i++) bassSum += dataArray[i];
      const normalized = bassSum / (6 * 255);
      cosmic.audioEnergy = normalized;

      glow1.style.transform = `scale(${1 + normalized * 0.25})`;
      glow2.style.transform = `scale(${1 + normalized * 0.22})`;
    } else {
      cosmic.audioEnergy *= 0.92;
    }
    requestAnimationFrame(updateAudioReactivity);
  }
  updateAudioReactivity();

  function buildTokens(item) {
    return [
      { text: item.obj, cls: "tok-obj" },
      { text: ".", cls: "tok-punct" },
      { text: item.method, cls: "tok-method" },
      { text: '( "', cls: "tok-punct" },
      { text: item.arg1, cls: "tok-str1" },
      { text: '" ){ ', cls: "tok-punct" },
      { text: item.key, cls: "tok-key" },
      { text: ': "', cls: "tok-punct" },
      { text: item.arg2, cls: "tok-str2" },
      { text: '" }', cls: "tok-punct" }
    ];
  }

  function updateCameraFocus(lineEl, cursorEl) {
    const viewportW = window.innerWidth;
    const lineIndex = Array.from(codeContainer.children).indexOf(lineEl);

    const lineHeightStep = 64;
    camY = -(lineIndex * lineHeightStep);

    if (cursorEl) {
      const cursorOffsetLeft = cursorEl.offsetLeft;
      const safeBoundary = viewportW * 0.56;

      if (cursorOffsetLeft > safeBoundary) {
        camX = -(cursorOffsetLeft - safeBoundary);
      } else {
        camX = 0;
      }
    } else {
      camX = 0;
    }

    cameraRig.style.transform = `translate3d(${camX}px, ${camY}px, 0)`;

    if (cursorEl) {
      const rect = cursorEl.getBoundingClientRect();
      cosmic.emitTypingSpark(rect.left + 4, rect.top + rect.height / 2);
    }
  }

  function updateDepthBlur() {
    const lines = Array.from(codeContainer.children);
    const lastIdx = lines.length - 1;

    lines.forEach((line, idx) => {
      line.classList.remove("active", "past-1", "past-2", "past-3");
      const diff = lastIdx - idx;
      if (diff === 0) line.classList.add("active");
      else if (diff === 1) line.classList.add("past-1");
      else if (diff === 2) line.classList.add("past-2");
      else line.classList.add("past-3");
    });
  }

  function renderAnimatedLine(item) {
    if (activeTypingTimer) clearInterval(activeTypingTimer);

    const oldCursor = codeContainer.querySelector(".typing-cursor");
    if (oldCursor) oldCursor.remove();

    const lineEl = document.createElement("div");
    lineEl.className = "code-line active";
    codeContainer.appendChild(lineEl);

    updateDepthBlur();

    const tokens = buildTokens(item);
    const spanElements = tokens.map((tok) => {
      const span = document.createElement("span");
      span.className = tok.cls;
      lineEl.appendChild(span);
      return { span, fullText: tok.text };
    });

    const cursor = document.createElement("span");
    cursor.className = "typing-cursor";
    lineEl.appendChild(cursor);

    updateCameraFocus(lineEl, cursor);

    let tokIdx = 0;
    let charIdx = 0;

    activeTypingTimer = setInterval(() => {
      if (!isPlaying) return;

      if (tokIdx >= spanElements.length) {
        clearInterval(activeTypingTimer);
        activeTypingTimer = null;
        return;
      }

      const currentToken = spanElements[tokIdx];
      currentToken.span.textContent += currentToken.fullText[charIdx];
      charIdx++;

      updateCameraFocus(lineEl, cursor);

      if (charIdx >= currentToken.fullText.length) {
        tokIdx++;
        charIdx = 0;
      }
    }, item.speed || 42);
  }

  function syncLyricsLoop() {
    if (isPlaying) {
      const now = audio.currentTime;

      if (audio.duration) {
        const pct = (now / audio.duration) * 100;
        progressBar.style.width = `${pct}%`;
      }
      const mins = String(Math.floor(now / 60)).padStart(2, "0");
      const secs = String(Math.floor(now % 60)).padStart(2, "0");
      timeDisplay.textContent = `${mins}:${secs}`;

      let targetIdx = -1;
      for (let i = 0; i < LYRICS_SCRIPT.length; i++) {
        if (now >= LYRICS_SCRIPT[i].time) {
          targetIdx = i;
        } else {
          break;
        }
      }

      if (targetIdx !== -1 && targetIdx !== currentLineIndex) {
        currentLineIndex = targetIdx;
        renderAnimatedLine(LYRICS_SCRIPT[currentLineIndex]);
      }
    }
    requestAnimationFrame(syncLyricsLoop);
  }
  syncLyricsLoop();

  launchBtn.addEventListener("click", async () => {
    setupAudioAnalyser();
    if (audioCtx && audioCtx.state === "suspended") {
      await audioCtx.resume();
    }

    startOverlay.classList.add("fade-out");
    hudControls.classList.remove("hidden");

    try {
      await audio.play();
      isPlaying = true;
      playPauseBtn.textContent = "❚❚";
    } catch (err) {
      isPlaying = true;
      runFallbackTimer();
    }
  });

  function runFallbackTimer() {
    let fakeTime = 0;
    setInterval(() => {
      if (!isPlaying || !audio.paused) return;
      fakeTime += 0.1;
      for (let i = 0; i < LYRICS_SCRIPT.length; i++) {
        if (fakeTime >= LYRICS_SCRIPT[i].time && i > currentLineIndex) {
          currentLineIndex = i;
          renderAnimatedLine(LYRICS_SCRIPT[currentLineIndex]);
        }
      }
    }, 100);
  }

  playPauseBtn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play();
      isPlaying = true;
      playPauseBtn.textContent = "❚❚";
    } else {
      audio.pause();
      isPlaying = false;
      playPauseBtn.textContent = "▶";
    }
  });

  restartBtn.addEventListener("click", () => {
    if (activeTypingTimer) clearInterval(activeTypingTimer);
    codeContainer.innerHTML = "";
    currentLineIndex = -1;
    camX = 0;
    camY = 0;
    cameraRig.style.transform = "translate3d(0px, 0px, 0)";
    audio.currentTime = 0;
    audio.play();
    isPlaying = true;
    playPauseBtn.textContent = "❚❚";
  });

  window.addEventListener("keydown", (e) => {
    if (e.key.toLowerCase() === "t" && isPlaying) {
      console.log(`Timestamp baru -> time: ${audio.currentTime.toFixed(2)}`);
    }
  });
});
