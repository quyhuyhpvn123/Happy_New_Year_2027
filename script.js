/* ==========================================================================
   NEW YEAR'S EVE CINEMATIC EXPERIENCE — OPTIMIZED INTERACTIVE ENGINE
   - Live Midnight (00:00:00) Countdown & Auto-Trigger
   - 5-Second Test Countdown & Instant Start Button
   - High-FPS Canvas Fireworks, Pre-baked Bokeh Sprites & Zero-Alloc Trails
   - Pooled Web Audio API Soundscape with Dynamics Compressor
   - Royal Red Velvet Bézier Curtain & Sculptural 20 | 26→27 Year Emblems
   ========================================================================== */

(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     1. CONFIGURATION & POETIC WISHES DATA
  ------------------------------------------------------------------------ */
  const WISH_DURATION_MS = 9000;
  const MIDNIGHT_OVERTURE_MS = 8000;
  const MAX_PARTICLES = 2000;
  const MAX_CONFETTI = 220;
  const MAX_MOUSE_SPARKS = 160;
  const TRAIL_LEN = 10;
  const ROCKET_TRAIL_LEN = 12;

  // HDR Hanabi palettes: [primary, accent, colorShift]
  const FIREWORK_PALETTES = [
    ["#ffe8a3", "#f6b94d", "#ff884d"], // Royal Gold -> Amber
    ["#ff9ec4", "#ff5d9e", "#7ce8ff"], // Sakura Rose -> Icy Cyan
    ["#7ce8ff", "#38b6ff", "#ffd66e"], // Sapphire -> Champagne Gold
    ["#7cf5c9", "#3ad99f", "#ff9ebd"], // Emerald -> Lotus Pink
    ["#d0a3ff", "#9f6bff", "#ffd578"], // Amethyst -> Warm Gold
    ["#ffb088", "#ff6b5b", "#ffe27a"], // Sunset Coral -> Gold
  ];
  const FIREWORK_STYLES = ["brocadeCrown", "colorPeony", "crossette", "ringSaturn", "spiralPalm", "chrysanthemum"];
  const CONFETTI_COLORS = ["#ff4d4f", "#ffd666", "#ffadd2", "#7ce0c3", "#fff5d6"];
  const MOUSE_SPARK_COLORS = ["#fff6d6", "#ffd678", "#f5a3be", "#ffe9a8", "#ffffff"];

  const LIFE_ASPECTS = [
    {
      id: "health",
      chapter: "01 / 04",
      badge: "Sức Khỏe & Bình An",
      bannerLeft: "♥ SỨC KHỎE DỒI DÀO ♥",
      bannerRight: "✦ BÌNH AN MỖI NGÀY ✦",
      title: "Thân Tâm An Lạc, Năng Lượng Dồi Dào",
      body:
        "Chúc bạn một năm mới luôn khỏe mạnh và bình an từ sâu bên trong. Mong những mỏi mệt, lo âu của năm cũ lùi lại phía sau, nhường chỗ cho những giấc ngủ thật sâu, những sớm mai trong trẻo và một trái tim luôn nhẹ nhõm giữa nhịp sống vội vã.",
      quote: "“Bình an không ở đâu xa — bình an bắt đầu từ một trái tim khỏe mạnh và biết thương lấy chính mình.”",
      image: "assets/images/aspect-health.jpg",
      accent: "#7ce0c3",
      accentSoft: "rgba(124, 224, 195, 0.16)",
      iconSvg: `
        <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <g class="anim-heart-beat" style="transform-origin: 18px 18px">
            <path d="M18 30C18 30 6 22.8 6 13.8C6 9.8 9.2 6.8 13 6.8C15.4 6.8 17.2 8.1 18 9.9C18.8 8.1 20.6 6.8 23 6.8C26.8 6.8 30 9.8 30 13.8C30 22.8 18 30 18 30Z" fill="rgba(124, 224, 195, 0.16)"/>
            <path d="M10.5 17.5H14.2L16.3 13L19.5 21.5L21.6 17.5H25.5" opacity="0.34"/>
            <path class="anim-ecg-pulse" d="M10.5 17.5H14.2L16.3 13L19.5 21.5L21.6 17.5H25.5" stroke="#ffffff" stroke-width="2.1"/>
          </g>
        </svg>
      `,
    },
    {
      id: "career",
      chapter: "02 / 04",
      badge: "Sự Nghiệp & Bứt Phá",
      bannerLeft: "★ SỰ NGHIỆP THĂNG HOA ★",
      bannerRight: "✦ BỨT PHÁ THÀNH CÔNG ✦",
      title: "Vững Bước Tỏa Sáng, Chạm Đỉnh Cao Mới",
      body:
        "Chúc mọi nỗ lực âm thầm và kiên trì của bạn trong suốt thời gian qua sẽ đơm hoa kết trái rực rỡ. Mong con đường phía trước luôn rộng mở với những cơ hội xứng đáng, để mỗi ngày làm việc là một bước tiến tự hào và đầy cảm hứng.",
      quote: "“Cứ vững tin tiến về phía ánh sáng — bầu trời năm mới đủ rộng để nâng cánh mọi ước mơ của bạn.”",
      image: "assets/images/aspect-career.jpg",
      accent: "#f5c26b",
      accentSoft: "rgba(245, 194, 107, 0.16)",
      iconSvg: `
        <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <g class="anim-ray-a" style="transform-origin: 18px 18px" stroke="#fff4cc" stroke-width="1.4">
            <line x1="18" y1="1.5" x2="18" y2="4.2"/>
            <line x1="34.5" y1="18" x2="31.8" y2="18"/>
            <line x1="18" y1="34.5" x2="18" y2="31.8"/>
            <line x1="1.5" y1="18" x2="4.2" y2="18"/>
          </g>
          <g class="anim-ray-b" style="transform-origin: 18px 18px" stroke="#ffd885" stroke-width="1.3">
            <line x1="6.4" y1="6.4" x2="8.5" y2="8.5"/>
            <line x1="29.6" y1="6.4" x2="27.5" y2="8.5"/>
            <line x1="29.6" y1="29.6" x2="27.5" y2="27.5"/>
            <line x1="6.4" y1="29.6" x2="8.5" y2="27.5"/>
          </g>
          <g class="anim-career-star" style="transform-origin: 18px 18px">
            <polygon points="18 6.5 21.3 14.3 29.8 15 23.2 20.5 25.3 28.8 18 24.3 10.7 28.8 12.8 20.5 6.2 15 14.7 14.3 18 6.5" fill="rgba(245, 194, 107, 0.2)"/>
            <circle class="anim-star-core" style="transform-origin: 18px 18px" cx="18" cy="18" r="2.5" fill="#fff7d6" stroke="none"/>
          </g>
        </svg>
      `,
    },
    {
      id: "family",
      chapter: "03 / 04",
      badge: "Gia Đình & Hạnh Phúc",
      bannerLeft: "♥ GIA ĐÌNH ẤM ÁP ♥",
      bannerRight: "✦ HẠNH PHÚC ĐONG ĐẦY ✦",
      title: "Mái Ấm Sum Vầy, Tiếng Cười Đong Đầy",
      body:
        "Chúc ngôi nhà của bạn quanh năm luôn rộn rã tiếng cười, những bữa cơm sum họp ấm áp và những cái ôm dịu dàng sau mỗi ngày dài. Dù đi xa đến đâu, mong bạn luôn có một chốn bình yên để trở về và những người thân luôn mạnh khỏe bên cạnh.",
      quote: "“Hạnh phúc đôi khi thật giản dị — là ánh đèn vàng ấm áp và những người thương vẫn luôn đủ đầy bên nhau.”",
      image: "assets/images/aspect-family.jpg",
      accent: "#ff9e7d",
      accentSoft: "rgba(255, 158, 125, 0.16)",
      iconSvg: `
        <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <circle class="anim-hearth-glow" style="transform-origin: 18px 22px" cx="18" cy="22" r="9" fill="rgba(255, 180, 130, 0.32)" stroke="none"/>
          <circle class="anim-smoke-a" cx="25.5" cy="9.5" r="1.4" fill="#ffe6b5" stroke="none"/>
          <circle class="anim-smoke-b" cx="27.5" cy="7.5" r="1.1" fill="#ffb899" stroke="none"/>
          <path d="M5.5 18L18 7.5L30.5 18"/>
          <path d="M9.5 15.2V29.5H26.5V15.2" fill="rgba(255, 158, 125, 0.1)"/>
          <path class="anim-home-heart" style="transform-origin: 18px 21.2px" d="M18 25.2C18 25.2 13.6 22.4 13.6 19.4C13.6 17.8 14.8 16.7 16.2 16.7C17.1 16.7 17.7 17.2 18 17.9C18.3 17.2 18.9 16.7 19.8 16.7C21.2 16.7 22.4 17.8 22.4 19.4C22.4 22.4 18 25.2 18 25.2Z" fill="rgba(255, 206, 175, 0.36)" stroke="#ffe8d6"/>
        </svg>
      `,
    },
    {
      id: "prosperity",
      chapter: "04 / 04",
      badge: "Tài Lộc & May Mắn",
      bannerLeft: "✦ TÀI LỘC ĐỦ ĐẦY ✦",
      bannerRight: "★ VẠN ĐIỀU MAY MẮN ★",
      title: "Thuận Buồm Xuôi Gió, Đủ Đầy Viên Mãn",
      body:
        "Chúc năm mới gõ cửa mang theo thật nhiều duyên lành, cơ hội tốt đẹp và sự sung túc đủ đầy. Mong mọi dự định bạn ấp ủ đều hanh thông suôn sẻ, tài chính vững vàng để bạn tự do khám phá thế giới và tận hưởng trọn vẹn từng khoảnh khắc đáng nhớ.",
      quote: "“Chúc cho mọi điều tốt đẹp nhất sẽ ghé thăm đúng lúc — rực rỡ như bầu trời pháo hoa đêm đầu năm mới.”",
      image: "assets/images/aspect-prosperity.jpg",
      accent: "#ffd578",
      accentSoft: "rgba(255, 213, 120, 0.16)",
      iconSvg: `
        <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path class="anim-diamond-star" style="transform-origin: 18px 18px" d="M18 6C19.4 12.1 23.9 16.6 30 18C23.9 19.4 19.4 23.9 18 30C16.6 23.9 12.1 19.4 6 18C12.1 16.6 16.6 12.1 18 6Z" fill="rgba(255, 213, 120, 0.22)"/>
          <g class="anim-mini-star-1" style="transform-origin: 28px 8px" stroke="#fff7d6" stroke-width="1.6">
            <path d="M28 5.2V10.8M25.2 8H30.8"/>
          </g>
          <g class="anim-mini-star-2" style="transform-origin: 8px 28px" stroke="#ffe599" stroke-width="1.6">
            <path d="M8 25.4V30.6M5.4 28H10.6"/>
          </g>
          <g class="anim-mini-star-3" style="transform-origin: 8.5px 9px" stroke="#fff4cc" stroke-width="1.4">
            <path d="M8.5 7V11M6.5 9H10.5"/>
          </g>
        </svg>
      `,
    },
  ];

  /* ------------------------------------------------------------------------
     2. DOM REFERENCES
  ------------------------------------------------------------------------ */
  const el = {
    canvas: document.getElementById("sky-canvas"),
    cursorHalo: document.getElementById("cursor-halo"),
    hudYearLabel: document.getElementById("hud-year-label"),
    btnBackFinale: document.getElementById("btn-back-finale"),
    soundToggle: document.getElementById("sound-toggle"),
    soundLabel: document.getElementById("sound-label"),

    sceneIntro: document.getElementById("scene-intro"),
    sceneMidnight: document.getElementById("scene-midnight"),
    sceneWishes: document.getElementById("scene-wishes"),
    sceneFinale: document.getElementById("scene-finale"),
    sceneFireworks: document.getElementById("scene-fireworks-show"),

    countdownStatusText: document.getElementById("countdown-status-text"),
    targetYearInline: document.getElementById("target-year-inline"),
    targetDateDisplay: document.getElementById("target-date-display"),
    cdHours: document.getElementById("cd-hours"),
    cdMinutes: document.getElementById("cd-minutes"),
    cdSeconds: document.getElementById("cd-seconds"),
    btnStartNow: document.getElementById("btn-start-now"),
    btnTest5s: document.getElementById("btn-test-5s"),
    finalOverlay: document.getElementById("final-countdown-overlay"),
    finalNumber: document.getElementById("final-countdown-number"),

    midnightYearText: document.getElementById("midnight-year-text"),

    wishesBackdropStack: document.getElementById("wishes-backdrop-stack"),
    wishContent: document.getElementById("wish-content"),
    wishChapterTag: document.getElementById("wish-chapter-tag"),
    wishIconOrb: document.getElementById("wish-icon-orb"),
    wishBadge: document.getElementById("wish-badge"),
    wishTitle: document.getElementById("wish-title"),
    wishBody: document.getElementById("wish-body"),
    wishQuote: document.getElementById("wish-quote"),
    cinemaProgress: document.getElementById("cinema-progress"),

    finaleSignature: document.getElementById("finale-signature"),
    btnWatchFireworks: document.getElementById("btn-watch-fireworks"),
    fwShowBanner: document.getElementById("fw-show-banner"),
    fwShowYear: document.getElementById("fw-show-year"),

    yearWingsLayer: document.getElementById("year-wings-layer"),
    yearWingLeft: document.getElementById("year-wing-left"),
    yearWingRight: document.getElementById("year-wing-right"),
    yearDigitsLeft: document.getElementById("year-digits-left"),
    yearDigitsRight: document.getElementById("year-digits-right"),
    yearBannerLeft: document.getElementById("year-banner-left"),
    yearBannerRight: document.getElementById("year-banner-right"),
    fxBurstLayer: document.getElementById("fx-burst-layer"),
    btnWishPrev: document.getElementById("btn-wish-prev"),
    btnWishNext: document.getElementById("btn-wish-next"),
    curtain: document.getElementById("curtain-transition"),
    curtainYearKicker: document.getElementById("curtain-year-kicker"),
    curtainLeftShadow: document.getElementById("curtain-left-shadow"),
    curtainLeftBody: document.getElementById("curtain-left-body"),
    curtainLeftFoldsDark: document.getElementById("curtain-left-folds-dark"),
    curtainLeftFoldsLight: document.getElementById("curtain-left-folds-light"),
    curtainLeftTrimOuter: document.getElementById("curtain-left-trim-outer"),
    curtainLeftTrimInner: document.getElementById("curtain-left-trim-inner"),
    curtainRightShadow: document.getElementById("curtain-right-shadow"),
    curtainRightBody: document.getElementById("curtain-right-body"),
    curtainRightFoldsDark: document.getElementById("curtain-right-folds-dark"),
    curtainRightFoldsLight: document.getElementById("curtain-right-folds-light"),
    curtainRightTrimOuter: document.getElementById("curtain-right-trim-outer"),
    curtainRightTrimInner: document.getElementById("curtain-right-trim-inner"),
    curtainValance: document.getElementById("curtain-valance"),
  };

  // Fast swap-and-pop helper for unordered particle arrays (O(1) removal, zero array shifting)
  function swapRemove(arr, idx) {
    const last = arr.length - 1;
    if (idx !== last) {
      arr[idx] = arr[last];
    }
    arr.pop();
  }

  /* ------------------------------------------------------------------------
     3. POOLED WEB AUDIO SOUNDSCAPE (Pre-baked buffers & compressor)
  ------------------------------------------------------------------------ */
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.enabled = false;
      this.musicTimer = null;
      this.stepIndex = 0;
      this.masterGain = null;
      this.compressor = null;
      this.noiseBuffers = [];
      this.crackleBuffers = [];
      this.lastPopTime = 0;
      this.lastCrackleTime = 0;

      this.melodyNotes = [
        523.25, 659.25, 783.99, 659.25,
        880.0, 783.99, 659.25, 587.33,
        523.25, 587.33, 659.25, 783.99,
        1046.5, 880.0, 783.99, 659.25,
      ];
      this.bassNotes = [261.63, 220.0, 174.61, 196.0];
    }

    init() {
      if (!this.ctx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return false;
        this.ctx = new AudioContextClass();

        // Soft limiter/compressor prevents clipping during intense multi-rocket barrages
        this.compressor = this.ctx.createDynamicsCompressor();
        this.compressor.threshold.value = -14;
        this.compressor.knee.value = 18;
        this.compressor.ratio.value = 4;
        this.compressor.connect(this.ctx.destination);

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.28;
        this.masterGain.connect(this.compressor);

        // Pre-bake 3 firework noise buffers once (zero per-explosion buffer allocations!)
        const bufferSize = Math.floor(this.ctx.sampleRate * 0.45);
        for (let b = 0; b < 3; b++) {
          const buf = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
          const data = buf.getChannelData(0);
          for (let i = 0; i < bufferSize; i++) {
            const decay = Math.pow(1 - i / bufferSize, 2.4);
            data[i] = (Math.random() * 2 - 1) * decay;
          }
          this.noiseBuffers.push(buf);
        }

        // Pre-bake 2 sparse golden crackle/sizzle buffers once
        const crackleLen = Math.floor(this.ctx.sampleRate * 0.68);
        for (let b = 0; b < 2; b++) {
          const buf = this.ctx.createBuffer(1, crackleLen, this.ctx.sampleRate);
          const data = buf.getChannelData(0);
          for (let i = 0; i < crackleLen; i++) {
            const env = Math.pow(1 - i / crackleLen, 1.45);
            data[i] = Math.random() < 0.038 ? (Math.random() * 2 - 1) * env : (Math.random() * 2 - 1) * 0.06 * env;
          }
          this.crackleBuffers.push(buf);
        }
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }
      return true;
    }

    setEnabled(flag) {
      if (flag) {
        if (!this.init()) return;
        this.enabled = true;
        this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
        this.masterGain.gain.linearRampToValueAtTime(0.28, this.ctx.currentTime + 0.35);
      } else {
        this.enabled = false;
        if (this.ctx && this.masterGain) {
          this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
          this.masterGain.gain.linearRampToValueAtTime(0.0001, this.ctx.currentTime + 0.25);
        }
      }
      this.updateToggleUI();
    }

    toggle() {
      this.setEnabled(!this.enabled);
      if (this.enabled && state.scene !== "intro") {
        this.startAmbientMusic();
      }
    }

    updateToggleUI() {
      el.soundToggle.classList.toggle("is-sound-on", this.enabled);
      el.soundLabel.textContent = this.enabled ? "Đang bật nhạc" : "Âm thanh";
    }

    playChime(freq = 587.33, duration = 1.6, volume = 0.22, type = "sine") {
      if (!this.enabled || !this.ctx || document.hidden) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.onended = () => {
        osc.disconnect();
        gain.disconnect();
      };
      osc.start(now);
      osc.stop(now + duration + 0.05);
    }

    playCountdownTick(isFinalZero = false) {
      if (!this.enabled) return;
      if (isFinalZero) {
        this.playChime(523.25, 3.0, 0.35, "triangle");
        this.playChime(659.25, 2.8, 0.26, "sine");
        this.playChime(783.99, 2.6, 0.24, "sine");
        this.playChime(1046.5, 3.2, 0.22, "sine");
      } else {
        this.playChime(880, 0.5, 0.2, "sine");
      }
    }

    playFireworkPop(intensity = 1, withCrackle = false) {
      if (!this.enabled || !this.ctx || !this.noiseBuffers.length || document.hidden) return;
      const perfNow = performance.now();
      // Micro-throttle overlapping pops within 45ms unless it's a mega boom
      if (intensity < 1.45 && perfNow - this.lastPopTime < 45) return;
      this.lastPopTime = perfNow;

      const now = this.ctx.currentTime;

      // Warm sub-bass chest thump (pitch drop) for physical depth
      const subOsc = this.ctx.createOscillator();
      const subGain = this.ctx.createGain();
      subOsc.type = "sine";
      subOsc.frequency.setValueAtTime(96 + Math.random() * 24, now);
      subOsc.frequency.exponentialRampToValueAtTime(34, now + 0.26);
      subGain.gain.setValueAtTime(Math.min(0.42, 0.22 * intensity), now);
      subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      subOsc.connect(subGain);
      subGain.connect(this.masterGain);
      subOsc.onended = () => {
        subOsc.disconnect();
        subGain.disconnect();
      };
      subOsc.start(now);
      subOsc.stop(now + 0.3);

      if (withCrackle) {
        this.playCrackle(intensity * 0.85, 0.18 + Math.random() * 0.12);
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = this.noiseBuffers[(Math.random() * this.noiseBuffers.length) | 0];
      noise.playbackRate.value = 0.88 + Math.random() * 0.28;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(320 + Math.random() * 380, now);
      filter.Q.value = 0.9;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.22 * intensity, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      noise.onended = () => {
        noise.disconnect();
        filter.disconnect();
        gain.disconnect();
      };
      noise.start(now);
    }

    playCrackle(intensity = 1, delaySec = 0) {
      if (!this.enabled || !this.ctx || !this.crackleBuffers.length || document.hidden) return;
      const perfNow = performance.now();
      if (perfNow - this.lastCrackleTime < 90 && intensity < 1.3) return;
      this.lastCrackleTime = perfNow;

      const startAt = this.ctx.currentTime + delaySec;
      const src = this.ctx.createBufferSource();
      src.buffer = this.crackleBuffers[(Math.random() * this.crackleBuffers.length) | 0];
      src.playbackRate.value = 0.92 + Math.random() * 0.28;

      const hp = this.ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.setValueAtTime(2150, startAt);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.0001, startAt);
      gain.gain.linearRampToValueAtTime(Math.min(0.26, 0.14 * intensity), startAt + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0008, startAt + 0.62);

      src.connect(hp);
      hp.connect(gain);
      gain.connect(this.masterGain);
      src.onended = () => {
        src.disconnect();
        hp.disconnect();
        gain.disconnect();
      };
      src.start(startAt);
    }

    playRocketWhistle(duration = 0.9) {
      if (!this.enabled || !this.ctx || document.hidden) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(540 + Math.random() * 90, now);
      osc.frequency.exponentialRampToValueAtTime(1420 + Math.random() * 180, now + duration);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.048, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.onended = () => {
        osc.disconnect();
        gain.disconnect();
      };
      osc.start(now);
      osc.stop(now + duration + 0.04);
    }

    playSparkChime() {
      if (!this.enabled) return;
      this.playChime(523.25, 0.24, 0.22, "triangle");
      setTimeout(() => {
        this.playChime(783.99, 0.34, 0.22, "sine");
      }, 95);
    }

    playBannerFanfare() {
      if (!this.enabled) return;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, i) => {
        setTimeout(() => {
          this.playChime(freq, 0.55, 0.16, "triangle");
        }, i * 85);
      });
    }

    startAmbientMusic() {
      if (this.musicTimer) return;
      this.stepIndex = 0;
      const playStep = () => {
        if (this.enabled && this.ctx && !document.hidden) {
          const note = this.melodyNotes[this.stepIndex % this.melodyNotes.length];
          this.playChime(note, 2.1, 0.14, "sine");
          this.playChime(note * 0.5, 2.4, 0.05, "triangle");
          if (this.stepIndex % 4 === 0) {
            const bass = this.bassNotes[Math.floor(this.stepIndex / 4) % this.bassNotes.length];
            this.playChime(bass, 3.6, 0.11, "sine");
          }
        }
        this.stepIndex++;
      };
      playStep();
      this.musicTimer = setInterval(playStep, 760);
    }

    stopAmbientMusic() {
      if (this.musicTimer) {
        clearInterval(this.musicTimer);
        this.musicTimer = null;
      }
    }
  }

  const sound = new SoundEngine();

  /* ------------------------------------------------------------------------
     4. HDR HANABI FIREWORKS, PRE-BAKED GLOW SPRITES & SKY CANVAS ENGINE
  ------------------------------------------------------------------------ */
  function hexToRgbTuple(hex) {
    const clean = hex.replace("#", "");
    const full = clean.length === 3 ? clean.replace(/(.)/g, "$1$1") : clean;
    const num = parseInt(full, 16);
    return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
  }

  class SkyCanvas {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.width = 0;
      this.height = 0;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);

      this.stars = [];
      this.shootingStars = [];
      this.lanterns = [];
      this.rockets = [];
      this.particles = [];
      this.burstFlashes = [];
      this.confetti = [];
      this.mouseSparks = [];
      this.mouseRipples = [];
      this.trailPool = [];
      this.pendingTimers = new Set();

      // Cached offscreen HDR glow sprites per color (built once, reused forever)
      this.sparkSprites = new Map();
      this.flashSprites = new Map();

      this.mode = "intro"; // intro | midnight | wishes | finale | fireworks
      this.showPhase = "idle"; // idle | mega | barrage
      this.curtainPhase = "none"; // none | closing | closed | opening
      this.choreoStep = 0;
      this.lastTime = performance.now();
      this.fireworkCooldown = 0;
      this.megaCooldown = 5.5;
      this.fanCooldown = 6.8;
      this.shootingStarCooldown = 2.5;
      this.resizeTimer = null;

      this.lanternSprite = this.buildLanternBokehSprite();
      this.whiteSparkSprite = this.getSparkSprite("#ffffff");
      this.resize();
      this.seedStars();
      this.seedLanterns();

      window.addEventListener("resize", () => {
        this.resize();
        clearTimeout(this.resizeTimer);
        this.resizeTimer = setTimeout(() => this.seedStars(), 180);
      });

      requestAnimationFrame((t) => this.loop(t));
    }

    buildLanternBokehSprite() {
      const size = 64;
      const off = document.createElement("canvas");
      off.width = size;
      off.height = size;
      const octx = off.getContext("2d");
      const half = size * 0.5;
      const grad = octx.createRadialGradient(half, half, 1, half, half, half);
      grad.addColorStop(0, "rgba(255, 232, 175, 1)");
      grad.addColorStop(0.45, "rgba(245, 178, 86, 0.45)");
      grad.addColorStop(1, "rgba(245, 178, 86, 0)");
      octx.fillStyle = grad;
      octx.fillRect(0, 0, size, size);
      return off;
    }

    // 32x32 HDR spark: white-hot core + saturated colored bloom halo
    getSparkSprite(hex) {
      let sprite = this.sparkSprites.get(hex);
      if (sprite) return sprite;
      const rgb = hexToRgbTuple(hex);
      const size = 32;
      const half = 16;
      sprite = document.createElement("canvas");
      sprite.width = size;
      sprite.height = size;
      const octx = sprite.getContext("2d");
      const grad = octx.createRadialGradient(half, half, 0.4, half, half, half);
      grad.addColorStop(0, "rgba(255, 255, 255, 1)");
      grad.addColorStop(0.17, "rgba(255, 252, 242, 0.96)");
      grad.addColorStop(0.36, `rgba(${rgb}, 0.88)`);
      grad.addColorStop(0.66, `rgba(${rgb}, 0.28)`);
      grad.addColorStop(1, `rgba(${rgb}, 0)`);
      octx.fillStyle = grad;
      octx.fillRect(0, 0, size, size);
      this.sparkSprites.set(hex, sprite);
      return sprite;
    }

    // 128x128 soft atmospheric sky-illumination sprite per color
    getFlashSprite(hex) {
      let sprite = this.flashSprites.get(hex);
      if (sprite) return sprite;
      const rgb = hexToRgbTuple(hex);
      const size = 128;
      const half = 64;
      sprite = document.createElement("canvas");
      sprite.width = size;
      sprite.height = size;
      const octx = sprite.getContext("2d");
      const grad = octx.createRadialGradient(half, half, 1, half, half, half);
      grad.addColorStop(0, "rgba(255, 252, 240, 0.95)");
      grad.addColorStop(0.22, `rgba(${rgb}, 0.55)`);
      grad.addColorStop(0.58, `rgba(${rgb}, 0.16)`);
      grad.addColorStop(1, `rgba(${rgb}, 0)`);
      octx.fillStyle = grad;
      octx.fillRect(0, 0, size, size);
      this.flashSprites.set(hex, sprite);
      return sprite;
    }

    allocTrail() {
      return this.trailPool.length > 0 ? this.trailPool.pop() : new Float32Array(TRAIL_LEN);
    }

    releaseParticle(idx) {
      const p = this.particles[idx];
      if (this.trailPool.length < MAX_PARTICLES * 2) {
        this.trailPool.push(p.trailX, p.trailY);
      }
      swapRemove(this.particles, idx);
    }

    schedule(fn, delayMs) {
      const id = setTimeout(() => {
        this.pendingTimers.delete(id);
        if (!document.hidden) fn();
      }, delayMs);
      this.pendingTimers.add(id);
      return id;
    }

    clearScheduled() {
      this.pendingTimers.forEach((id) => clearTimeout(id));
      this.pendingTimers.clear();
    }

    // Frees all active rockets/particles/flashes once the opaque velvet curtain closes
    setCurtainPhase(phase) {
      this.curtainPhase = phase;
      if (phase === "closing") {
        this.clearScheduled();
      } else if (phase === "closed") {
        this.clearScheduled();
        this.rockets.length = 0;
        this.burstFlashes.length = 0;
        this.confetti.length = 0;
        for (let i = this.particles.length - 1; i >= 0; i--) {
          this.releaseParticle(i);
        }
        this.ctx.clearRect(0, 0, this.width, this.height);
      }
    }

    resize() {
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.isCompact = this.width < 680;
      const minDim = Math.min(this.width, this.height);
      this.burstScale = minDim < 680 ? Math.max(0.62, minDim / 680) : 1;
      this.maxParticles = this.isCompact ? 1280 : MAX_PARTICLES;
      this.canvas.width = Math.floor(this.width * this.dpr);
      this.canvas.height = Math.floor(this.height * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }

    setMode(mode) {
      this.mode = mode;
      this.clearScheduled();
      this.showPhase = "idle";
      this.choreoStep = 0;

      if (mode === "midnight") {
        // 00:00 opening: twin crisscross rockets + central golden crown + rainbow arch
        this.launchCrisscrossPair();
        this.schedule(() => {
          if (this.mode !== "midnight") return;
          this.launchFirework(this.width * 0.5, this.height * 0.22, "brocadeCrown");
        }, 260);
        this.schedule(() => {
          if (this.mode !== "midnight") return;
          this.launchSalvo(6);
        }, 620);
        this.fireworkCooldown = 0.7;
      } else if (mode === "finale") {
        // Romantic opening: twin double-hearts framing a golden crown + arch
        this.launchHeartFirework(this.width * 0.22, this.height * 0.24);
        this.schedule(() => {
          if (this.mode !== "finale") return;
          this.launchHeartFirework(this.width * 0.78, this.height * 0.22);
        }, 220);
        this.schedule(() => {
          if (this.mode !== "finale") return;
          this.launchFirework(this.width * 0.5, this.height * 0.18, "brocadeCrown");
        }, 420);
        this.schedule(() => {
          if (this.mode !== "finale") return;
          this.launchSalvo(6);
        }, 720);
        this.fireworkCooldown = 0.55;
      } else if (mode === "fireworks") {
        this.rockets.length = 0;
        this.showPhase = "mega";
        this.megaCooldown = 5.8;
        this.fanCooldown = 6.2;
        this.schedule(() => {
          if (this.mode !== "fireworks") return;
          this.launchMegaFirework(this.width * 0.5, this.height * 0.28);
          this.schedule(() => {
            if (this.mode !== "fireworks") return;
            this.showPhase = "barrage";
            this.fireworkCooldown = 0.08;
            this.launchFanSalvo();
          }, 2450);
        }, 380);
      }
    }

    seedStars() {
      this.stars.length = 0;
      const count = Math.min(200, Math.floor((this.width * this.height) / 8200));
      for (let i = 0; i < count; i++) {
        this.stars.push({
          x: Math.random() * this.width,
          y: Math.random() * (this.height * 0.78),
          r: Math.random() * 1.55 + 0.35,
          phase: Math.random() * Math.PI * 2,
          speed: Math.random() * 1.8 + 0.5,
        });
      }
    }

    seedLanterns() {
      this.lanterns.length = 0;
      for (let i = 0; i < 16; i++) {
        this.lanterns.push(this.createLantern(true));
      }
    }

    createLantern(randomY = false) {
      return {
        x: Math.random() * this.width,
        y: randomY ? Math.random() * this.height : this.height + 30 + Math.random() * 80,
        size: Math.random() * 4.5 + 3.2,
        vy: -(Math.random() * 16 + 10),
        driftPhase: Math.random() * Math.PI * 2,
        driftSpeed: Math.random() * 0.9 + 0.4,
        alpha: Math.random() * 0.45 + 0.25,
      };
    }

    spawnBurstFlash(x, y, hexColor, radius = 240, shockRadius = 95, intensity = 0.85) {
      if (this.burstFlashes.length > 22) {
        swapRemove(this.burstFlashes, 0);
      }
      this.burstFlashes.push({
        x,
        y,
        sprite: this.getFlashSprite(hexColor),
        rgb: hexToRgbTuple(hexColor),
        radius,
        shockRadius,
        intensity,
        life: 0,
        maxLife: 0.62,
      });
    }

    // splitType: 0 none | 1 crossette 4-way split | 2 kamuro tip crackle | 3 palm gold-dust shedder
    addParticle(x, y, vx, vy, maxLife, size, color, drag, gravity, twinkle, color2 = null, strobe = false, splitType = 0, splitTime = 0) {
      if (this.particles.length >= this.maxParticles) return;
      const tx = this.allocTrail();
      const ty = this.allocTrail();
      tx[0] = x;
      ty[0] = y;
      this.particles.push({
        x,
        y,
        vx,
        vy,
        life: 0,
        maxLife,
        size,
        color,
        color2,
        sprite: this.getSparkSprite(color),
        sprite2: color2 ? this.getSparkSprite(color2) : null,
        drag,
        gravity,
        twinkle,
        strobe,
        splitType,
        splitTime,
        hasSplit: false,
        seed: Math.random() * 100,
        trailX: tx,
        trailY: ty,
        trailHead: 0,
        trailCount: 1,
      });
    }

    pushRocket(sx, sy, tx, ty, duration, style, isMega, palette, curve) {
      const rtx = new Float32Array(ROCKET_TRAIL_LEN);
      const rty = new Float32Array(ROCKET_TRAIL_LEN);
      rtx[0] = sx;
      rty[0] = sy;
      this.rockets.push({
        x: sx,
        y: sy,
        sx,
        sy,
        cx: (sx + tx) * 0.5 + (Math.random() - 0.5) * curve,
        cy: sy + (ty - sy) * 0.56,
        tx,
        ty,
        progress: 0,
        duration,
        style,
        isMega,
        palette,
        trailX: rtx,
        trailY: rty,
        trailHead: 0,
        trailCount: 1,
      });
    }

    launchFirework(targetX, targetY, style = null, customStartX = null) {
      // Map legacy style names onto upgraded showstopper shells
      let mapped = style;
      if (mapped === "willow") mapped = "brocadeCrown";
      else if (mapped === "ring") mapped = "ringSaturn";
      else if (mapped === "glitter") mapped = "colorPeony";
      else if (mapped === "heart") mapped = "doubleHeart";

      const tx = targetX ?? this.width * (0.12 + Math.random() * 0.76);
      const ty = targetY ?? this.height * (0.11 + Math.random() * 0.34);
      const sx = customStartX ?? tx + (Math.random() - 0.5) * 140;
      const sy = this.height + 12;
      const chosenStyle = mapped || FIREWORK_STYLES[(Math.random() * FIREWORK_STYLES.length) | 0];
      const palette = FIREWORK_PALETTES[(Math.random() * FIREWORK_PALETTES.length) | 0];
      const duration = 0.74 + Math.random() * 0.3;

      if (chosenStyle === "senrinGiku") {
        sound.playRocketWhistle(duration * 0.92);
      }
      this.pushRocket(sx, sy, tx, ty, duration, chosenStyle, false, palette, 68);
    }

    launchHeartFirework(tx, ty) {
      this.launchFirework(
        tx ?? this.width * (0.25 + Math.random() * 0.5),
        ty ?? this.height * (0.18 + Math.random() * 0.2),
        "doubleHeart"
      );
    }

    launchSalvo(count = 6) {
      const salvoStyles = ["colorPeony", "spiralPalm", "crossette", "ringSaturn", "colorPeony", "brocadeCrown"];
      for (let i = 0; i < count; i++) {
        this.schedule(() => {
          const t = count > 1 ? i / (count - 1) : 0.5;
          const arch = Math.sin(t * Math.PI);
          this.launchFirework(
            this.width * (0.12 + 0.76 * t + (Math.random() - 0.5) * 0.04),
            this.height * (0.31 - arch * 0.14 + (Math.random() - 0.5) * 0.04),
            salvoStyles[i % salvoStyles.length]
          );
        }, i * 165);
      }
    }

    // Twin mirrored angled rockets crossing paths in the center sky
    launchCrisscrossPair() {
      const targetY = this.height * 0.21;
      this.launchFirework(this.width * 0.66, targetY, "crossette", this.width * 0.24);
      this.launchFirework(this.width * 0.34, targetY, "ringSaturn", this.width * 0.76);
    }

    // Rotating choreographed showpieces for Scene 5
    launchFanSalvo() {
      const pattern = this.choreoStep % 3;
      this.choreoStep++;

      if (pattern === 0) {
        // 7-rocket rainbow arch fanning out from the center horizon
        const count = 7;
        const styles = ["brocadeCrown", "colorPeony", "crossette", "senrinGiku", "ringSaturn", "colorPeony", "brocadeCrown"];
        for (let i = 0; i < count; i++) {
          this.schedule(() => {
            if (this.mode !== "fireworks") return;
            const t = i / (count - 1);
            const arch = Math.sin(t * Math.PI);
            this.launchFirework(this.width * (0.1 + 0.8 * t), this.height * (0.35 - arch * 0.19), styles[i], this.width * (0.36 + 0.28 * t));
          }, i * 115);
        }
      } else if (pattern === 1) {
        // Symmetric outer-to-center pincer wave crowned by a Thousand-Flowers shell
        const pairs = 3;
        const pairStyles = ["spiralPalm", "colorPeony", "crossette"];
        for (let p = 0; p < pairs; p++) {
          this.schedule(() => {
            if (this.mode !== "fireworks") return;
            const offset = 0.11 + p * 0.12;
            const y = this.height * (0.31 - p * 0.05);
            this.launchFirework(this.width * offset, y, pairStyles[p]);
            this.launchFirework(this.width * (1 - offset), y, pairStyles[p]);
          }, p * 190);
        }
        this.schedule(() => {
          if (this.mode !== "fireworks") return;
          this.launchFirework(this.width * 0.5, this.height * 0.17, "senrinGiku");
        }, pairs * 190 + 160);
      } else {
        // Rapid sweeping horizon wave + crisscross finish
        const steps = 6;
        const reverse = Math.random() < 0.5;
        for (let i = 0; i < steps; i++) {
          this.schedule(() => {
            if (this.mode !== "fireworks") return;
            const idx = reverse ? steps - 1 - i : i;
            const t = idx / (steps - 1);
            this.launchFirework(
              this.width * (0.12 + 0.76 * t),
              this.height * (0.28 - 0.1 * Math.sin(t * Math.PI)),
              i % 2 === 0 ? "colorPeony" : "brocadeCrown"
            );
          }, i * 95);
        }
        this.schedule(() => {
          if (this.mode !== "fireworks") return;
          this.launchCrisscrossPair();
        }, steps * 95 + 220);
      }
    }

    launchMegaFirework(tx, ty) {
      const targetX = tx ?? this.width * 0.5;
      const targetY = ty ?? this.height * 0.27;
      const sx = targetX + (Math.random() - 0.5) * 34;
      sound.playRocketWhistle(1.22);
      this.pushRocket(sx, this.height + 14, targetX, targetY, 1.3, "mega", true, ["#fff6d6", "#ffd369", "#ff7eb6", "#7ce8ff", "#c79bff"], 26);
    }

    // 3-stage Supernova grand shell (auto-scaled on mobile viewports so entire crown stays in frame)
    explodeMega(x, y) {
      const bs = this.burstScale || 1;
      this.spawnBurstFlash(x, y, "#ffd875", Math.max(this.width, this.height) * 0.52, 220 * bs, 1.35);
      sound.playFireworkPop(1.9, true);
      this.schedule(() => sound.playFireworkPop(1.5, true), 460);

      // Layer 1: Sweeping Kamuro golden brocade crown with crackling tips
      const outerCount = this.isCompact ? 116 : 148;
      const brocadeGold = ["#fff6d6", "#ffd369", "#f6a94b"];
      for (let i = 0; i < outerCount; i++) {
        const angle = (Math.PI * 2 * i) / outerCount + (Math.random() - 0.5) * 0.035;
        const speed = (245 + Math.random() * 185) * bs;
        const life = 2.75 + Math.random() * 0.95;
        this.addParticle(x, y, Math.cos(angle) * speed, Math.sin(angle) * speed, life, 2.9 + Math.random() * 1.3, brocadeGold[i % 3], 0.97, 68 * bs, true, "#ffe9b3", true, i % 4 === 0 ? 2 : 0, life * 0.72);
      }

      // Layer 2: Color-shifting cyan -> sakura rose peony
      const midCount = this.isCompact ? 72 : 88;
      for (let i = 0; i < midCount; i++) {
        const angle = (Math.PI * 2 * i) / midCount + (Math.random() - 0.5) * 0.04;
        const speed = (150 + Math.random() * 68) * bs;
        this.addParticle(x, y, Math.cos(angle) * speed, Math.sin(angle) * speed, 2.1 + Math.random() * 0.45, 2.6 + Math.random() * 0.9, "#7ce8ff", 0.96, 46 * bs, true, "#ff7eb6", true);
      }

      // Layer 3: Tilted 3D Saturn halo ring
      const tilt = (Math.random() - 0.5) * 0.7;
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);
      const ringCount = 56;
      for (let i = 0; i < ringCount; i++) {
        const a = (Math.PI * 2 * i) / ringCount;
        const ex = Math.cos(a) * 235 * bs;
        const ey = Math.sin(a) * 92 * bs;
        this.addParticle(x, y, ex * cosT - ey * sinT, ex * sinT + ey * cosT, 1.95, i % 4 === 0 ? 3.4 : 2.3, "#fff9e6", 0.962, 32 * bs, false, "#c79bff", i % 2 === 0);
      }

      // Stage 2: outward wave of 12 splitting crossette comets
      this.schedule(() => {
        for (let k = 0; k < 12; k++) {
          const a = (Math.PI * 2 * k) / 12 + 0.15;
          const sp = (230 + Math.random() * 35) * bs;
          this.addParticle(x, y, Math.cos(a) * sp, Math.sin(a) * sp, 1.15, 3.5, "#ffffff", 0.972, 36 * bs, false, "#ffd369", false, 1, 0.46);
        }
      }, 340);

      // Stage 3: ring of 8 vivid mini-flower bouquets
      const bouquetColors = [
        ["#ff8cb8", "#ffe6a7"],
        ["#7ce8ff", "#ffffff"],
        ["#7cf5c9", "#ffd578"],
        ["#d0a3ff", "#ff9ec4"],
      ];
      const subCount = 8;
      const radius = Math.min(this.width, this.height) * 0.22;
      for (let k = 0; k < subCount; k++) {
        const a = (Math.PI * 2 * k) / subCount + 0.22;
        const sx = x + Math.cos(a) * radius;
        const sy = y + Math.sin(a) * radius * 0.72 + 18 * bs;
        const pair = bouquetColors[k % bouquetColors.length];
        this.schedule(() => this.explodeMiniFlower(sx, sy, pair[0], pair[1], this.isCompact ? 24 : 32), 660 + k * 75);
      }
    }

    explodeMiniFlower(x, y, c1, c2, count = 28) {
      const bs = this.burstScale || 1;
      this.spawnBurstFlash(x, y, c1, 130 * bs, 52 * bs, 0.62);
      sound.playFireworkPop(0.75, true);
      for (let i = 0; i < count; i++) {
        const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.08;
        const sp = (75 + Math.random() * 68) * bs;
        this.addParticle(x, y, Math.cos(a) * sp, Math.sin(a) * sp, 1.25 + Math.random() * 0.35, 2.2 + Math.random() * 0.8, (i & 1) === 0 ? c1 : c2, 0.952, 44 * bs, true, null, true);
      }
    }

    addHeartShape(x, y, count, scaleBase, scaleJitter, lifeBase, size, colorFn, color2, gravity) {
      const bs = this.burstScale || 1;
      for (let i = 0; i < count; i++) {
        const t = (Math.PI * 2 * i) / count;
        const sinT = Math.sin(t);
        const hx = 16 * sinT * sinT * sinT;
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        const scale = (scaleBase + Math.random() * scaleJitter) * bs;
        this.addParticle(x, y, hx * scale, hy * scale, lifeBase + Math.random() * 0.4, size + Math.random() * 0.8, colorFn(i), 0.96, gravity * bs, true, color2, color2 !== null && i % 3 === 0);
      }
    }

    explode(x, y, style, palette) {
      if (style === "mega") {
        this.explodeMega(x, y);
        return;
      }

      const bs = this.burstScale || 1;
      const primary = palette[0];
      const accent = palette[1];
      const shiftColor = palette[2] || palette[0];

      // SENRIN-GIKU ("Thousand Flowers"): soft flash -> suspense pause -> 9 colorful mini-flowers
      if (style === "senrinGiku") {
        this.spawnBurstFlash(x, y, "#fff4d2", 140 * bs, 68 * bs, 0.55);
        sound.playFireworkPop(0.95, false);
        for (let i = 0; i < 20; i++) {
          const a = (Math.PI * 2 * i) / 20;
          this.addParticle(x, y, Math.cos(a) * 52 * bs, Math.sin(a) * 52 * bs, 0.55, 2.1, "#fff8e1", 0.94, 25 * bs, false);
        }
        const flowerPalettes = [
          ["#ff85b3", "#ffe8a3"],
          ["#7ce8ff", "#fff6d6"],
          ["#7cf5c9", "#ffd369"],
          ["#d0a3ff", "#ff9ec4"],
          ["#ffb088", "#fff6d6"],
        ];
        const spread = Math.min(this.width, this.height) * 0.145;
        this.schedule(() => {
          sound.playCrackle(1.35, 0.05);
          this.explodeMiniFlower(x, y, "#ffe8a3", "#ff85b3", 24);
          for (let k = 0; k < 8; k++) {
            const a = (Math.PI * 2 * k) / 8 + (Math.random() - 0.5) * 0.15;
            const r = spread * (0.78 + Math.random() * 0.34);
            const fp = flowerPalettes[k % flowerPalettes.length];
            this.schedule(() => this.explodeMiniFlower(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.82, fp[0], fp[1], 22), k * 34);
          }
        }, 250);
        return;
      }

      // DOUBLE HEART: outer rose-pink heart + inner champagne-gold heart
      if (style === "doubleHeart") {
        this.spawnBurstFlash(x, y, "#ff85b3", 250 * bs, 96 * bs, 0.92);
        sound.playFireworkPop(1.15, true);
        this.addHeartShape(x, y, this.isCompact ? 62 : 76, 8.4, 1.1, 1.95, 2.6, (i) => (i % 4 === 0 ? "#ffe8a8" : "#ff7eb6"), "#ffd6e7", 22);
        this.addHeartShape(x, y, this.isCompact ? 38 : 44, 4.7, 0.6, 1.65, 2.2, () => "#ffe699", null, 18);
        return;
      }

      // BROCADE CROWN: Kamuro golden weeping willow with crackling diamond tips
      if (style === "brocadeCrown") {
        this.spawnBurstFlash(x, y, "#ffd875", 290 * bs, 115 * bs, 1.0);
        sound.playFireworkPop(1.22, true);
        const count = this.isCompact ? 76 : 96;
        const golds = ["#fff6d6", "#ffd369", "#f5a94c", primary];
        for (let i = 0; i < count; i++) {
          const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.06;
          const sp = (140 + Math.random() * 145) * bs;
          const life = 2.35 + Math.random() * 0.85;
          this.addParticle(x, y, Math.cos(a) * sp, Math.sin(a) * sp, life, 2.5 + Math.random(), golds[i & 3], 0.971, 70 * bs, true, "#ffe7a8", true, i % 5 === 0 ? 2 : 0, life * 0.72);
        }
        for (let i = 0; i < 24; i++) {
          const a = (Math.PI * 2 * i) / 24;
          const sp = (62 + Math.random() * 44) * bs;
          this.addParticle(x, y, Math.cos(a) * sp, Math.sin(a) * sp, 1.25, 2.3, shiftColor, 0.95, 36 * bs, true);
        }
        return;
      }

      // CROSSETTE: 16 blazing comets that split mid-air into 4-way crosses
      if (style === "crossette") {
        this.spawnBurstFlash(x, y, primary, 240 * bs, 100 * bs, 0.95);
        sound.playFireworkPop(1.12, true);
        for (let i = 0; i < 16; i++) {
          const a = (Math.PI * 2 * i) / 16 + (Math.random() - 0.5) * 0.04;
          const sp = (185 + Math.random() * 42) * bs;
          this.addParticle(x, y, Math.cos(a) * sp, Math.sin(a) * sp, 1.1, 3.3, "#fffbe8", 0.972, 38 * bs, false, accent, false, 1, 0.44 + Math.random() * 0.08);
        }
        for (let i = 0; i < 24; i++) {
          const a = Math.random() * Math.PI * 2;
          const sp = (35 + Math.random() * 68) * bs;
          this.addParticle(x, y, Math.cos(a) * sp, Math.sin(a) * sp, 1.2, 2.1, shiftColor, 0.95, 34 * bs, true, null, true);
        }
        return;
      }

      // SATURN: tilted 3D ring + contrasting jewel core
      if (style === "ringSaturn") {
        this.spawnBurstFlash(x, y, accent, 230 * bs, 95 * bs, 0.88);
        sound.playFireworkPop(1.0, false);
        const tilt = (Math.random() - 0.5) * 1.15;
        const cosT = Math.cos(tilt);
        const sinT = Math.sin(tilt);
        for (let i = 0; i < 52; i++) {
          const a = (Math.PI * 2 * i) / 52;
          const ex = Math.cos(a) * 198 * bs;
          const ey = Math.sin(a) * 76 * bs;
          this.addParticle(x, y, ex * cosT - ey * sinT, ex * sinT + ey * cosT, 1.8, i % 4 === 0 ? 3.2 : 2.3, primary, 0.962, 34 * bs, false, shiftColor, i % 3 === 0);
        }
        for (let i = 0; i < 40; i++) {
          const a = (Math.PI * 2 * i) / 40 + (Math.random() - 0.5) * 0.1;
          const sp = (68 + Math.random() * 58) * bs;
          this.addParticle(x, y, Math.cos(a) * sp, Math.sin(a) * sp, 1.45, 2.3, shiftColor, 0.954, 44 * bs, true, accent, true);
        }
        return;
      }

      // GOLDEN PALM: thick arching fronds shedding fine gold stardust
      if (style === "spiralPalm") {
        this.spawnBurstFlash(x, y, "#ffd875", 250 * bs, 96 * bs, 0.95);
        sound.playFireworkPop(1.15, true);
        for (let i = 0; i < 11; i++) {
          const a = (Math.PI * 2 * i) / 11 + (Math.random() - 0.5) * 0.08;
          const sp = (195 + Math.random() * 55) * bs;
          this.addParticle(x, y, Math.cos(a) * sp, Math.sin(a) * sp - 24 * bs, 1.85 + Math.random() * 0.35, 3.6, "#fff5cc", 0.966, 74 * bs, false, "#f6b94d", true, 3, 0);
        }
        for (let i = 0; i < 30; i++) {
          const a = (Math.PI * 2 * i) / 30;
          const sp = (65 + Math.random() * 52) * bs;
          this.addParticle(x, y, Math.cos(a) * sp, Math.sin(a) * sp, 1.3, 2.4, shiftColor, 0.95, 42 * bs, true);
        }
        return;
      }

      // COLOR-CHANGING PEONY / CHRYSANTHEMUM with strobe tips + contrasting pistil
      this.spawnBurstFlash(x, y, primary, 235 * bs, 92 * bs, 0.88);
      sound.playFireworkPop(0.96, style === "colorPeony");
      const peonyCount = this.isCompact ? 62 : 78;
      for (let i = 0; i < peonyCount; i++) {
        const angle = (Math.PI * 2 * i) / peonyCount + (Math.random() - 0.5) * 0.07;
        const speed = (style === "colorPeony" ? 155 + Math.random() * 52 : 105 + Math.random() * 145) * bs;
        this.addParticle(x, y, Math.cos(angle) * speed, Math.sin(angle) * speed, 1.65 + Math.random() * 0.55, 2.4 + Math.random() * 1.1, primary, 0.958, 52 * bs, true, shiftColor, true);
      }
      for (let i = 0; i < 30; i++) {
        const angle = (Math.PI * 2 * i) / 30;
        const speed = (72 + Math.random() * 36) * bs;
        this.addParticle(x, y, Math.cos(angle) * speed, Math.sin(angle) * speed, 1.25 + Math.random() * 0.3, 2.2, accent, 0.952, 42 * bs, true);
      }
    }

    spawnShootingStar() {
      this.shootingStars.push({
        x: Math.random() * this.width * 0.8 + this.width * 0.1,
        y: Math.random() * this.height * 0.25,
        vx: -(280 + Math.random() * 200),
        vy: 120 + Math.random() * 90,
        life: 0,
        maxLife: 0.75 + Math.random() * 0.35,
      });
    }

    burstConfetti(count = 45, originX = this.width / 2, originY = this.height * 0.78) {
      for (let i = 0; i < count; i++) {
        if (this.confetti.length >= MAX_CONFETTI) break;
        const angle = -Math.PI * 0.12 - Math.random() * Math.PI * 0.76;
        const speed = 220 + Math.random() * 340;
        this.confetti.push({
          x: originX + (Math.random() - 0.5) * 40,
          y: originY + (Math.random() - 0.5) * 20,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 60,
          w: 5 + Math.random() * 6,
          h: 3 + Math.random() * 5,
          color: CONFETTI_COLORS[(Math.random() * CONFETTI_COLORS.length) | 0],
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 10,
          wobble: Math.random() * Math.PI * 2,
          life: 0,
          maxLife: 2.2 + Math.random() * 1.4,
          isPetal: Math.random() > 0.65,
        });
      }
    }

    spawnMouseSpark(x, y, count = 2) {
      for (let i = 0; i < count; i++) {
        if (this.mouseSparks.length >= MAX_MOUSE_SPARKS) {
          swapRemove(this.mouseSparks, 0);
        }
        const angle = Math.random() * Math.PI * 2;
        const speed = 14 + Math.random() * 44;
        this.mouseSparks.push({
          x: x + (Math.random() - 0.5) * 8,
          y: y + (Math.random() - 0.5) * 8,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 10,
          size: 1.8 + Math.random() * 3.2,
          color: MOUSE_SPARK_COLORS[(Math.random() * MOUSE_SPARK_COLORS.length) | 0],
          life: 0,
          maxLife: 0.48 + Math.random() * 0.42,
          isStar: Math.random() > 0.42,
          rot: Math.random() * Math.PI,
        });
      }
    }

    spawnClickRipple(x, y) {
      this.mouseRipples.push({ x, y, life: 0, maxLife: 0.58, maxRadius: 56 });
      this.spawnMouseSpark(x, y, 12);
    }

    drawFourPointStar(ctx, x, y, radius, rot) {
      const cosR = Math.cos(rot);
      const sinR = Math.sin(rot);
      const inner = radius * 0.26;
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const r = (i & 1) === 0 ? radius : inner;
        const a = Math.PI * i * 0.25;
        const lx = Math.cos(a) * r;
        const ly = Math.sin(a) * r;
        const px = x + lx * cosR - ly * sinR;
        const py = y + lx * sinR + ly * cosR;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    }

    // Two-stage tapered silk trail: thin faint ember tail -> brighter thick head ribbon
    drawTaperedTrail(ctx, trailX, trailY, head, count, len, baseWidth, alpha, strokeColor) {
      const oldest = (head - count + 1 + len) % len;
      const mid = Math.max(1, count >> 1);
      ctx.strokeStyle = strokeColor;

      if (count > 2) {
        ctx.globalAlpha = alpha * 0.2;
        ctx.lineWidth = baseWidth * 0.46;
        ctx.beginPath();
        ctx.moveTo(trailX[oldest], trailY[oldest]);
        for (let j = 1; j <= mid; j++) {
          const idx = (oldest + j) % len;
          ctx.lineTo(trailX[idx], trailY[idx]);
        }
        ctx.stroke();
      }

      const startFront = count > 2 ? mid : 0;
      const firstIdx = (oldest + startFront) % len;
      ctx.globalAlpha = alpha * 0.58;
      ctx.lineWidth = baseWidth * 0.92;
      ctx.beginPath();
      ctx.moveTo(trailX[firstIdx], trailY[firstIdx]);
      for (let j = startFront + 1; j < count; j++) {
        const idx = (oldest + j) % len;
        ctx.lineTo(trailX[idx], trailY[idx]);
      }
      ctx.stroke();
    }

    loop(now) {
      const dt = Math.min(0.05, (now - this.lastTime) / 1000);
      this.lastTime = now;

      if (document.hidden || this.curtainPhase === "closed") {
        requestAnimationFrame((t) => this.loop(t));
        return;
      }

      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.width, this.height);

      // 1. Twinkling Stars
      if (this.mode !== "wishes") {
        const starBoost = this.mode === "fireworks" ? 1.0 : this.mode === "intro" ? 0.85 : 0.55;
        ctx.fillStyle = "#fff5dc";
        for (let i = 0; i < this.stars.length; i++) {
          const s = this.stars[i];
          s.phase += dt * s.speed;
          ctx.globalAlpha = (0.28 + 0.72 * (0.5 + 0.5 * Math.sin(s.phase))) * starBoost;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      // 2. Shooting Stars (Intro & Fireworks Show)
      if (this.mode === "intro" || this.mode === "fireworks") {
        this.shootingStarCooldown -= dt;
        if (this.shootingStarCooldown <= 0) {
          this.spawnShootingStar();
          this.shootingStarCooldown = this.mode === "fireworks" ? 4.5 + Math.random() * 5 : 3.5 + Math.random() * 4.5;
        }
      }
      for (let i = this.shootingStars.length - 1; i >= 0; i--) {
        const st = this.shootingStars[i];
        st.life += dt;
        if (st.life >= st.maxLife) {
          swapRemove(this.shootingStars, i);
          continue;
        }
        st.x += st.vx * dt;
        st.y += st.vy * dt;
        const alpha = Math.sin((st.life / st.maxLife) * Math.PI);
        const grad = ctx.createLinearGradient(st.x, st.y, st.x - st.vx * 0.16, st.y - st.vy * 0.16);
        grad.addColorStop(0, `rgba(255, 244, 214, ${alpha})`);
        grad.addColorStop(1, "rgba(255, 244, 214, 0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(st.x - st.vx * 0.16, st.y - st.vy * 0.16);
        ctx.stroke();
      }

      // 3. Floating Lantern Embers
      const lanternAlphaScale = this.mode === "wishes" ? 0.85 : this.mode === "finale" ? 0.7 : 0.45;
      for (let i = 0; i < this.lanterns.length; i++) {
        const l = this.lanterns[i];
        l.driftPhase += dt * l.driftSpeed;
        l.y += l.vy * dt;
        l.x += Math.sin(l.driftPhase) * 12 * dt;
        if (l.y < -30) {
          Object.assign(l, this.createLantern(false));
        }
        const r = l.size * 3.2;
        ctx.globalAlpha = l.alpha * lanternAlphaScale;
        ctx.drawImage(this.lanternSprite, l.x - r, l.y - r, r * 2, r * 2);
      }
      ctx.globalAlpha = 1;

      // 4. Automatic Fireworks Cadence by Scene (paused while velvet curtain is in motion so mobile GPU stays at 60fps)
      this.fireworkCooldown -= dt;
      if (this.curtainPhase !== "none") {
        this.fireworkCooldown = Math.max(this.fireworkCooldown, 0.35);
      } else if (this.fireworkCooldown <= 0) {
        if (this.mode === "midnight") {
          const roll = Math.random();
          const st = roll < 0.22 ? "senrinGiku" : roll < 0.48 ? "brocadeCrown" : null;
          this.launchFirework(null, null, st);
          this.fireworkCooldown = 0.38 + Math.random() * 0.42;
        } else if (this.mode === "wishes") {
          this.launchFirework(
            Math.random() > 0.5 ? this.width * (0.08 + Math.random() * 0.16) : this.width * (0.76 + Math.random() * 0.16),
            this.height * (0.12 + Math.random() * 0.22)
          );
          this.fireworkCooldown = 2.4 + Math.random() * 2.0;
        } else if (this.mode === "finale" || (this.mode === "fireworks" && this.showPhase === "barrage")) {
          const isShow = this.mode === "fireworks";
          const burstCount = Math.random() < 0.5 ? 3 : 2;
          for (let k = 0; k < burstCount; k++) {
            this.schedule(() => {
              if (this.mode !== (isShow ? "fireworks" : "finale")) return;
              const x = this.width * (0.08 + Math.random() * 0.84);
              const y = this.height * (0.08 + Math.random() * (isShow ? 0.33 : 0.29));
              const roll = Math.random();
              if (roll < (isShow ? 0.16 : 0.24)) {
                this.launchHeartFirework(x, y);
              } else if (roll < (isShow ? 0.3 : 0.34)) {
                this.launchFirework(x, y, "senrinGiku");
              } else {
                this.launchFirework(x, y);
              }
            }, k * 135);
          }
          this.fireworkCooldown = isShow ? 0.26 + Math.random() * 0.26 : 0.34 + Math.random() * 0.28;
        } else {
          this.fireworkCooldown = 0.4;
        }
      }

      // Periodic Supernova shells & choreographed showpieces (Scene 5)
      if (this.mode === "fireworks" && this.showPhase === "barrage") {
        this.megaCooldown -= dt;
        if (this.megaCooldown <= 0) {
          this.launchMegaFirework(this.width * (0.24 + Math.random() * 0.52), this.height * (0.18 + Math.random() * 0.15));
          this.megaCooldown = 5.4 + Math.random() * 2.2;
        }
        this.fanCooldown -= dt;
        if (this.fanCooldown <= 0) {
          this.launchFanSalvo();
          this.fanCooldown = 6.6 + Math.random() * 2.4;
        }
      }

      // 5. Additive HDR pyrotechnics pass
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";

      // 5A. Localized sky illumination, detonation spike, shockwave ring & horizon reflection
      for (let i = this.burstFlashes.length - 1; i >= 0; i--) {
        const bf = this.burstFlashes[i];
        bf.life += dt;
        if (bf.life >= bf.maxLife) {
          swapRemove(this.burstFlashes, i);
          continue;
        }
        const p = bf.life / bf.maxLife;
        const glowAlpha = Math.pow(1 - p, 2.2) * bf.intensity;

        const rad = bf.radius * (0.65 + 0.55 * p);
        ctx.globalAlpha = Math.min(1, glowAlpha * 0.46);
        ctx.drawImage(bf.sprite, bf.x - rad, bf.y - rad, rad * 2, rad * 2);

        if (this.mode === "fireworks" || this.mode === "finale") {
          const hRadX = rad * 1.15;
          const hRadY = this.height * 0.16;
          ctx.globalAlpha = Math.min(0.42, glowAlpha * 0.16);
          ctx.drawImage(bf.sprite, bf.x - hRadX, this.height - hRadY * 1.1, hRadX * 2, hRadY * 1.6);
        }

        if (bf.life < 0.18) {
          const spikeRatio = 1 - bf.life / 0.18;
          ctx.globalAlpha = Math.min(1, spikeRatio * 0.92);
          ctx.fillStyle = "#fffdf5";
          this.drawFourPointStar(ctx, bf.x, bf.y, (18 + bf.shockRadius * 0.34) * spikeRatio, 0);
        }

        const easeOut = 1 - Math.pow(1 - p, 2.6);
        ctx.globalAlpha = Math.pow(1 - p, 1.9) * 0.42;
        ctx.strokeStyle = `rgb(${bf.rgb})`;
        ctx.lineWidth = 2.0 * (1 - p * 0.65);
        ctx.beginPath();
        ctx.arc(bf.x, bf.y, 10 + bf.shockRadius * easeOut, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 5B. Curved ascending rockets with glowing heads & shedding sparks
      for (let i = this.rockets.length - 1; i >= 0; i--) {
        const r = this.rockets[i];
        r.progress += dt / r.duration;
        const t = 1 - Math.pow(1 - Math.min(1, r.progress), 2.15);
        const inv = 1 - t;
        r.x = inv * inv * r.sx + 2 * inv * t * r.cx + t * t * r.tx;
        r.y = inv * inv * r.sy + 2 * inv * t * r.cy + t * t * r.ty;

        r.trailHead = (r.trailHead + 1) % ROCKET_TRAIL_LEN;
        r.trailX[r.trailHead] = r.x;
        r.trailY[r.trailHead] = r.y;
        if (r.trailCount < ROCKET_TRAIL_LEN) r.trailCount++;

        if (r.trailCount > 1) {
          this.drawTaperedTrail(ctx, r.trailX, r.trailY, r.trailHead, r.trailCount, ROCKET_TRAIL_LEN, r.isMega ? 4.4 : 2.3, r.isMega ? 0.96 : 0.78, r.isMega ? "#ffe9a6" : "#ffd98a");
        }

        const headR = r.isMega ? 15 : 8.5;
        ctx.globalAlpha = 0.95;
        ctx.drawImage(this.whiteSparkSprite, r.x - headR, r.y - headR, headR * 2, headR * 2);

        if (Math.random() < (r.isMega ? 0.88 : 0.36)) {
          this.addParticle(
            r.x + (Math.random() - 0.5) * 3,
            r.y,
            (Math.random() - 0.5) * (r.isMega ? 42 : 22),
            24 + Math.random() * 42,
            r.isMega ? 0.48 + Math.random() * 0.24 : 0.28 + Math.random() * 0.18,
            r.isMega ? 2.2 : 1.5,
            "#ffd984",
            0.94,
            48,
            true
          );
        }

        if (r.progress >= 1) {
          this.explode(r.tx, r.ty, r.style, r.palette);
          swapRemove(this.rockets, i);
        }
      }

      // 5C. HDR sparks: color-shift, diamond strobe, mid-air splits & tapered trails
      const dt60 = dt * 60;
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          this.releaseParticle(i);
          continue;
        }

        const dragFactor = Math.pow(p.drag, dt60);
        p.vx *= dragFactor;
        p.vy = p.vy * dragFactor + p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        p.trailHead = (p.trailHead + 1) % TRAIL_LEN;
        p.trailX[p.trailHead] = p.x;
        p.trailY[p.trailHead] = p.y;
        if (p.trailCount < TRAIL_LEN) p.trailCount++;

        if (p.splitType === 3) {
          // Palm frond sheds glittering gold dust while arching
          if (p.life < p.maxLife * 0.72 && Math.random() < 0.34) {
            this.addParticle(p.x, p.y, (Math.random() - 0.5) * 24, 12 + Math.random() * 26, 0.46 + Math.random() * 0.26, 1.6, "#ffe49c", 0.93, 46, true, null, true);
          }
        } else if (p.splitType > 0 && !p.hasSplit && p.life >= p.splitTime) {
          p.hasSplit = true;
          if (p.splitType === 1) {
            // Crossette comet splits into a crisp 4-way star cross
            const splitColor = p.color2 || p.color;
            const baseAngle = Math.atan2(p.vy, p.vx);
            const px = p.x;
            const py = p.y;
            const pvx = p.vx * 0.28;
            const pvy = p.vy * 0.28;
            this.releaseParticle(i);
            for (let k = 0; k < 4; k++) {
              const a = baseAngle + k * (Math.PI * 0.5) + 0.38;
              const sp = 74 + Math.random() * 22;
              this.addParticle(px, py, pvx + Math.cos(a) * sp, pvy + Math.sin(a) * sp, 0.78 + Math.random() * 0.22, 2.3, splitColor, 0.952, 44, true, null, true);
            }
            continue;
          } else if (p.splitType === 2) {
            // Kamuro willow tip bursts into sparkling white crackle stars
            for (let k = 0; k < 3; k++) {
              const a = Math.random() * Math.PI * 2;
              const sp = 34 + Math.random() * 38;
              this.addParticle(p.x, p.y, Math.cos(a) * sp, Math.sin(a) * sp, 0.42 + Math.random() * 0.2, 2.0, "#ffffff", 0.92, 35, false, null, true);
            }
          }
        }

        const lifeRatio = 1 - p.life / p.maxLife;
        const shifted = p.sprite2 !== null && lifeRatio < 0.54;
        const activeColor = shifted ? p.color2 : p.color;
        const activeSprite = lifeRatio > 0.88 ? this.whiteSparkSprite : shifted ? p.sprite2 : p.sprite;

        const flicker = p.twinkle ? 0.6 + 0.4 * Math.sin(p.life * 30 + p.seed) : 1;
        const isStrobePeak = p.strobe && lifeRatio < 0.46 && Math.sin(p.life * 54 + p.seed) > 0.72;
        const alpha = Math.min(1, Math.max(0, lifeRatio * flicker * (isStrobePeak ? 1.65 : 1)));

        if (p.trailCount > 1) {
          this.drawTaperedTrail(ctx, p.trailX, p.trailY, p.trailHead, p.trailCount, TRAIL_LEN, p.size * 0.85, alpha, activeColor);
        }

        const rad = p.size * (0.95 + 1.35 * lifeRatio) * (isStrobePeak ? 1.65 : 1);
        ctx.globalAlpha = alpha;
        ctx.drawImage(isStrobePeak ? this.whiteSparkSprite : activeSprite, p.x - rad, p.y - rad, rad * 2, rad * 2);
      }

      ctx.restore();

      // 6. Festive Tumbling Confetti & Petals
      if (this.confetti.length > 0) {
        const confDragX = Math.pow(0.97, dt60);
        const confDragY = Math.pow(0.985, dt60);
        for (let i = this.confetti.length - 1; i >= 0; i--) {
          const c = this.confetti[i];
          c.life += dt;
          if (c.life >= c.maxLife || c.y > this.height + 30) {
            swapRemove(this.confetti, i);
            continue;
          }
          c.wobble += dt * 4.5;
          c.vx = c.vx * confDragX + Math.sin(c.wobble) * 18 * dt;
          c.vy = c.vy * confDragY + 210 * dt;
          c.x += c.vx * dt;
          c.y += c.vy * dt;
          c.rot += c.vrot * dt;

          const alpha = Math.max(0, 1 - Math.pow(c.life / c.maxLife, 1.8));
          ctx.save();
          ctx.translate(c.x, c.y);
          ctx.rotate(c.rot);
          ctx.globalAlpha = alpha;
          ctx.fillStyle = c.color;
          if (c.isPetal) {
            ctx.beginPath();
            ctx.ellipse(0, 0, c.w * 0.55, c.h * 0.55, 0, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillRect(-c.w * 0.5, -c.h * 0.5, c.w, c.h);
          }
          ctx.restore();
        }
      }

      // 7. Interactive Starlight Mouse Trail & Click Ripples
      if (this.mouseSparks.length > 0 || this.mouseRipples.length > 0) {
        ctx.save();
        ctx.globalCompositeOperation = "lighter";

        for (let i = this.mouseRipples.length - 1; i >= 0; i--) {
          const rp = this.mouseRipples[i];
          rp.life += dt;
          if (rp.life >= rp.maxLife) {
            swapRemove(this.mouseRipples, i);
            continue;
          }
          const p = rp.life / rp.maxLife;
          const ease = 1 - Math.pow(1 - p, 2.4);
          const rad = 8 + rp.maxRadius * ease;
          ctx.strokeStyle = `rgba(255, 228, 165, ${((1 - p) * 0.65).toFixed(3)})`;
          ctx.lineWidth = 1.6 * (1 - p * 0.6);
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rad, 0, Math.PI * 2);
          ctx.stroke();
        }

        const sparkDrag = Math.pow(0.94, dt60);
        for (let i = this.mouseSparks.length - 1; i >= 0; i--) {
          const sp = this.mouseSparks[i];
          sp.life += dt;
          if (sp.life >= sp.maxLife) {
            swapRemove(this.mouseSparks, i);
            continue;
          }
          sp.vx *= sparkDrag;
          sp.vy = sp.vy * sparkDrag + 36 * dt;
          sp.x += sp.vx * dt;
          sp.y += sp.vy * dt;
          sp.rot += dt * 2.4;

          const ratio = 1 - sp.life / sp.maxLife;
          ctx.globalAlpha = ratio * 0.92;
          ctx.fillStyle = sp.color;
          if (sp.isStar) {
            this.drawFourPointStar(ctx, sp.x, sp.y, sp.size * (0.55 + 0.65 * ratio), sp.rot);
          } else {
            ctx.beginPath();
            ctx.arc(sp.x, sp.y, sp.size * 0.45 * ratio, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        ctx.restore();
      }

      requestAnimationFrame((t) => this.loop(t));
    }
  }

  const sky = new SkyCanvas(el.canvas);

  /* ------------------------------------------------------------------------
     4A. ON-DEMAND STARLIGHT MOUSE CURSOR CONTROLLER (Sleeps at 0% CPU when idle)
  ------------------------------------------------------------------------ */
  function initMouseEffects() {
    const halo = el.cursorHalo;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let lastSparkX = -100;
    let lastSparkY = -100;
    let visible = false;
    let haloRafId = null;

    const isFinePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    const animateHalo = () => {
      if (!visible) {
        haloRafId = null;
        return;
      }
      const dx = targetX - currentX;
      const dy = targetY - currentY;
      currentX += dx * 0.18;
      currentY += dy * 0.18;
      halo.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0) translate(-50%, -50%)`;

      if (Math.abs(dx) > 0.12 || Math.abs(dy) > 0.12) {
        haloRafId = requestAnimationFrame(animateHalo);
      } else {
        haloRafId = null;
      }
    };

    const wakeHaloLoop = () => {
      if (halo && isFinePointer && haloRafId === null) {
        haloRafId = requestAnimationFrame(animateHalo);
      }
    };

    window.addEventListener(
      "mousemove",
      (evt) => {
        const x = evt.clientX;
        const y = evt.clientY;
        targetX = x;
        targetY = y;

        if (!visible) {
          currentX = x;
          currentY = y;
          visible = true;
          if (halo && isFinePointer) halo.classList.add("is-active");
        }

        const dist = Math.hypot(x - lastSparkX, y - lastSparkY);
        if (dist > 9) {
          sky.spawnMouseSpark(x, y, dist > 40 ? 3 : dist > 20 ? 2 : 1);
          lastSparkX = x;
          lastSparkY = y;
        }

        if (halo && isFinePointer) {
          const interactive = evt.target && evt.target.closest("button, a, .year-numeral-wrap, .side-banner");
          halo.classList.toggle("is-hovering", Boolean(interactive));
          wakeHaloLoop();
        }
      },
      { passive: true }
    );

    window.addEventListener(
      "mousedown",
      (evt) => {
        sky.spawnClickRipple(evt.clientX, evt.clientY);
        if (halo && isFinePointer) halo.classList.add("is-pressed");
      },
      { passive: true }
    );

    window.addEventListener(
      "mouseup",
      () => {
        if (halo && isFinePointer) halo.classList.remove("is-pressed");
      },
      { passive: true }
    );

    document.addEventListener("mouseleave", () => {
      visible = false;
      if (halo) halo.classList.remove("is-active", "is-hovering", "is-pressed");
    });

    // Touch stardust & ripple effects for mobile smartphones & tablets
    window.addEventListener(
      "touchstart",
      (evt) => {
        if (!evt.touches || !evt.touches.length) return;
        const t = evt.touches[0];
        lastSparkX = t.clientX;
        lastSparkY = t.clientY;
        sky.spawnClickRipple(t.clientX, t.clientY);
      },
      { passive: true }
    );

    window.addEventListener(
      "touchmove",
      (evt) => {
        if (!evt.touches || !evt.touches.length) return;
        const t = evt.touches[0];
        const dist = Math.hypot(t.clientX - lastSparkX, t.clientY - lastSparkY);
        if (dist > 12) {
          sky.spawnMouseSpark(t.clientX, t.clientY, dist > 36 ? 2 : 1);
          lastSparkX = t.clientX;
          lastSparkY = t.clientY;
        }
      },
      { passive: true }
    );
  }

  initMouseEffects();

  /* ------------------------------------------------------------------------
     4B. SCULPTURAL LUMINOUS YEAR WINGS DIRECTOR (20 TRÁI • 26 → 27 PHẢI)
  ------------------------------------------------------------------------ */
  class YearWingsDirector {
    constructor() {
      this.enterTimer = null;
      this.rightStaggerTimer = null;
      this.morphTimer = null;
      this.flipSwapTimer = null;
      this.midnightDimTimer = null;
      this.isShown = false;

      this.stickers = ["✨", "🎆", "🥂", "🎉", "⭐", "♥", "🌟"];
      this.cheers = [
        "Happy New Year! 🎉",
        "Chúc năm mới rực rỡ! ✨",
        "Vạn điều tốt lành! 🌟",
        "An khang & Hạnh phúc! 🥂",
        "Tỏa sáng suốt 365 ngày! 🎆",
        "Trọn vẹn yêu thương! ♥",
      ];

      this.bindInteractions();
    }

    bindInteractions() {
      const bindWing = (wingEl) => {
        if (!wingEl) return;
        const numeral = wingEl.querySelector(".year-numeral-wrap");
        const digits = wingEl.querySelector(".year-digits");
        const banner = wingEl.querySelector(".side-banner");

        const handleSpark = (evt) => {
          evt.stopPropagation();
          if (digits) {
            digits.classList.remove("is-spark-pulse");
            void digits.offsetWidth;
            digits.classList.add("is-spark-pulse");
            setTimeout(() => digits.classList.remove("is-spark-pulse"), 680);
          }

          sound.playSparkChime();
          const x = evt.clientX || window.innerWidth * 0.5;
          const y = evt.clientY || window.innerHeight * 0.5;
          sky.burstConfetti(30, x, y);
          sky.launchFirework(x, Math.max(window.innerHeight * 0.14, y - 160), "glitter");
          this.spawnStickerBurst(x, y);
          const cheer = this.cheers[(Math.random() * this.cheers.length) | 0];
          this.spawnPopText(x, y - 24, cheer);
        };

        if (numeral) numeral.addEventListener("click", handleSpark);
        if (banner) banner.addEventListener("click", handleSpark);
      };

      bindWing(el.yearWingLeft);
      bindWing(el.yearWingRight);
    }

    spawnPopText(x, y, text) {
      if (!el.fxBurstLayer) return;
      const bubble = document.createElement("div");
      bubble.className = "fx-pop-text";
      bubble.textContent = text;
      const safeX = Math.max(96, Math.min(window.innerWidth - 96, x));
      const safeY = Math.max(72, y);
      bubble.style.left = `${safeX}px`;
      bubble.style.top = `${safeY}px`;
      el.fxBurstLayer.appendChild(bubble);
      setTimeout(() => bubble.remove(), 1200);
    }

    spawnStickerBurst(x, y) {
      if (!el.fxBurstLayer) return;
      const frag = document.createDocumentFragment();
      const created = [];
      for (let i = 0; i < 6; i++) {
        const s = document.createElement("div");
        s.className = "fx-sticker-pop";
        s.textContent = this.stickers[(Math.random() * this.stickers.length) | 0];
        const angle = (Math.PI * 2 * i) / 6 + (Math.random() - 0.5) * 0.5;
        const dist = 58 + Math.random() * 52;
        s.style.left = `${x}px`;
        s.style.top = `${y}px`;
        s.style.setProperty("--dx", `${(Math.cos(angle) * dist).toFixed(1)}px`);
        s.style.setProperty("--dy", `${(Math.sin(angle) * dist - 30).toFixed(1)}px`);
        s.style.setProperty("--rot", `${Math.round((Math.random() - 0.5) * 50)}deg`);
        frag.appendChild(s);
        created.push(s);
      }
      el.fxBurstLayer.appendChild(frag);
      setTimeout(() => {
        for (let i = 0; i < created.length; i++) created[i].remove();
      }, 1080);
    }

    clearSceneTimers() {
      clearTimeout(this.enterTimer);
      clearTimeout(this.rightStaggerTimer);
      clearTimeout(this.morphTimer);
      clearTimeout(this.flipSwapTimer);
      clearTimeout(this.midnightDimTimer);
    }

    applyWingMode(wing, mode) {
      wing.classList.remove("is-intro", "is-midnight", "is-finale");
      if (mode === "intro") wing.classList.add("is-intro");
      else if (mode === "midnight") wing.classList.add("is-midnight");
      else if (mode === "finale") wing.classList.add("is-finale");
    }

    setAccent(color = "#f5c26b") {
      if (el.yearWingsLayer) {
        el.yearWingsLayer.style.setProperty("--year-accent", color);
      }
    }

    showWings({
      leftText,
      rightText,
      leftDigits = null,
      rightDigits = null,
      isPrevYear = false,
      accentColor = "#f5c26b",
      mode = "default",
      playSound = true,
      burst = true,
    }) {
      if (!el.yearWingLeft || !el.yearWingRight) return;
      clearTimeout(this.rightStaggerTimer);
      clearTimeout(this.morphTimer);

      const wings = [el.yearWingLeft, el.yearWingRight];

      const applyContent = () => {
        el.yearBannerLeft.textContent = leftText;
        el.yearBannerRight.textContent = rightText;
        if (leftDigits !== null && el.yearDigitsLeft) {
          el.yearDigitsLeft.textContent = leftDigits;
        }
        if (rightDigits !== null && el.yearDigitsRight) {
          el.yearDigitsRight.textContent = rightDigits;
        }
        if (el.yearDigitsRight) {
          el.yearDigitsRight.classList.toggle("year-digits--prev", Boolean(isPrevYear));
        }
        this.setAccent(accentColor);
        wings.forEach((w) => this.applyWingMode(w, mode));
      };

      const fireEffects = () => {
        if (burst) {
          const wingY = window.innerWidth <= 920 ? window.innerHeight * 0.84 : window.innerHeight * 0.5;
          sky.burstConfetti(22, window.innerWidth * 0.16, wingY);
          sky.schedule(() => {
            sky.burstConfetti(22, window.innerWidth * 0.84, wingY);
          }, 180);
        }
        if (playSound) {
          sound.playBannerFanfare();
        }
      };

      if (!this.isShown) {
        applyContent();
        this.isShown = true;
        requestAnimationFrame(() => {
          el.yearWingLeft.classList.remove("is-hidden", "is-morphing");
          el.yearWingLeft.classList.add("is-visible");
          this.rightStaggerTimer = setTimeout(() => {
            el.yearWingRight.classList.remove("is-hidden", "is-morphing");
            el.yearWingRight.classList.add("is-visible");
          }, 180);
        });
        fireEffects();
      } else {
        wings.forEach((w) => {
          w.classList.remove("is-hidden");
          w.classList.add("is-visible", "is-morphing");
        });

        this.morphTimer = setTimeout(() => {
          applyContent();
          wings.forEach((w) => w.classList.remove("is-morphing"));
          fireEffects();
        }, 260);
      }
    }

    triggerMidnightFlip(targetYear) {
      if (!el.yearWingLeft || !el.yearWingRight || !el.yearDigitsRight) return;
      this.clearSceneTimers();

      const yearStr = String(targetYear);
      const prefix = yearStr.slice(0, 2);
      const nextSuffix = yearStr.slice(2);

      [el.yearWingLeft, el.yearWingRight].forEach((w) => {
        w.classList.remove("is-hidden", "is-intro", "is-midnight", "is-finale", "is-morphing");
        w.classList.add("is-visible");
      });
      this.isShown = true;

      if (el.yearDigitsLeft) el.yearDigitsLeft.textContent = prefix;
      el.yearBannerLeft.textContent = `★ HAPPY NEW YEAR ${targetYear} ★`;
      el.yearBannerRight.textContent = "✦ CHÀO NĂM MỚI RỰC RỠ ✦";
      this.setAccent("#ffd678");

      el.yearDigitsRight.classList.remove("is-flipping-year", "is-spark-pulse");
      void el.yearDigitsRight.offsetWidth;
      el.yearDigitsRight.classList.add("is-flipping-year");

      this.flipSwapTimer = setTimeout(() => {
        el.yearDigitsRight.textContent = nextSuffix;
        el.yearDigitsRight.classList.remove("year-digits--prev");

        const rect = el.yearDigitsRight.getBoundingClientRect();
        const cx = rect.left + rect.width * 0.5;
        const cy = rect.top + rect.height * 0.5;
        sky.burstConfetti(55, cx, cy);
        sky.launchFirework(cx, Math.max(window.innerHeight * 0.16, cy - 110), "willow");
        this.spawnStickerBurst(cx, cy);
        sound.playBannerFanfare();
      }, 420);

      this.midnightDimTimer = setTimeout(() => {
        el.yearDigitsRight.classList.remove("is-flipping-year");
        if (state.scene !== "midnight") return;
        [el.yearWingLeft, el.yearWingRight].forEach((w) => this.applyWingMode(w, "midnight"));
      }, 1650);
    }

    hideWings() {
      this.clearSceneTimers();
      this.isShown = false;
      [el.yearWingLeft, el.yearWingRight].forEach((w) => {
        if (!w) return;
        w.classList.remove("is-visible", "is-intro", "is-midnight", "is-finale", "is-morphing");
        w.classList.add("is-hidden");
      });
    }
  }

  const yearDirector = new YearWingsDirector();

  /* ------------------------------------------------------------------------
     5. EXPERIENCE STATE & SCENE DIRECTOR
  ------------------------------------------------------------------------ */
  const state = {
    scene: "intro", // intro | midnight | wishes | finale | fireworks
    targetTimestamp: null,
    targetYear: 2027,
    testMode: false,
    lastDisplayedSec: -1,
    countdownIntervalId: null,
    midnightTimeout: null,

    wishIndex: 0,
    wishElapsed: 0,
    wishRafId: null,
    wishLastFrame: 0,
    wishSwapTimer: null,
    wishFireworkTimer: null,
    backdropSlides: [],
    progressFills: [],
  };

  const sceneNodes = {
    intro: el.sceneIntro,
    midnight: el.sceneMidnight,
    wishes: el.sceneWishes,
    finale: el.sceneFinale,
    fireworks: el.sceneFireworks,
  };

  function getTonightMidnightTarget() {
    const now = new Date();
    return new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + 1,
      0,
      0,
      0,
      0
    );
  }

  function formatDateDDMMYYYY(date) {
    const dd = String(date.getDate()).padStart(2, "0");
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const yyyy = date.getFullYear();
    return `${dd}/${mm}/${yyyy}`;
  }

  function syncTargetYearLabels(date) {
    const year = date.getFullYear();
    state.targetYear = year;
    document.title = `Chúc Mừng Năm Mới ${year} — Đếm Ngược Giao Thừa`;
    el.hudYearLabel.textContent = `Giao Thừa ${year}`;
    el.targetYearInline.textContent = String(year);
    el.midnightYearText.textContent = String(year);
    el.finaleSignature.textContent = `✦ Chúc Mừng Năm Mới ${year} • Trọn Vẹn Yêu Thương ✦`;
    if (el.fwShowYear) el.fwShowYear.textContent = String(year);
    if (el.curtainYearKicker) el.curtainYearKicker.textContent = `✦ ${year} ✦`;
    el.targetDateDisplay.textContent = `Mốc thời gian: 00:00:00 — ${formatDateDDMMYYYY(date)}`;
  }

  function resetToRealMidnight() {
    const midnight = getTonightMidnightTarget();
    state.targetTimestamp = midnight.getTime();
    state.testMode = false;
    state.lastDisplayedSec = -1;
    el.countdownStatusText.textContent = "Đang đếm ngược đến 00:00 đêm nay";
    el.finalOverlay.classList.remove("is-visible");
    syncTargetYearLabels(midnight);
  }

  function setActiveScene(sceneName) {
    state.scene = sceneName;
    for (const key in sceneNodes) {
      if (sceneNodes[key]) {
        sceneNodes[key].classList.toggle("scene--active", key === sceneName);
      }
    }

    if (el.btnBackFinale) {
      el.btnBackFinale.classList.toggle("hud-btn--hidden", sceneName !== "fireworks");
    }

    updateSideNavArrows();
    sky.setMode(sceneName);
  }

  function updateSideNavArrows() {
    if (!el.btnWishPrev || !el.btnWishNext) return;
    const canGoPrev =
      (state.scene === "wishes" && state.wishIndex > 0) ||
      state.scene === "finale";
    const canGoNext = state.scene === "wishes";

    el.btnWishPrev.classList.toggle("is-available", canGoPrev);
    el.btnWishNext.classList.toggle("is-available", canGoNext);
  }

  /* ------------------------------------------------------------------------
     6. COUNTDOWN TICK LOOP (Stops polling cleanly after leaving Intro)
  ------------------------------------------------------------------------ */
  function popDigit(node, nextVal) {
    if (node.textContent !== nextVal) {
      node.textContent = nextVal;
      node.classList.remove("tick-pop");
      void node.offsetWidth;
      node.classList.add("tick-pop");
      setTimeout(() => node.classList.remove("tick-pop"), 220);
    }
  }

  function triggerFinalCountdownPulse(sec) {
    el.finalOverlay.classList.add("is-visible");
    el.finalNumber.textContent = String(sec);
    el.finalNumber.classList.remove("pulse-num");
    void el.finalNumber.offsetWidth;
    el.finalNumber.classList.add("pulse-num");
    sound.playCountdownTick(false);
  }

  function stopCountdownLoop() {
    if (state.countdownIntervalId !== null) {
      clearInterval(state.countdownIntervalId);
      state.countdownIntervalId = null;
    }
  }

  function startCountdownLoop() {
    stopCountdownLoop();
    state.countdownIntervalId = setInterval(updateCountdown, 150);
  }

  function updateCountdown() {
    if (state.scene !== "intro") {
      stopCountdownLoop();
      return;
    }

    const diffMs = state.targetTimestamp - Date.now();
    if (diffMs <= 0) {
      el.cdHours.textContent = "00";
      el.cdMinutes.textContent = "00";
      el.cdSeconds.textContent = "00";
      el.finalOverlay.classList.remove("is-visible");
      stopCountdownLoop();
      startCelebrationSequence(false);
      return;
    }

    const totalSec = Math.ceil(diffMs / 1000);
    if (totalSec === state.lastDisplayedSec) return;

    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;

    popDigit(el.cdHours, String(hrs).padStart(2, "0"));
    popDigit(el.cdMinutes, String(mins).padStart(2, "0"));
    popDigit(el.cdSeconds, String(secs).padStart(2, "0"));

    if (totalSec <= 5) {
      triggerFinalCountdownPulse(totalSec);
    }
    state.lastDisplayedSec = totalSec;
  }

  /* ------------------------------------------------------------------------
     7. GPU-OPTIMIZED ROYAL RED VELVET CURTAIN & WISHES SEQUENCE CONTROLLER
  ------------------------------------------------------------------------ */
  class VelvetCurtain {
    constructor() {
      this.rafId = null;
      this.timers = [];
      this.isPlaying = false;
    }

    render(topX, cp1X, cp2X, botX, valancePct = -105) {
      if (!el.curtainLeftBody || !el.curtainRightBody) return;

      const outerL = -40;
      const outerR = 1040;
      const foldCount = window.innerWidth < 768 ? 6 : 9;

      const tStr = topX.toFixed(1);
      const c1Str = cp1X.toFixed(1);
      const c2Str = cp2X.toFixed(1);
      const bStr = botX.toFixed(1);

      const leftBodyD = `M${outerL},-10 L${tStr},-10 C${c1Str},340 ${c2Str},680 ${bStr},1010 L${outerL},1010 Z`;
      const leftTrimD = `M${tStr},-10 C${c1Str},340 ${c2Str},680 ${bStr},1010`;
      const leftInnerD = `M${(topX - 11).toFixed(1)},-10 C${(cp1X - 11).toFixed(1)},340 ${(cp2X - 11).toFixed(1)},680 ${(botX - 11).toFixed(1)},1010`;

      if (el.curtainLeftShadow) el.curtainLeftShadow.setAttribute("d", leftTrimD);
      el.curtainLeftBody.setAttribute("d", leftBodyD);
      el.curtainLeftTrimOuter.setAttribute("d", leftTrimD);
      el.curtainLeftTrimInner.setAttribute("d", leftInnerD);

      const rTop = 1000 - topX;
      const rCp1 = 1000 - cp1X;
      const rCp2 = 1000 - cp2X;
      const rBot = 1000 - botX;
      const rtStr = rTop.toFixed(1);
      const rc1Str = rCp1.toFixed(1);
      const rc2Str = rCp2.toFixed(1);
      const rbStr = rBot.toFixed(1);

      const rightBodyD = `M${outerR},-10 L${rtStr},-10 C${rc1Str},340 ${rc2Str},680 ${rbStr},1010 L${outerR},1010 Z`;
      const rightTrimD = `M${rtStr},-10 C${rc1Str},340 ${rc2Str},680 ${rbStr},1010`;
      const rightInnerD = `M${(rTop + 11).toFixed(1)},-10 C${(rCp1 + 11).toFixed(1)},340 ${(rCp2 + 11).toFixed(1)},680 ${(rBot + 11).toFixed(1)},1010`;

      if (el.curtainRightShadow) el.curtainRightShadow.setAttribute("d", rightTrimD);
      el.curtainRightBody.setAttribute("d", rightBodyD);
      el.curtainRightTrimOuter.setAttribute("d", rightTrimD);
      el.curtainRightTrimInner.setAttribute("d", rightInnerD);

      // Batch all dark pleats & highlight pleats into 2 compound paths per side (4 setAttribute calls instead of 20!)
      let leftDarkD = "";
      let leftLightD = "";
      let rightDarkD = "";
      let rightLightD = "";
      const spanTop = topX - outerL;
      const spanCp1 = cp1X - outerL;
      const spanCp2 = cp2X - outerL;
      const spanBot = botX - outerL;

      for (let i = 0; i < foldCount; i++) {
        const f0 = i / foldCount;
        const f1 = (i + 0.52) / foldCount;

        const lt0 = outerL + spanTop * f0;
        const lc10 = outerL + spanCp1 * f0;
        const lc20 = outerL + spanCp2 * f0;
        const lb0 = outerL + spanBot * f0;

        const lt1 = outerL + spanTop * f1;
        const lc11 = outerL + spanCp1 * f1;
        const lc21 = outerL + spanCp2 * f1;
        const lb1 = outerL + spanBot * f1;

        const lSeg =
          `M${lt0.toFixed(1)},-10 C${lc10.toFixed(1)},340 ${lc20.toFixed(1)},680 ${lb0.toFixed(1)},1010 ` +
          `L${lb1.toFixed(1)},1010 C${lc21.toFixed(1)},680 ${lc11.toFixed(1)},340 ${lt1.toFixed(1)},-10 Z `;

        const rSeg =
          `M${(1000 - lt0).toFixed(1)},-10 C${(1000 - lc10).toFixed(1)},340 ${(1000 - lc20).toFixed(1)},680 ${(1000 - lb0).toFixed(1)},1010 ` +
          `L${(1000 - lb1).toFixed(1)},1010 C${(1000 - lc21).toFixed(1)},680 ${(1000 - lc11).toFixed(1)},340 ${(1000 - lt1).toFixed(1)},-10 Z `;

        if ((i & 1) === 1) {
          leftLightD += lSeg;
          rightLightD += rSeg;
        } else {
          leftDarkD += lSeg;
          rightDarkD += rSeg;
        }
      }

      if (el.curtainLeftFoldsDark) el.curtainLeftFoldsDark.setAttribute("d", leftDarkD);
      if (el.curtainLeftFoldsLight) el.curtainLeftFoldsLight.setAttribute("d", leftLightD);
      if (el.curtainRightFoldsDark) el.curtainRightFoldsDark.setAttribute("d", rightDarkD);
      if (el.curtainRightFoldsLight) el.curtainRightFoldsLight.setAttribute("d", rightLightD);

      if (el.curtainValance) {
        el.curtainValance.style.transform = `translate3d(0, ${valancePct.toFixed(2)}%, 0)`;
      }
    }

    easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    easeOutQuart(t) {
      return 1 - Math.pow(1 - t, 4);
    }

    animatePhase(durationMs, onStep, onDone) {
      cancelAnimationFrame(this.rafId);
      const start = performance.now();
      const frame = (now) => {
        const raw = Math.min(1, (now - start) / durationMs);
        onStep(raw);
        if (raw < 1) {
          this.rafId = requestAnimationFrame(frame);
        } else if (onDone) {
          onDone();
        }
      };
      this.rafId = requestAnimationFrame(frame);
    }

    play(onClosedCallback, onOpenStartCallback, onOpenDoneCallback) {
      if (!el.curtain) {
        if (onClosedCallback) onClosedCallback();
        if (onOpenStartCallback) onOpenStartCallback();
        if (onOpenDoneCallback) onOpenDoneCallback();
        return;
      }

      cancelAnimationFrame(this.rafId);
      this.timers.forEach((t) => clearTimeout(t));
      this.timers = [];
      this.isPlaying = true;
      document.body.classList.add("is-curtain-moving");
      sky.setCurtainPhase("closing");

      el.curtain.classList.remove("is-closed");
      el.curtain.classList.add("is-active");
      this.render(-40, -40, -40, -40, -105);

      // PHASE 1: Plush crimson curtains glide smoothly inward with subtle fabric inertia (1000ms)
      this.animatePhase(
        1000,
        (t) => {
          const lead = this.easeInOutCubic(t);
          const trail = this.easeInOutCubic(Math.max(0, Math.min(1, (t - 0.08) / 0.92)));
          const topX = -40 + 542 * lead;
          const cp1X = -40 + 542 * (lead * 0.72 + trail * 0.28);
          const cp2X = -40 + 542 * (lead * 0.35 + trail * 0.65);
          const botX = -40 + 542 * trail;
          const valancePct = -105 + 105 * this.easeOutQuart(Math.min(1, t * 1.2));
          this.render(topX, cp1X, cp2X, botX, valancePct);
        },
        () => {
          // PHASE 2: Closed at center — pause canvas behind opaque velvet, swap DOM quietly, show intertitle (1350ms)
          sky.setCurtainPhase("closed");
          this.render(502, 502, 502, 502, 0);
          el.curtain.classList.add("is-closed");
          sound.playChime(523.25, 2.4, 0.2, "sine");
          sound.playChime(783.99, 2.6, 0.16, "triangle");
          if (onClosedCallback) onClosedCallback();

          this.timers.push(
            setTimeout(() => {
              // PHASE 3: GRAND OPERA BOTTOM-FIRST CURVED SWAG REVEAL (1900ms, 100% dedicated GPU headroom)
              el.curtain.classList.remove("is-closed");
              sky.setCurtainPhase("opening");
              if (onOpenStartCallback) onOpenStartCallback();

              this.animatePhase(
                1900,
                (t) => {
                  const botP = this.easeInOutCubic(Math.min(1, t / 0.58));
                  const cp2P = this.easeInOutCubic(Math.max(0, Math.min(1, (t - 0.1) / 0.64)));
                  const cp1P = this.easeInOutCubic(Math.max(0, Math.min(1, (t - 0.24) / 0.64)));
                  const topP = this.easeInOutCubic(Math.max(0, Math.min(1, (t - 0.36) / 0.64)));
                  const valP = this.easeInOutCubic(Math.max(0, Math.min(1, (t - 0.58) / 0.42)));

                  const topX = 502 - 542 * topP;
                  const cp1X = 502 - 542 * cp1P;
                  const cp2X = 502 - 542 * cp2P;
                  const botX = 502 - 548 * botP;
                  const valancePct = -105 * valP;

                  this.render(topX, cp1X, cp2X, botX, valancePct);
                },
                () => {
                  this.isPlaying = false;
                  document.body.classList.remove("is-curtain-moving");
                  sky.setCurtainPhase("none");
                  el.curtain.classList.remove("is-active");
                  if (onOpenDoneCallback) onOpenDoneCallback();
                }
              );
            }, 1350)
          );
        }
      );
    }
  }

  const velvetCurtain = new VelvetCurtain();

  function startCelebrationSequence(fromUserClick = true) {
    if (state.scene !== "intro") return;
    stopCountdownLoop();
    clearTimeout(state.midnightTimeout);
    yearDirector.clearSceneTimers();
    el.finalOverlay.classList.remove("is-visible");

    if (fromUserClick) {
      sound.setEnabled(true);
    }
    sound.playCountdownTick(true);
    sound.startAmbientMusic();

    setActiveScene("midnight");
    yearDirector.triggerMidnightFlip(state.targetYear);

    state.midnightTimeout = setTimeout(() => {
      velvetCurtain.play(
        () => {
          setActiveScene("wishes");
          // Quietly prepare Scene 3 DOM & decode image while curtain is stationary & closed
          showWish(0, true);
        },
        () => {
          state.wishElapsed = 0;
          startWishProgressLoop();
        },
        () => {
          // Celebratory fireworks welcome right as the curtain finishes sweeping open!
          if (state.scene === "wishes") {
            sound.playChime(659.25, 1.8, 0.14, "sine");
            sky.launchFirework(window.innerWidth * 0.18, window.innerHeight * 0.22);
            state.wishFireworkTimer = setTimeout(() => {
              if (state.scene === "wishes") {
                sky.launchFirework(window.innerWidth * 0.82, window.innerHeight * 0.19);
              }
            }, 340);
          }
        }
      );
    }, MIDNIGHT_OVERTURE_MS);
  }

  function buildWishesStaticDOM() {
    el.wishesBackdropStack.innerHTML = LIFE_ASPECTS.map(
      (item, idx) => `
        <div class="wishes-backdrop-slide ${idx % 2 === 0 ? "pan-a" : "pan-b"} ${idx === 0 ? "is-current" : ""}" data-index="${idx}">
          <img src="${item.image}" alt="" decoding="async" />
        </div>
      `
    ).join("");

    el.cinemaProgress.innerHTML = LIFE_ASPECTS.map(
      () => `
        <div class="cinema-segment">
          <div class="cinema-segment-fill"></div>
        </div>
      `
    ).join("");

    // Cache node references once to avoid repeated DOM queries during 60fps progress loop
    state.backdropSlides = Array.from(el.wishesBackdropStack.querySelectorAll(".wishes-backdrop-slide"));
    state.progressFills = Array.from(el.cinemaProgress.querySelectorAll(".cinema-segment-fill"));
  }

  function enterWishesScene(startIdx = 0) {
    setActiveScene("wishes");
    showWish(startIdx);
    startWishProgressLoop();
  }

  function showWish(index, quietEntrance = false) {
    if (index < 0) index = 0;
    if (index >= LIFE_ASPECTS.length) {
      enterFinaleScene();
      return;
    }

    state.wishIndex = index;
    state.wishElapsed = 0;
    updateSideNavArrows();
    const item = LIFE_ASPECTS[index];

    // Crossfade full-bleed background slides and restart Ken Burns motion
    for (let i = 0; i < state.backdropSlides.length; i++) {
      const slide = state.backdropSlides[i];
      slide.classList.remove("is-current");
      if (i === index) {
        void slide.offsetWidth;
        slide.classList.add("is-current");
      }
    }

    // Update thin timeline progress segments using cached refs
    for (let i = 0; i < state.progressFills.length; i++) {
      state.progressFills[i].style.width = i < index ? "100%" : "0%";
    }

    // Smoothly swap floating icon & poetic copy
    clearTimeout(state.wishSwapTimer);
    clearTimeout(state.wishFireworkTimer);

    const applyWishDOM = () => {
      document.documentElement.style.setProperty("--accent-primary", item.accent);
      el.wishIconOrb.style.color = item.accent;
      el.wishIconOrb.style.background = `radial-gradient(circle at 30% 30%, ${item.accentSoft}, rgba(10, 16, 38, 0.48))`;
      el.wishIconOrb.innerHTML = item.iconSvg;

      el.wishBadge.textContent = item.badge;
      el.wishTitle.textContent = item.title;
      el.wishBody.textContent = item.body;
      el.wishQuote.textContent = item.quote;
      el.wishChapterTag.textContent = `${item.chapter} • ${item.badge}`;
    };

    if (quietEntrance) {
      // Behind closed velvet curtain: apply DOM immediately with zero hidden fireworks/confetti lag
      el.wishContent.classList.remove("is-swapping");
      applyWishDOM();
    } else {
      el.wishContent.classList.add("is-swapping");
      state.wishSwapTimer = setTimeout(() => {
        applyWishDOM();
        el.wishContent.classList.remove("is-swapping");

        sound.playChime(659.25 + index * 65, 1.8, 0.14, "sine");
        sky.launchFirework(window.innerWidth * 0.14, window.innerHeight * 0.22);
        state.wishFireworkTimer = setTimeout(() => {
          if (state.scene === "wishes") {
            sky.launchFirework(window.innerWidth * 0.86, window.innerHeight * 0.19);
          }
        }, 420);
      }, 300);
    }

    // Smoothly morph both flanking 20 | 27 wings in place with the aspect's ribbons & glow
    const yearStr = String(state.targetYear);
    yearDirector.clearSceneTimers();
    yearDirector.enterTimer = setTimeout(() => {
      if (state.scene !== "wishes" || state.wishIndex !== index) return;
      yearDirector.showWings({
        leftText: item.bannerLeft,
        rightText: item.bannerRight,
        leftDigits: yearStr.slice(0, 2),
        rightDigits: yearStr.slice(2),
        isPrevYear: false,
        accentColor: item.accent,
        mode: "default",
        playSound: !quietEntrance,
        burst: !quietEntrance,
      });
    }, quietEntrance ? 60 : 220);
  }

  function startWishProgressLoop() {
    cancelAnimationFrame(state.wishRafId);
    state.wishLastFrame = performance.now();

    const tick = (now) => {
      if (state.scene !== "wishes") return;
      const dt = Math.min(100, now - state.wishLastFrame);
      state.wishLastFrame = now;

      if (!document.hidden) {
        state.wishElapsed += dt;
        const ratio = Math.min(1, state.wishElapsed / WISH_DURATION_MS);
        const activeFill = state.progressFills[state.wishIndex];
        if (activeFill) {
          activeFill.style.width = `${(ratio * 100).toFixed(2)}%`;
        }
        if (state.wishElapsed >= WISH_DURATION_MS) {
          showWish(state.wishIndex + 1);
          if (state.scene !== "wishes") return;
        }
      }

      state.wishRafId = requestAnimationFrame(tick);
    };

    state.wishRafId = requestAnimationFrame(tick);
  }

  function enterFinaleScene() {
    cancelAnimationFrame(state.wishRafId);
    clearTimeout(state.wishSwapTimer);
    clearTimeout(state.wishFireworkTimer);
    yearDirector.clearSceneTimers();
    setActiveScene("finale");
    sound.playChime(783.99, 2.8, 0.2, "sine");
    sound.playChime(1046.5, 3.2, 0.16, "triangle");

    const yearStr = String(state.targetYear);
    yearDirector.enterTimer = setTimeout(() => {
      if (state.scene !== "finale") return;
      yearDirector.showWings({
        leftText: "♥ TRỌN VẸN YÊU THƯƠNG ♥",
        rightText: "♥ CÙNG ĐI QUA NĂM THÁNG ♥",
        leftDigits: yearStr.slice(0, 2),
        rightDigits: yearStr.slice(2),
        isPrevYear: false,
        accentColor: "#f5a3be",
        mode: "finale",
        playSound: true,
        burst: true,
      });
    }, 400);
  }

  let fwBannerTimer = null;

  function enterFireworksShow() {
    clearTimeout(fwBannerTimer);
    yearDirector.hideWings();
    setActiveScene("fireworks");
    sound.setEnabled(true);
    sound.startAmbientMusic();

    if (el.fwShowBanner) {
      el.fwShowBanner.classList.add("is-visible");
      fwBannerTimer = setTimeout(() => {
        el.fwShowBanner.classList.remove("is-visible");
      }, 4200);
    }
  }

  function showIntroYearWings() {
    const prevYearStr = String(state.targetYear - 1);
    yearDirector.clearSceneTimers();
    yearDirector.enterTimer = setTimeout(() => {
      if (state.scene !== "intro") return;
      yearDirector.showWings({
        leftText: "✦ ĐẾM NGƯỢC 00:00 ✦",
        rightText: `★ SẮP SANG ${state.targetYear} ★`,
        leftDigits: prevYearStr.slice(0, 2),
        rightDigits: prevYearStr.slice(2),
        isPrevYear: true,
        accentColor: "#f5c26b",
        mode: "intro",
        playSound: false,
        burst: false,
      });
    }, 420);
  }

  function preloadImages() {
    const urls = [
      ...LIFE_ASPECTS.map((a) => a.image),
      "assets/images/scene-finale.jpg",
    ];
    for (let i = 0; i < urls.length; i++) {
      const img = new Image();
      img.decoding = "async";
      img.src = urls[i];
    }
  }

  /* ------------------------------------------------------------------------
     8. EVENT LISTENERS & TAB VISIBILITY LIFECYCLE
  ------------------------------------------------------------------------ */
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) return;
    const now = performance.now();
    sky.lastTime = now;
    state.wishLastFrame = now;
    if (sound.enabled && sound.ctx && sound.ctx.state === "suspended") {
      sound.ctx.resume();
    }
  });

  el.soundToggle.addEventListener("click", () => {
    sound.toggle();
  });

  el.btnStartNow.addEventListener("click", () => {
    startCelebrationSequence(true);
  });

  if (el.btnTest5s) {
    el.btnTest5s.addEventListener("click", () => {
      sound.setEnabled(true);
      state.testMode = true;
      state.lastDisplayedSec = -1;
      state.targetTimestamp = Date.now() + 5300;
      el.countdownStatusText.textContent = "Chế độ test — Sắp đến 00:00 trong 5 giây...";
      startCountdownLoop();
      updateCountdown();
    });
  }

  function navigateWishPrev() {
    if (velvetCurtain.isPlaying) return;
    if (state.scene === "finale") {
      enterWishesScene(LIFE_ASPECTS.length - 1);
      return;
    }
    if (state.scene === "wishes" && state.wishIndex > 0) {
      showWish(state.wishIndex - 1);
    }
  }

  function navigateWishNext() {
    if (velvetCurtain.isPlaying) return;
    if (state.scene === "wishes") {
      showWish(state.wishIndex + 1);
    }
  }

  if (el.btnWishPrev) {
    el.btnWishPrev.addEventListener("click", navigateWishPrev);
  }

  if (el.btnWishNext) {
    el.btnWishNext.addEventListener("click", navigateWishNext);
  }

  document.addEventListener("keydown", (evt) => {
    if (evt.key === "ArrowLeft") navigateWishPrev();
    else if (evt.key === "ArrowRight") navigateWishNext();
  });

  // Natural horizontal swipe navigation for mobile phones (swipe left = next wish, swipe right = previous wish)
  let touchSwipeStartX = 0;
  let touchSwipeStartY = 0;
  let touchSwipeValid = false;

  document.addEventListener(
    "touchstart",
    (evt) => {
      if (sound.enabled && sound.ctx && sound.ctx.state === "suspended") {
        sound.ctx.resume();
      }
      if (!evt.touches || evt.touches.length !== 1) {
        touchSwipeValid = false;
        return;
      }
      if (evt.target && evt.target.closest("button, a")) {
        touchSwipeValid = false;
        return;
      }
      touchSwipeStartX = evt.touches[0].clientX;
      touchSwipeStartY = evt.touches[0].clientY;
      touchSwipeValid = true;
    },
    { passive: true }
  );

  document.addEventListener(
    "touchend",
    (evt) => {
      if (sound.enabled && sound.ctx && sound.ctx.state === "suspended") {
        sound.ctx.resume();
      }
      if (!touchSwipeValid || !evt.changedTouches || !evt.changedTouches.length) return;
      touchSwipeValid = false;
      if (state.scene !== "wishes" && state.scene !== "finale") return;

      const dx = evt.changedTouches[0].clientX - touchSwipeStartX;
      const dy = evt.changedTouches[0].clientY - touchSwipeStartY;
      if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.35) {
        if (dx < 0) navigateWishNext();
        else navigateWishPrev();
      }
    },
    { passive: true }
  );

  el.btnWatchFireworks.addEventListener("click", () => {
    enterFireworksShow();
  });

  el.btnBackFinale.addEventListener("click", () => {
    clearTimeout(fwBannerTimer);
    if (el.fwShowBanner) el.fwShowBanner.classList.remove("is-visible");
    enterFinaleScene();
  });

  // Click anywhere on sky during midnight, finale, or fireworks show to launch a showstopper firework
  const CLICK_SHOWSTOPPERS = ["doubleHeart", "senrinGiku", "crossette", "brocadeCrown", "ringSaturn"];
  document.addEventListener("click", (evt) => {
    if (state.scene !== "finale" && state.scene !== "midnight" && state.scene !== "fireworks") return;
    if (evt.target.closest("button, a, .top-hud, .year-wing, .year-numeral-wrap, .side-banner")) return;
    const clickY = Math.min(evt.clientY, window.innerHeight * 0.65);
    if (state.scene === "fireworks" && Math.random() < 0.3) {
      sky.launchMegaFirework(evt.clientX, clickY);
    } else {
      const style = CLICK_SHOWSTOPPERS[(Math.random() * CLICK_SHOWSTOPPERS.length) | 0];
      sky.launchFirework(evt.clientX, clickY, style);
    }
  });

  /* ------------------------------------------------------------------------
     9. BOOTSTRAP
  ------------------------------------------------------------------------ */
  buildWishesStaticDOM();
  preloadImages();
  resetToRealMidnight();
  startCountdownLoop();
  updateCountdown();
  showIntroYearWings();
})();
