import { Howl, Howler } from 'howler';

type SfxName = 'click' | 'open' | 'unlock' | 'error' | 'fluctuation' | 'victory' | 'step';

export class AudioManager {
  private bgm: Howl | null = null;
  private sfx: Partial<Record<SfxName, Howl>> = {};
  private muted = false;
  private unlocked = false;

  public unlockAndStartBgm(): void {
    if (this.unlocked) {
      if (this.bgm && !this.bgm.playing() && !this.muted) {
        this.bgm.play();
      }
      return;
    }
    this.unlocked = true;

    try {
      if (Howler.ctx && Howler.ctx.state === 'suspended') {
        void Howler.ctx.resume();
      }
    } catch {
      // Ignore autoplay errors
    }

    this.bgm = new Howl({
      src: ['assets/audio/lab_bgm.mp3'],
      loop: true,
      volume: 0.28,
      html5: false,
    });

    const sfxFiles: Record<SfxName, { path: string; vol: number }> = {
      click: { path: 'assets/audio/sfx_click.wav', vol: 0.5 },
      open: { path: 'assets/audio/sfx_open.wav', vol: 0.55 },
      unlock: { path: 'assets/audio/sfx_unlock.wav', vol: 0.65 },
      error: { path: 'assets/audio/sfx_error.wav', vol: 0.55 },
      fluctuation: { path: 'assets/audio/sfx_fluctuation.wav', vol: 0.45 },
      victory: { path: 'assets/audio/sfx_victory.wav', vol: 0.7 },
      step: { path: 'assets/audio/sfx_step.wav', vol: 0.22 },
    };

    (Object.keys(sfxFiles) as SfxName[]).forEach((name) => {
      const cfg = sfxFiles[name];
      this.sfx[name] = new Howl({
        src: [cfg.path],
        volume: cfg.vol,
      });
    });

    if (!this.muted) {
      this.bgm.play();
    }
  }

  public play(name: SfxName): void {
    if (this.muted || !this.unlocked) return;
    this.sfx[name]?.play();
  }

  /**
   * Upbeat layered Web Audio chime/fanfare when students get a station right!
   */
  public playCorrectFanfare(isFinal = false): void {
    if (this.muted || !this.unlocked) return;
    try {
      const ctx = Howler.ctx;
      if (!ctx) return;
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }

      const now = ctx.currentTime + 0.02;
      // Ascending major 9th sci-fi celebration arpeggio
      const notes = isFinal
        ? [523.25, 659.25, 783.99, 1046.5, 1174.66, 1318.51, 1567.98]
        : [523.25, 659.25, 783.99, 1046.5, 1318.51];

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.22, now);
      master.connect(ctx.destination);

      notes.forEach((freq, i) => {
        const start = now + i * 0.075;
        const dur = i === notes.length - 1 ? 0.52 : 0.22;

        // Bright triangle lead
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(0.65, start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
        osc.connect(gain);
        gain.connect(master);
        osc.start(start);
        osc.stop(start + dur + 0.02);

        // Sparkling sine harmonic an octave up on top notes
        if (i >= 2) {
          const shimmer = ctx.createOscillator();
          const sGain = ctx.createGain();
          shimmer.type = 'sine';
          shimmer.frequency.setValueAtTime(freq * 2, start);
          sGain.gain.setValueAtTime(0.001, start);
          sGain.gain.linearRampToValueAtTime(0.22, start + 0.02);
          sGain.gain.exponentialRampToValueAtTime(0.001, start + dur * 0.9);
          shimmer.connect(sGain);
          sGain.connect(master);
          shimmer.start(start);
          shimmer.stop(start + dur + 0.02);
        }
      });

      // Warm celebratory chord swell on the final beat
      const chordStart = now + (notes.length - 1) * 0.075;
      const chordFreqs = [523.25, 659.25, 783.99, 1046.5];
      chordFreqs.forEach((freq) => {
        const pad = ctx.createOscillator();
        const pGain = ctx.createGain();
        pad.type = 'sine';
        pad.frequency.setValueAtTime(freq, chordStart);
        pGain.gain.setValueAtTime(0.001, chordStart);
        pGain.gain.linearRampToValueAtTime(0.18, chordStart + 0.04);
        pGain.gain.exponentialRampToValueAtTime(0.001, chordStart + 0.65);
        pad.connect(pGain);
        pGain.connect(master);
        pad.start(chordStart);
        pad.stop(chordStart + 0.68);
      });
    } catch {
      // Ignore Web Audio errors on restricted environments
    }
  }

  /**
   * Quick sparkling two-note chime when unlocking an access code gate.
   */
  public playMiniChime(): void {
    if (this.muted || !this.unlocked) return;
    try {
      const ctx = Howler.ctx;
      if (!ctx) return;
      if (ctx.state === 'suspended') void ctx.resume();
      const now = ctx.currentTime + 0.01;
      [659.25, 987.77].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.07);
        gain.gain.setValueAtTime(0.001, now + idx * 0.07);
        gain.gain.linearRampToValueAtTime(0.16, now + idx * 0.07 + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.07);
        osc.stop(now + idx * 0.07 + 0.24);
      });
    } catch {
      // Ignore
    }
  }

  /**
   * Synthesized sci-fi emergency klaxon/alarm when a power fluctuation or blackout begins.
   */
  public playEmergencyAlarm(): void {
    if (this.muted || !this.unlocked) return;
    try {
      const ctx = Howler.ctx;
      if (!ctx) return;
      if (ctx.state === 'suspended') void ctx.resume();

      const now = ctx.currentTime + 0.02;
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.16, now);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1600, now);
      filter.connect(master);
      master.connect(ctx.destination);

      // Three crisp alternating red-alert klaxon pulses
      for (let i = 0; i < 3; i++) {
        const start = now + i * 0.42;
        const dur = 0.34;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(860, start);
        osc.frequency.linearRampToValueAtTime(620, start + dur);

        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(0.55, start + 0.03);
        gain.gain.setValueAtTime(0.5, start + dur - 0.06);
        gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

        osc.connect(gain);
        gain.connect(filter);
        osc.start(start);
        osc.stop(start + dur + 0.02);
      }
    } catch {
      // Ignore Web Audio errors
    }
  }

  /**
   * Synthesized computer/AI voice prompt via Web Speech API when a station is solved.
   * Gracefully no-ops if muted or if speechSynthesis is unavailable.
   */
  public speakComputerPrompt(text: string): void {
    if (this.muted || !this.unlocked) return;
    try {
      if (
        typeof window === 'undefined' ||
        !('speechSynthesis' in window) ||
        typeof SpeechSynthesisUtterance === 'undefined'
      ) {
        return;
      }
      const synth = window.speechSynthesis;
      synth.cancel();

      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-US';
      utter.rate = 1.08;
      utter.pitch = 1.16;
      utter.volume = 0.85;

      const voices = synth.getVoices?.() ?? [];
      if (voices.length > 0) {
        const preferred =
          voices.find((v) => /en[-_]US/i.test(v.lang) && /google|aria|zira|samantha|alex|daniel/i.test(v.name)) ||
          voices.find((v) => /en[-_]US/i.test(v.lang)) ||
          voices.find((v) => /^en/i.test(v.lang));
        if (preferred) {
          utter.voice = preferred;
        }
      }

      synth.speak(utter);
    } catch {
      // Graceful fallback if speechSynthesis is restricted or unavailable
    }
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    Howler.mute(this.muted);
    if (this.muted) {
      try {
        window.speechSynthesis?.cancel();
      } catch {
        // Ignore
      }
    }
    return this.muted;
  }

  public isMuted(): boolean {
    return this.muted;
  }
}
