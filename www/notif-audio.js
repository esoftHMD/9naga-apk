// js/notif-audio.js - Modul Audio Pengumuman Bandara (Android Native & Web)

let timerBelPembuka = null;
let timerBelPenutup = null;
let audioCtxBandara = null;

if ("speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices();
  };
}

function stopPengumuman9Naga() {
  if (timerBelPembuka) {
    clearTimeout(timerBelPembuka);
    timerBelPembuka = null;
  }
  if (timerBelPenutup) {
    clearTimeout(timerBelPenutup);
    timerBelPenutup = null;
  }

  if (window.Android9Naga && typeof window.Android9Naga.stopPengumumanNative === "function") {
    try {
      window.Android9Naga.stopPengumumanNative();
    } catch (e) {}
  }

  if ("speechSynthesis" in window) {
    try {
      window.speechSynthesis.cancel();
    } catch (e) {}
  }
}

function putarPengumuman9Naga(teksUcapan, volumePersen = 80) {
  stopPengumuman9Naga();

  const teksBersih = String(teksUcapan || "").trim();
  if (!teksBersih) return;

  const vol = Math.max(0, Math.min(100, Number(volumePersen) || 0));
  if (vol <= 0) return;

  // Jalur 1: APK Android Native
  if (window.Android9Naga && typeof window.Android9Naga.putarPengumumanNative === "function") {
    try {
      window.Android9Naga.putarPengumumanNative(teksBersih, vol);
      return;
    } catch (e) {}
  }

  // Jalur 2: Browser Web (Bel Pembuka = true / nada naik)
  bunyiBelBandara(vol, true, () => {
    if (!("speechSynthesis" in window)) return;

    const ucapan = new SpeechSynthesisUtterance(teksBersih);
    ucapan.lang = "id-ID";
    ucapan.rate = 0.85;  // Lebih tenang dan jelas
    ucapan.pitch = 0.96; // Nada sedikit lebih rendah dan mantap
    ucapan.volume = vol / 100;

    const daftarSuara = window.speechSynthesis.getVoices();
    const suaraIndo = daftarSuara.find((v) => v.lang && v.lang.toLowerCase().includes("id"));
    if (suaraIndo) ucapan.voice = suaraIndo;

    ucapan.onend = () => {
      timerBelPenutup = setTimeout(() => {
        // Bel Penutup = false (nada turun)
        bunyiBelBandara(vol, false);
      }, 300);
    };

    window.speechSynthesis.speak(ucapan);
  });
}

function bunyiBelBandara(volumePersen = 80, isPembuka = true, callback = null) {
  const skalaVol = Math.max(0, Math.min(100, Number(volumePersen) || 0)) / 100;
  if (skalaVol <= 0) {
    if (callback) callback();
    return;
  }

  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) {
    if (callback) callback();
    return;
  }

  if (!audioCtxBandara) audioCtxBandara = new AudioCtx();
  if (audioCtxBandara.state === "suspended") audioCtxBandara.resume();

  const ctx = audioCtxBandara;
  const sekarang = ctx.currentTime + 0.05;

  const filterUtama = ctx.createBiquadFilter();
  filterUtama.type = "lowpass";
  filterUtama.frequency.value = 2600;

  const delay = ctx.createDelay();
  delay.delayTime.value = 0.20;

  const feedback = ctx.createGain();
  feedback.gain.value = 0.30;

  const filterGema = ctx.createBiquadFilter();
  filterGema.type = "lowpass";
  filterGema.frequency.value = 1500;

  filterUtama.connect(ctx.destination);
  filterUtama.connect(delay);
  delay.connect(filterGema);
  filterGema.connect(feedback);
  feedback.connect(delay);
  filterGema.connect(ctx.destination);

  // Pembuka: Nada naik (G4 - C5 - E5 - G5)
  // Penutup: Nada turun (G5 - E5 - C5)
  const nadaBandara = isPembuka
    ? [
        { freq: 392.00, jeda: 0.00, ekor: 1.5, vol: 0.32 * skalaVol },
        { freq: 523.25, jeda: 0.42, ekor: 1.5, vol: 0.32 * skalaVol },
        { freq: 659.25, jeda: 0.84, ekor: 1.5, vol: 0.32 * skalaVol },
        { freq: 783.99, jeda: 1.26, ekor: 2.3, vol: 0.36 * skalaVol }
      ]
    : [
        { freq: 783.99, jeda: 0.00, ekor: 1.3, vol: 0.32 * skalaVol },
        { freq: 659.25, jeda: 0.38, ekor: 1.3, vol: 0.32 * skalaVol },
        { freq: 523.25, jeda: 0.76, ekor: 2.1, vol: 0.35 * skalaVol }
      ];

  nadaBandara.forEach((n) => {
    const harmonik = [
      { type: "sine", rasio: 1.0, bobot: 1.0, decay: n.ekor },
      { type: "sine", rasio: 2.0, bobot: 0.32, decay: n.ekor * 0.65 },
      { type: "triangle", rasio: 1.0, bobot: 0.18, decay: n.ekor * 0.5 }
    ];

    harmonik.forEach((h) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = h.type;
      osc.frequency.setValueAtTime(n.freq * h.rasio, sekarang + n.jeda);

      gain.gain.setValueAtTime(0.0001, sekarang + n.jeda);
      gain.gain.linearRampToValueAtTime(Math.max(0.0002, n.vol * h.bobot), sekarang + n.jeda + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, sekarang + n.jeda + h.decay);

      osc.connect(gain);
      gain.connect(filterUtama);

      osc.start(sekarang + n.jeda);
      osc.stop(sekarang + n.jeda + h.decay + 0.1);
    });
  });

  if (callback) {
    const durasiTunggu = isPembuka ? 2750 : 2100;
    timerBelPembuka = setTimeout(callback, durasiTunggu);
  }
}
