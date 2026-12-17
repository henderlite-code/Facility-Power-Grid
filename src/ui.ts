import EventEmitter from 'eventemitter3';
import {
  CELEBRATION_CALLOUTS,
  STATIONS,
  STATION_1_SCENARIOS,
  STATION_2_PROBLEMS,
  STATION_3_DEVICES,
  STATION_4_DATA,
  STATION_5_CORRECT_ORDER,
  STATION_5_DISPLAY_ORDER,
  STATION_5_NODES,
  STATION_5_TRANSFER_QUESTIONS,
  STATION_6_MINI_QUIZ,
  VOCAB_TERMS,
  getAccessCodeDistractors,
} from './puzzles';
import { GameStateSnapshot, StationConfig } from './types';

export interface UIEvents {
  startMission: () => void;
  restartMission: () => void;
  closeTerminal: () => void;
  stationSolved: (stationId: number) => void;
  wrongAttempt: (stationId: number) => void;
  toggleMute: () => void;
  playClick: () => void;
  playMiniChime: () => void;
}

export class UIController extends EventEmitter<UIEvents> {
  private hudTop = document.getElementById('hud-top')!;
  private hudBottom = document.getElementById('hud-bottom')!;
  private missionGuideRow = document.getElementById('mission-guide-row')!;
  private hudTimer = document.getElementById('hud-timer')!;
  private hudCodes = document.getElementById('hud-codes')!;
  private hudProgress = document.getElementById('hud-progress')!;
  private hudStepTag = document.getElementById('hud-step-tag')!;
  private hudObjectiveText = document.getElementById('hud-objective-text')!;
  private hudDirPill = document.getElementById('hud-dir-pill')!;
  private hudControls = document.getElementById('hud-controls')!;
  private fluctuationBanner = document.getElementById('fluctuation-banner')!;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private btnVocab = document.getElementById('btn-vocab') as HTMLButtonElement;

  private titleOverlay = document.getElementById('title-overlay')!;
  private btnStart = document.getElementById('btn-start') as HTMLButtonElement;

  private terminalOverlay = document.getElementById('terminal-overlay')!;
  private terminalCard = document.querySelector('#terminal-overlay .terminal-card') as HTMLElement;
  private termBadge = document.getElementById('term-badge')!;
  private termTitle = document.getElementById('term-title')!;
  private termSub = document.getElementById('term-sub')!;
  private termBody = document.getElementById('term-body')!;
  private termFeedback = document.getElementById('term-feedback')!;
  private termActions = document.getElementById('term-actions')!;
  private btnTermClose = document.getElementById('btn-term-close') as HTMLButtonElement;
  private btnTermVocab = document.getElementById('btn-term-vocab') as HTMLButtonElement;

  private vocabOverlay = document.getElementById('vocab-overlay')!;
  private vocabGrid = document.getElementById('vocab-grid')!;
  private btnVocabClose = document.getElementById('btn-vocab-close') as HTMLButtonElement;

  private confettiLayer = document.getElementById('confetti-layer')!;

  private endOverlay = document.getElementById('end-overlay')!;
  private endBadge = document.getElementById('end-badge')!;
  private endTitle = document.getElementById('end-title')!;
  private endDesc = document.getElementById('end-desc')!;
  private statTime = document.getElementById('stat-time')!;
  private statAccuracy = document.getElementById('stat-accuracy')!;
  private statCode = document.getElementById('stat-code')!;
  private btnRestart = document.getElementById('btn-restart') as HTMLButtonElement;

  private currentStationId: number | null = null;
  private vocabOpen = false;
  private codeGateCleared = new Set<number>();
  private lockoutRemaining = 0;
  private lockoutTotal = 3;
  private isCoarsePointer = false;

  // Per-station wrong-attempt counter (answers only revealed after >= 2 wrong attempts)
  private stationWrongAttempts: Record<number, number> = {};

  // Per-station transient selections
  private s1Choices: Record<string, 'KE' | 'PE'> = {};
  private s2Choices: Record<string, string> = {};
  private s3Choices: Record<string, string> = {};
  private s4Principle = '';
  private s4Calc = '';
  private s4Calc2 = '';
  private s4Friction = '';
  private s5Sequence: string[] = [];
  private s5Choices: Record<string, string> = {};
  private s6Choices: Record<string, string> = {};

  constructor() {
    super();
    this.isCoarsePointer = !!window.matchMedia?.('(pointer: coarse)').matches;
    this.bindStaticEvents();
    this.initCodeSlots();
    this.initVocabGlossary();
    this.updateControlCopy();
  }

  private bindStaticEvents(): void {
    this.btnStart.addEventListener('click', () => {
      this.emit('playClick');
      this.emit('startMission');
    });

    this.btnRestart.addEventListener('click', () => {
      this.emit('playClick');
      this.codeGateCleared.clear();
      this.resetSelections();
      this.emit('restartMission');
    });

    this.btnTermClose.addEventListener('click', () => {
      this.emit('playClick');
      this.closeTerminal();
    });

    this.btnMute.addEventListener('click', () => {
      this.emit('toggleMute');
    });

    this.btnVocab.addEventListener('click', () => {
      this.emit('playClick');
      this.toggleVocab();
    });

    this.btnTermVocab.addEventListener('click', () => {
      this.emit('playClick');
      this.openVocab();
    });

    this.btnVocabClose.addEventListener('click', () => {
      this.emit('playClick');
      this.closeVocab();
    });

    this.vocabOverlay.addEventListener('click', (e) => {
      if (e.target === this.vocabOverlay) {
        this.emit('playClick');
        this.closeVocab();
      }
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (this.vocabOpen) {
          this.closeVocab();
        } else if (this.currentStationId !== null) {
          this.closeTerminal();
        }
      }
    });
  }

  private initVocabGlossary(): void {
    this.vocabGrid.innerHTML = '';
    VOCAB_TERMS.forEach((item) => {
      const card = document.createElement('div');
      card.className = 'vocab-item';
      card.innerHTML = `
        <div class="vocab-term-row">
          <div class="vocab-term">${item.term}</div>
          <span class="vocab-tag">${item.tag}</span>
        </div>
        <div class="vocab-def">${item.definition}</div>
        <div class="vocab-ex"><strong>Example:</strong> ${item.example}</div>
      `;
      this.vocabGrid.appendChild(card);
    });
  }

  public openVocab(): void {
    this.vocabOpen = true;
    this.vocabOverlay.classList.add('visible');
  }

  public closeVocab(): void {
    this.vocabOpen = false;
    this.vocabOverlay.classList.remove('visible');
  }

  public toggleVocab(): void {
    if (this.vocabOpen) this.closeVocab();
    else this.openVocab();
  }

  public isVocabOpen(): boolean {
    return this.vocabOpen;
  }

  private updateControlCopy(): void {
    if (this.isCoarsePointer) {
      this.hudControls.innerHTML =
        '<span><span class="p1-tag">Touch Controls:</span> Tap floor to walk • Tap glowing station to open terminal</span>';
    }
  }

  private initCodeSlots(): void {
    this.hudCodes.innerHTML = '';
    STATIONS.forEach((st) => {
      const slot = document.createElement('div');
      slot.className = 'code-slot';
      slot.id = `code-slot-${st.id}`;
      slot.textContent = '?';
      slot.title = `Station ${st.id} Code`;
      this.hudCodes.appendChild(slot);
    });
  }

  public setMutedLabel(muted: boolean): void {
    this.btnMute.textContent = muted ? '🔇 MUTE' : '🔊 SFX';
  }

  public resetSelections(): void {
    this.s1Choices = {};
    this.s2Choices = {};
    this.s3Choices = {};
    this.s4Principle = '';
    this.s4Calc = '';
    this.s4Calc2 = '';
    this.s4Friction = '';
    this.s5Sequence = [];
    this.s5Choices = {};
    this.s6Choices = {};
    this.stationWrongAttempts = {};
    this.lockoutRemaining = 0;
    this.closeVocab();
  }

  public syncState(state: GameStateSnapshot): void {
    const playing = state.screen === 'playing';
    this.hudTop.classList.toggle('visible', playing);
    this.hudBottom.classList.toggle('visible', playing);
    this.missionGuideRow.classList.toggle('visible', playing);
    this.titleOverlay.classList.toggle('visible', state.screen === 'title');
    this.endOverlay.classList.toggle('visible', state.screen === 'victory' || state.screen === 'gameover');

    if (state.screen === 'victory' || state.screen === 'gameover') {
      this.terminalOverlay.classList.remove('visible');
      this.closeVocab();
      this.currentStationId = null;
      this.renderEndScreen(state);
    }

    // Timer formatting MM:SS
    const secs = Math.max(0, Math.ceil(state.timeRemainingSec));
    const mm = String(Math.floor(secs / 60)).padStart(2, '0');
    const ss = String(secs % 60).padStart(2, '0');
    this.hudTimer.textContent = `${mm}:${ss}`;
    this.hudTimer.classList.toggle('warning', secs <= 300 && secs > 60);
    this.hudTimer.classList.toggle('danger', secs <= 60);

    // Code slots
    const nextStationId = state.solvedStations.length + 1;
    STATIONS.forEach((st) => {
      const el = document.getElementById(`code-slot-${st.id}`);
      if (!el) return;
      const solved = state.solvedStations.includes(st.id);
      el.textContent = solved ? st.codeChar : '?';
      el.classList.toggle('unlocked', solved);
      el.classList.toggle('active-target', !solved && st.id === nextStationId);
    });

    this.hudProgress.textContent = `${state.solvedStations.length} / ${STATIONS.length}`;

    // Dynamic clear mission guide & direction indicator
    const nextCfg = STATIONS.find((s) => !state.solvedStations.includes(s.id));
    if (nextCfg) {
      this.hudStepTag.textContent = `STEP ${nextCfg.id} OF ${STATIONS.length}`;
      const atTarget =
        state.player.nearStationId === nextCfg.id || state.player2.nearStationId === nextCfg.id;
      const openPrompt = this.isCoarsePointer ? 'Tap the terminal to OPEN!' : 'Press [E] or [ENTER] to OPEN!';

      if (atTarget) {
        this.hudObjectiveText.textContent = `At Station ${nextCfg.id} (${nextCfg.shortName}) — ${openPrompt}`;
        this.hudDirPill.textContent = '▼ OPEN NOW';
      } else {
        const midX = (state.player.x + state.player2.x) * 0.5;
        const goRight = nextCfg.worldX >= midX;
        this.hudObjectiveText.textContent = `Go to Station ${nextCfg.id}: ${nextCfg.shortName}`;
        this.hudDirPill.textContent = goRight ? 'GO RIGHT →' : '← GO LEFT';
      }
    } else {
      this.hudStepTag.textContent = `${STATIONS.length} / ${STATIONS.length} ONLINE`;
      this.hudObjectiveText.textContent = `All ${STATIONS.length} Stations Online — Facility Power Restored!`;
      this.hudDirPill.textContent = '⚡ COMPLETE';
    }

    // Power fluctuation warning & active emergency alarm banner
    if (playing && state.fluctuationActive) {
      this.fluctuationBanner.textContent = '🚨 BLACKOUT FLUCTUATION — EMERGENCY ALARM & RED LIGHTS ACTIVE';
      this.fluctuationBanner.classList.add('visible', 'alarm-active');
      this.fluctuationBanner.classList.remove('warning-mode');
    } else if (playing && state.fluctuationWarning) {
      const warnSec = Math.max(1, Math.ceil(state.fluctuationWarningSec));
      this.fluctuationBanner.textContent = `⚠ POWER DIP IN ${warnSec}s — EMERGENCY LIGHTS STANDING BY`;
      this.fluctuationBanner.classList.add('visible', 'warning-mode');
      this.fluctuationBanner.classList.remove('alarm-active');
    } else {
      this.fluctuationBanner.classList.remove('visible', 'warning-mode', 'alarm-active');
    }
  }

  public tickLockout(dt: number): void {
    if (this.lockoutRemaining <= 0) return;
    this.lockoutRemaining = Math.max(0, this.lockoutRemaining - dt);
    const fill = document.getElementById('lockout-bar-fill');
    const secLabel = document.getElementById('lockout-sec-label');
    if (fill) {
      fill.style.width = `${(this.lockoutRemaining / this.lockoutTotal) * 100}%`;
    }
    if (secLabel) {
      secLabel.textContent = `${Math.ceil(this.lockoutRemaining)}s`;
    }
    if (this.lockoutRemaining <= 0) {
      const verifyBtn = document.getElementById('btn-verify') as HTMLButtonElement | null;
      if (verifyBtn) verifyBtn.disabled = false;
      if (secLabel) secLabel.textContent = 'Ready — Try Again!';
    }
  }

  public getLockoutRemaining(): number {
    return this.lockoutRemaining;
  }

  public openTerminal(stationId: number, solvedStations: number[], coopBoost: boolean): void {
    const cfg = STATIONS.find((s) => s.id === stationId);
    if (!cfg) return;

    this.currentStationId = stationId;
    this.terminalCard?.classList.remove('celebrate-surge');
    this.terminalOverlay.classList.add('visible');
    this.termFeedback.className = 'feedback-box';
    this.termFeedback.innerHTML = '';

    this.termBadge.innerHTML =
      cfg.solTag + (coopBoost ? '<span class="coop-boost-pill">⚡ CO-OP TEAM BOOST</span>' : '');
    this.termTitle.textContent = cfg.fullTitle;
    this.termSub.textContent = cfg.subtitle;

    // Already solved?
    if (solvedStations.includes(stationId)) {
      this.renderAlreadySolved(cfg);
      return;
    }

    // Locked because previous station not solved yet?
    if (stationId > 1 && !solvedStations.includes(stationId - 1)) {
      this.termBody.innerHTML = `
        <div class="blueprint-box" style="border-color: var(--amber);">
          <div style="font-size:21px;font-weight:700;color:#fbbf24;margin-bottom:8px;">
            🔒 TERMINAL LOCKED — SOLVE STATION ${stationId - 1} FIRST
          </div>
          <p style="font-size:18px;color:#e6f4ff;line-height:1.5;">
            Walk back to <strong>Station ${stationId - 1}</strong> and solve its energy challenge to unlock the security code for this console.
          </p>
        </div>
      `;
      this.termActions.innerHTML = '';
      return;
    }

    // Needs quick Access Code confirmation from previous station?
    if (cfg.requiredCode && !this.codeGateCleared.has(stationId)) {
      this.renderAccessCodeGate(cfg);
      return;
    }

    this.renderPuzzleBody(cfg);
  }

  public closeTerminal(): void {
    this.terminalOverlay.classList.remove('visible');
    this.terminalCard?.classList.remove('celebrate-surge');
    this.currentStationId = null;
    this.emit('closeTerminal');
  }

  private renderAlreadySolved(cfg: StationConfig): void {
    this.termBody.innerHTML = `
      <div class="blueprint-box" style="border-color: var(--emerald);">
        <div style="font-size:22px;font-weight:700;color:#6ee7b7;margin-bottom:8px;">
          ✓ STATION ${cfg.id} ONLINE — CIRCUIT ENERGIZED
        </div>
        <p style="font-size:18px;color:#d1fae5;line-height:1.5;">
          Override Code Character Recovered: <strong style="font-family:var(--font-mono);font-size:26px;color:#fff;margin-left:6px;">[ ${cfg.codeChar} ]</strong>
        </p>
      </div>
    `;
    this.termActions.innerHTML = '';
  }

  private renderAccessCodeGate(cfg: StationConfig): void {
    const options = getAccessCodeDistractors(cfg.requiredCode!);
    this.termBody.innerHTML = `
      <div class="direction-callout">
        DIRECTION: Look at the green <strong>Grid Code</strong> bar at the top of the screen and click the code unlocked at Station ${cfg.id - 1}.
      </div>
      <div class="blueprint-box">
        <div style="font-size:20px;font-weight:700;color:#67e8f9;margin-bottom:10px;">
          🔐 SECURITY OVERRIDE — ENTER STATION ${cfg.id - 1} CODE
        </div>
        <div class="options-grid" id="code-gate-grid"></div>
      </div>
    `;
    const grid = document.getElementById('code-gate-grid')!;
    options.forEach((ch) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-card';
      btn.style.fontFamily = 'var(--font-mono)';
      btn.style.fontSize = '28px';
      btn.textContent = ch;
      btn.addEventListener('click', () => {
        if (this.lockoutRemaining > 0) return;
        this.emit('playClick');
        if (ch === cfg.requiredCode) {
          this.codeGateCleared.add(cfg.id);
          this.emit('playMiniChime');
          this.termFeedback.className = 'feedback-box';
          this.renderPuzzleBody(cfg);
        } else {
          this.handleWrongAttempt(
            cfg.id,
            `Code "${ch}" did not match. Look up at the glowing green Grid Code slot for Station ${cfg.id - 1} and try again!`,
            `Check the top Grid Code bar — Station ${cfg.id - 1} unlocked code "${cfg.requiredCode}". Select "${cfg.requiredCode}" to open the terminal!`
          );
        }
      });
      grid.appendChild(btn);
    });
    this.termActions.innerHTML = '';
  }

  private renderPuzzleBody(cfg: StationConfig): void {
    this.termBody.innerHTML = '';
    this.termActions.innerHTML = '';

    if (cfg.id === 1) this.renderStation1();
    else if (cfg.id === 2) this.renderStation2();
    else if (cfg.id === 3) this.renderStation3();
    else if (cfg.id === 4) this.renderStation4();
    else if (cfg.id === 5) this.renderStation5();
    else if (cfg.id === 6) this.renderStation6();
  }

  private renderStation1(): void {
    const wrap = document.createElement('div');
    const dir = document.createElement('div');
    dir.className = 'direction-callout';
    dir.textContent = `DIRECTION: Choose Kinetic (KE = motion) or Potential (PE = stored) for all ${STATION_1_SCENARIOS.length} items, then click Verify & Unlock Code.`;
    wrap.appendChild(dir);

    STATION_1_SCENARIOS.forEach((sc) => {
      const row = document.createElement('div');
      row.className = 'scenario-row';
      row.innerHTML = `<div class="scenario-text"><strong>${sc.label}:</strong> ${sc.desc}</div>`;
      const group = document.createElement('div');
      group.className = 'choice-group';

      (['KE', 'PE'] as const).forEach((val) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-btn' + (this.s1Choices[sc.id] === val ? ' selected' : '');
        btn.textContent = val === 'KE' ? 'Kinetic (KE)' : 'Potential (PE)';
        btn.addEventListener('click', () => {
          this.emit('playClick');
          this.s1Choices[sc.id] = val;
          this.renderStation1();
        });
        group.appendChild(btn);
      });
      row.appendChild(group);
      wrap.appendChild(row);
    });
    this.termBody.innerHTML = '';
    this.termBody.appendChild(wrap);
    this.termActions.innerHTML = '';

    this.addVerifyButton(() => {
      const unanswered = STATION_1_SCENARIOS.some((s) => !this.s1Choices[s.id]);
      if (unanswered) {
        this.showInlineInfo(`Select Kinetic (KE) or Potential (PE) for all ${STATION_1_SCENARIOS.length} scenarios first.`);
        return;
      }
      const correctCount = STATION_1_SCENARIOS.filter((s) => this.s1Choices[s.id] === s.answer).length;
      if (correctCount === STATION_1_SCENARIOS.length) {
        this.completeStation(
          1,
          'Spot on! Potential Energy (PE) is stored due to height or tension (coaster at peak, compressed spring, stretched band), while Kinetic Energy (KE) is energy of motion (rolling cart, spinning wind fan).'
        );
      } else {
        const answerKey = STATION_1_SCENARIOS.map((s) => `${s.label} = ${s.answer}`).join(' • ');
        this.handleWrongAttempt(
          1,
          `You got ${correctCount} of ${STATION_1_SCENARIOS.length} right! Hint: Ask yourself — is the object actively MOVING (KE) or is energy STORED while held still (PE)? Open 📖 Vocab if you want a quick refresher.`,
          `<strong>Answer Guide:</strong> ${answerKey}.<br>Kinetic Energy (KE) = motion; Potential Energy (PE) = stored energy from height or stretching/compressing.`
        );
      }
    });
  }

  private renderStation2(): void {
    const wrap = document.createElement('div');
    const dir = document.createElement('div');
    dir.className = 'direction-callout';
    dir.textContent = `DIRECTION: Use the kinetic energy formula to solve all ${STATION_2_PROBLEMS.length} calculations (square velocity first!), then click Verify & Unlock Code.`;
    wrap.appendChild(dir);

    const formula = document.createElement('div');
    formula.className = 'formula-banner';
    formula.textContent = 'FORMULA:  KE = ½ × m × v²   (Joules)';
    wrap.appendChild(formula);

    STATION_2_PROBLEMS.forEach((prob, idx) => {
      const box = document.createElement('div');
      box.className = 'blueprint-box';
      box.innerHTML = `
        <div style="font-size:18px;color:#f0f9ff;margin-bottom:8px;line-height:1.4;">
          <strong>Calculation ${idx + 1}:</strong> ${prob.prompt}
        </div>
        <div style="font-family:var(--font-mono);font-size:16px;color:#67e8f9;margin-bottom:10px;">
          GIVEN: ${prob.given}
        </div>
      `;
      const grid = document.createElement('div');
      grid.className = 'options-grid';
      prob.options.forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'option-card' + (this.s2Choices[prob.id] === opt ? ' selected' : '');
        btn.textContent = opt;
        btn.addEventListener('click', () => {
          this.emit('playClick');
          this.s2Choices[prob.id] = opt;
          this.renderStation2();
        });
        grid.appendChild(btn);
      });
      box.appendChild(grid);
      wrap.appendChild(box);
    });

    this.termBody.innerHTML = '';
    this.termBody.appendChild(wrap);
    this.termActions.innerHTML = '';

    this.addVerifyButton(() => {
      const unanswered = STATION_2_PROBLEMS.some((p) => !this.s2Choices[p.id]);
      if (unanswered) {
        this.showInlineInfo(`Choose an answer for all ${STATION_2_PROBLEMS.length} kinetic energy problems first.`);
        return;
      }
      const wrongProbs = STATION_2_PROBLEMS.filter((p) => this.s2Choices[p.id] !== p.answer);
      const correctCount = STATION_2_PROBLEMS.length - wrongProbs.length;
      if (wrongProbs.length === 0) {
        this.completeStation(
          2,
          'Exact calculations! 18 J, 25 J, 12 J, and 4× when velocity doubles — squaring velocity (v²) has the biggest effect on kinetic energy!'
        );
      } else {
        const revealText = wrongProbs.map((p) => p.explanation).join('<br>');
        this.handleWrongAttempt(
          2,
          `You got ${correctCount} of ${STATION_2_PROBLEMS.length} right! Hint: Follow order of operations — square velocity (v × v) first, then multiply by ½ and mass. Check how squaring affects doubled speed!`,
          `<strong>Step-by-Step Answer Guide:</strong><br>${revealText}`
        );
      }
    });
  }

  private renderStation3(): void {
    const wrap = document.createElement('div');
    const dir = document.createElement('div');
    dir.className = 'direction-callout';
    dir.textContent = `DIRECTION: Pick the matching energy transformation (Input → Output) for all ${STATION_3_DEVICES.length} devices, then click Verify & Unlock Code.`;
    wrap.appendChild(dir);

    STATION_3_DEVICES.forEach((dev) => {
      const box = document.createElement('div');
      box.className = 'blueprint-box';
      box.innerHTML = `<div style="font-size:19px;font-weight:700;color:#67e8f9;margin-bottom:10px;">⚡ ${dev.device}</div>`;
      const group = document.createElement('div');
      group.className = 'choice-group';
      dev.options.forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-btn' + (this.s3Choices[dev.id] === opt ? ' selected' : '');
        btn.textContent = opt;
        btn.addEventListener('click', () => {
          this.emit('playClick');
          this.s3Choices[dev.id] = opt;
          this.renderStation3();
        });
        group.appendChild(btn);
      });
      box.appendChild(group);
      wrap.appendChild(box);
    });

    this.termBody.innerHTML = '';
    this.termBody.appendChild(wrap);

    this.addVerifyButton(() => {
      const unanswered = STATION_3_DEVICES.some((d) => !this.s3Choices[d.id]);
      if (unanswered) {
        this.showInlineInfo(`Select an energy transformation for all ${STATION_3_DEVICES.length} devices first.`);
        return;
      }
      const correctCount = STATION_3_DEVICES.filter((d) => this.s3Choices[d.id] === d.answer).length;
      if (correctCount === STATION_3_DEVICES.length) {
        this.completeStation(
          3,
          'All 5 circuits aligned! You traced radiant, electrical, thermal, chemical, and mechanical transformations like seasoned energy engineers.'
        );
      } else {
        const answerKey = STATION_3_DEVICES.map((d) => `${d.device}: ${d.answer}`).join('<br>');
        this.handleWrongAttempt(
          3,
          `You got ${correctCount} of ${STATION_3_DEVICES.length} right! Hint: Trace what energy form goes IN (light, electricity, fuel/battery chemical) and what useful output comes OUT (heat, motion, light, electricity).`,
          `<strong>Transformation Answer Guide:</strong><br>${answerKey}`
        );
      }
    });
  }

  private renderStation4(): void {
    const wrap = document.createElement('div');
    wrap.innerHTML = `
      <div class="direction-callout">
        DIRECTION: Answer all 4 parts (A–D) using the Law of Conservation of Energy (Total Energy = PE + KE), then click Verify &amp; Unlock Code.
      </div>
      <div class="energy-bars">
        <div class="ebar-col">
          <div class="ebar-fill" style="height:82px;background:linear-gradient(180deg,#22d3ee,#0284c7);"></div>
          <div class="ebar-label">Total: 100 J</div>
        </div>
        <div class="ebar-col">
          <div class="ebar-fill" style="height:30px;background:linear-gradient(180deg,#f59e0b,#d97706);"></div>
          <div class="ebar-label">PE: 35 J</div>
        </div>
        <div class="ebar-col">
          <div class="ebar-fill" style="height:52px;background:linear-gradient(180deg,#34d399,#059669);border:2px dashed #fff;"></div>
          <div class="ebar-label">KE: ? J</div>
        </div>
      </div>
    `;

    // Part A
    const boxA = document.createElement('div');
    boxA.className = 'blueprint-box';
    boxA.innerHTML = `<div style="font-size:18px;font-weight:700;color:#f0f9ff;margin-bottom:10px;line-height:1.4;">Part A: ${STATION_4_DATA.principleQuestion}</div>`;
    const listA = document.createElement('div');
    listA.style.display = 'flex';
    listA.style.flexDirection = 'column';
    listA.style.gap = '9px';
    STATION_4_DATA.principleOptions.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn' + (this.s4Principle === opt ? ' selected' : '');
      btn.style.textAlign = 'left';
      btn.textContent = opt;
      btn.addEventListener('click', () => {
        this.emit('playClick');
        this.s4Principle = opt;
        this.renderStation4();
      });
      listA.appendChild(btn);
    });
    boxA.appendChild(listA);
    wrap.appendChild(boxA);

    // Part B
    const boxB = document.createElement('div');
    boxB.className = 'blueprint-box';
    boxB.innerHTML = `<div style="font-size:18px;font-weight:700;color:#f0f9ff;margin-bottom:10px;line-height:1.4;">Part B: ${STATION_4_DATA.calcQuestion}</div>`;
    const gridB = document.createElement('div');
    gridB.className = 'options-grid';
    STATION_4_DATA.calcOptions.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-card' + (this.s4Calc === opt ? ' selected' : '');
      btn.textContent = opt;
      btn.addEventListener('click', () => {
        this.emit('playClick');
        this.s4Calc = opt;
        this.renderStation4();
      });
      gridB.appendChild(btn);
    });
    boxB.appendChild(gridB);
    wrap.appendChild(boxB);

    // Part C
    const boxC = document.createElement('div');
    boxC.className = 'blueprint-box';
    boxC.innerHTML = `<div style="font-size:18px;font-weight:700;color:#f0f9ff;margin-bottom:10px;line-height:1.4;">Part C: ${STATION_4_DATA.calc2Question}</div>`;
    const gridC = document.createElement('div');
    gridC.className = 'options-grid';
    STATION_4_DATA.calc2Options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-card' + (this.s4Calc2 === opt ? ' selected' : '');
      btn.textContent = opt;
      btn.addEventListener('click', () => {
        this.emit('playClick');
        this.s4Calc2 = opt;
        this.renderStation4();
      });
      gridC.appendChild(btn);
    });
    boxC.appendChild(gridC);
    wrap.appendChild(boxC);

    // Part D
    const boxD = document.createElement('div');
    boxD.className = 'blueprint-box';
    boxD.innerHTML = `<div style="font-size:18px;font-weight:700;color:#f0f9ff;margin-bottom:10px;line-height:1.4;">Part D: ${STATION_4_DATA.frictionQuestion}</div>`;
    const listD = document.createElement('div');
    listD.style.display = 'flex';
    listD.style.flexDirection = 'column';
    listD.style.gap = '9px';
    STATION_4_DATA.frictionOptions.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn' + (this.s4Friction === opt ? ' selected' : '');
      btn.style.textAlign = 'left';
      btn.textContent = opt;
      btn.addEventListener('click', () => {
        this.emit('playClick');
        this.s4Friction = opt;
        this.renderStation4();
      });
      listD.appendChild(btn);
    });
    boxD.appendChild(listD);
    wrap.appendChild(boxD);

    this.termBody.innerHTML = '';
    this.termBody.appendChild(wrap);
    this.termActions.innerHTML = '';

    this.addVerifyButton(() => {
      if (!this.s4Principle || !this.s4Calc || !this.s4Calc2 || !this.s4Friction) {
        this.showInlineInfo('Complete all 4 parts (A, B, C, and D) before verifying.');
        return;
      }
      const checks = [
        this.s4Principle === STATION_4_DATA.principleAnswer,
        this.s4Calc === STATION_4_DATA.calcAnswer,
        this.s4Calc2 === STATION_4_DATA.calc2Answer,
        this.s4Friction === STATION_4_DATA.frictionAnswer,
      ];
      const correctCount = checks.filter(Boolean).length;
      if (correctCount === 4) {
        this.completeStation(
          4,
          'Law of Conservation of Energy verified! Total Energy = PE + KE stays 100 J (35 J + 65 J and 80 J + 20 J), and friction converts mechanical energy into thermal and sound energy—never destroying it!'
        );
      } else {
        this.handleWrongAttempt(
          4,
          `You got ${correctCount} of 4 right! Hint: Energy is NEVER created or destroyed. Check that PE + KE = 100 J in Parts B & C, and think about what energy form friction produces in Part D.`,
          `<strong>Conservation Answer Guide:</strong><br>Part A: PE converts to KE while total energy stays constant.<br>Part B: 100 J − 35 J = <strong>65 J</strong>.<br>Part C: 100 J − 20 J = <strong>80 J</strong>.<br>Part D: Mechanical energy transforms into <strong>thermal (heat) and sound energy</strong>.`
        );
      }
    });
  }

  private renderStation5(): void {
    const wrap = document.createElement('div');
    const dir = document.createElement('div');
    dir.className = 'direction-callout';
    dir.textContent =
      'DIRECTION: Order the 4 power plant stages (STEP 1 → STEP 4), then answer the 2 Energy Transfer questions below and click Route Facility Power.';
    wrap.appendChild(dir);

    // Part A: Sequence slots 1 -> 4
    const seqHeader = document.createElement('div');
    seqHeader.style.cssText = 'font-size:18px;font-weight:700;color:#67e8f9;margin-bottom:8px;';
    seqHeader.textContent = 'Part A: Facility Power Transfer Chain';
    wrap.appendChild(seqHeader);

    const slots = document.createElement('div');
    slots.className = 'sequence-slots';
    for (let i = 0; i < 4; i++) {
      const nodeId = this.s5Sequence[i];
      const node = STATION_5_NODES.find((n) => n.id === nodeId);
      const slot = document.createElement('div');
      slot.className = 'seq-slot' + (node ? ' filled' : '');
      slot.innerHTML = node
        ? `<div style="font-size:13px;color:#67e8f9;font-family:var(--font-mono);">STEP ${i + 1}</div><div style="font-size:17px;">${node.title.replace(/^\d+\.\s*/, '')}</div>`
        : `<div style="font-size:13px;font-family:var(--font-mono);">STEP ${i + 1}</div><div style="font-size:15px;">[ Empty ]</div>`;
      slots.appendChild(slot);
    }
    wrap.appendChild(slots);

    const grid = document.createElement('div');
    grid.className = 'options-grid';
    grid.style.marginBottom = '16px';
    STATION_5_DISPLAY_ORDER.forEach((nodeId) => {
      const node = STATION_5_NODES.find((n) => n.id === nodeId)!;
      const alreadyPicked = this.s5Sequence.includes(nodeId);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-card' + (alreadyPicked ? ' selected' : '');
      btn.disabled = alreadyPicked;
      btn.innerHTML = `<div style="font-size:18px;">${node.title.replace(/^\d+\.\s*/, '')}</div><div style="font-size:14px;font-weight:400;color:#cbe2f2;margin-top:5px;line-height:1.3;">${node.role}</div>`;
      btn.addEventListener('click', () => {
        if (alreadyPicked) return;
        this.emit('playClick');
        this.s5Sequence.push(nodeId);
        this.renderStation5();
      });
      grid.appendChild(btn);
    });
    wrap.appendChild(grid);

    // Parts B & C: Thermal & Radiant Energy Transfer Questions
    STATION_5_TRANSFER_QUESTIONS.forEach((q, idx) => {
      const box = document.createElement('div');
      box.className = 'blueprint-box';
      const partLabel = idx === 0 ? 'Part B' : 'Part C';
      box.innerHTML = `<div style="font-size:18px;font-weight:700;color:#f0f9ff;margin-bottom:10px;line-height:1.4;">${partLabel}: ${q.prompt}</div>`;
      const group = document.createElement('div');
      group.className = 'choice-group';
      q.options.forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-btn' + (this.s5Choices[q.id] === opt ? ' selected' : '');
        btn.textContent = opt;
        btn.addEventListener('click', () => {
          this.emit('playClick');
          this.s5Choices[q.id] = opt;
          this.renderStation5();
        });
        group.appendChild(btn);
      });
      box.appendChild(group);
      wrap.appendChild(box);
    });

    this.termBody.innerHTML = '';
    this.termBody.appendChild(wrap);

    this.termActions.innerHTML = '';
    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'action-btn secondary';
    resetBtn.textContent = '↺ Reset Order';
    resetBtn.addEventListener('click', () => {
      this.emit('playClick');
      this.s5Sequence = [];
      this.renderStation5();
    });
    this.termActions.appendChild(resetBtn);

    this.addVerifyButton(() => {
      const unansweredQ = STATION_5_TRANSFER_QUESTIONS.some((q) => !this.s5Choices[q.id]);
      if (this.s5Sequence.length < 4 || unansweredQ) {
        this.showInlineInfo('Select all 4 power plant stages AND answer both Part B and Part C before routing power.');
        return;
      }
      const seqRight = STATION_5_CORRECT_ORDER.every((id, idx) => this.s5Sequence[idx] === id);
      const qRightCount = STATION_5_TRANSFER_QUESTIONS.filter((q) => this.s5Choices[q.id] === q.answer).length;
      const totalRight = (seqRight ? 1 : 0) + qRightCount;

      if (seqRight && qRightCount === STATION_5_TRANSFER_QUESTIONS.length) {
        this.completeStation(
          5,
          'POWER CHAIN ROUTED! Steam Turbine → Generator → Transformer → Facility Grid, plus Conduction (direct contact) and Radiation (waves through empty space)!'
        );
      } else {
        if (!seqRight) {
          this.s5Sequence = [];
          this.renderStation5();
        }
        this.handleWrongAttempt(
          5,
          `You got ${totalRight} of 3 sections right! Hint: ${!seqRight ? 'Start the chain where pressurized steam first spins blades, and end at the lab grid. ' : ''}Think about direct contact vs. waves traveling through empty space!`,
          `<strong>Energy Transfer Answer Guide:</strong><br>Part A Order: <strong>Steam Turbine → Generator → Transformer → Facility Grid</strong>.<br>Part B: <strong>Conduction (direct contact)</strong>.<br>Part C: <strong>Radiation</strong> (electromagnetic waves through empty space).`
        );
      }
    }, 'Verify & Unlock Code');
  }

  private renderStation6(): void {
    const wrap = document.createElement('div');
    const dir = document.createElement('div');
    dir.className = 'direction-callout';
    dir.textContent = `DIRECTION: Complete all ${STATION_6_MINI_QUIZ.length} mini-quiz questions on thermal energy transfers (conduction, convection, radiation) and energy transformations, then click Activate Master Power Core!`;
    wrap.appendChild(dir);

    STATION_6_MINI_QUIZ.forEach((q, idx) => {
      const box = document.createElement('div');
      box.className = 'blueprint-box';
      box.innerHTML = `<div style="font-size:18px;font-weight:700;color:#f0f9ff;margin-bottom:10px;line-height:1.4;">Question ${idx + 1}: ${q.prompt}</div>`;
      const group = document.createElement('div');
      group.className = 'choice-group';
      q.options.forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-btn' + (this.s6Choices[q.id] === opt ? ' selected' : '');
        btn.textContent = opt;
        btn.addEventListener('click', () => {
          this.emit('playClick');
          this.s6Choices[q.id] = opt;
          this.renderStation6();
        });
        group.appendChild(btn);
      });
      box.appendChild(group);
      wrap.appendChild(box);
    });

    this.termBody.innerHTML = '';
    this.termBody.appendChild(wrap);
    this.termActions.innerHTML = '';

    this.addVerifyButton(() => {
      const unanswered = STATION_6_MINI_QUIZ.some((q) => !this.s6Choices[q.id]);
      if (unanswered) {
        this.showInlineInfo(`Answer all ${STATION_6_MINI_QUIZ.length} mini-quiz questions first.`);
        return;
      }
      const wrongQs = STATION_6_MINI_QUIZ.filter((q) => this.s6Choices[q.id] !== q.answer);
      const correctCount = STATION_6_MINI_QUIZ.length - wrongQs.length;
      if (wrongQs.length === 0) {
        this.completeStation(
          6,
          'MASTER CORE IGNITED! You nailed conduction (direct contact), convection (circulating fluids), radiation (electromagnetic waves), and hydroelectric energy transformations!'
        );
      } else {
        const revealText = wrongQs.map((q) => q.explanation).join('<br>');
        this.handleWrongAttempt(
          6,
          `You got ${correctCount} of ${STATION_6_MINI_QUIZ.length} right! Hint: Conduction = direct touch, Convection = rising/sinking fluid currents, Radiation = waves across space. Check 📖 Vocab if needed!`,
          `<strong>Thermal &amp; Transformation Answer Guide:</strong><br>${revealText}`
        );
      }
    }, '⚡ Activate Master Power Core');
  }

  private addVerifyButton(onClick: () => void, label = 'Verify & Unlock Code'): void {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'btn-verify';
    btn.className = 'action-btn verify';
    btn.textContent = label;
    btn.disabled = this.lockoutRemaining > 0;
    btn.addEventListener('click', () => {
      if (this.lockoutRemaining > 0) return;
      this.emit('playClick');
      onClick();
    });
    this.termActions.appendChild(btn);
  }

  private showInlineInfo(msg: string): void {
    this.termFeedback.className = 'feedback-box visible warn';
    this.termFeedback.innerHTML = `<strong>Incomplete Entry:</strong> ${msg}`;
    this.termFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  /**
   * Enforces at least 2 wrong attempts before revealing answers/explanations:
   * - Attempt 1: Encouraging nudge/hint WITHOUT giving away the correct answer.
   * - Attempt 2+: Reveals the full educational explanation/answer guide so students can learn and proceed.
   */
  private handleWrongAttempt(stationId: number, firstAttemptHint: string, revealAnswerHtml: string): void {
    const attempts = (this.stationWrongAttempts[stationId] ?? 0) + 1;
    this.stationWrongAttempts[stationId] = attempts;

    const lockoutSec = attempts === 1 ? 2.5 : 4;
    this.lockoutTotal = lockoutSec;
    this.lockoutRemaining = lockoutSec;
    const verifyBtn = document.getElementById('btn-verify') as HTMLButtonElement | null;
    if (verifyBtn) verifyBtn.disabled = true;

    if (attempts < 2) {
      this.termFeedback.className = 'feedback-box visible warn';
      this.termFeedback.innerHTML = `
        <div style="font-size:19px;"><strong>⚠ NOT QUITE! TRY AGAIN — 1 ATTEMPT LEFT BEFORE ANSWER GUIDE (<span id="lockout-sec-label">${Math.ceil(lockoutSec)}s</span>)</strong></div>
        <div style="margin-top:6px;">${firstAttemptHint}</div>
        <div class="lockout-bar-track"><div id="lockout-bar-fill" class="lockout-bar-fill"></div></div>
      `;
    } else {
      this.termFeedback.className = 'feedback-box visible error';
      this.termFeedback.innerHTML = `
        <div style="font-size:19px;"><strong>🔬 SYSTEM BACKUP GUIDE UNLOCKED (Attempt ${attempts} • <span id="lockout-sec-label">${Math.ceil(lockoutSec)}s</span>)</strong></div>
        <div style="margin-top:6px;">${revealAnswerHtml}</div>
        <div style="margin-top:8px;font-size:15px;color:#fde68a;">Select the verified answers above and click Verify to energize this station!</div>
        <div class="lockout-bar-track"><div id="lockout-bar-fill" class="lockout-bar-fill"></div></div>
      `;
    }
    this.termFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    this.emit('wrongAttempt', stationId);
  }

  private launchConfettiBurst(): void {
    const colors = ['#34d399', '#22d3ee', '#fde047', '#fb7185', '#a78bfa', '#38bdf8', '#ffffff'];
    const cx = window.innerWidth * 0.5;
    const cy = window.innerHeight * 0.42;

    for (let i = 0; i < 42; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      const angle = (Math.PI * 2 * i) / 42 + (Math.random() - 0.5) * 0.35;
      const dist = 120 + Math.random() * 280;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist + 110;
      const rot = (Math.random() > 0.5 ? 1 : -1) * (240 + Math.random() * 480);
      const dur = 0.9 + Math.random() * 0.7;
      const size = 7 + Math.random() * 8;

      piece.style.left = `${cx}px`;
      piece.style.top = `${cy}px`;
      piece.style.width = `${size}px`;
      piece.style.height = `${i % 3 === 0 ? size * 0.55 : size}px`;
      piece.style.borderRadius = i % 4 === 0 ? '50%' : '2px';
      piece.style.background = colors[i % colors.length];
      piece.style.boxShadow = `0 0 8px ${colors[i % colors.length]}`;
      piece.style.setProperty('--dx', `${dx.toFixed(1)}px`);
      piece.style.setProperty('--dy', `${dy.toFixed(1)}px`);
      piece.style.setProperty('--rot', `${rot.toFixed(0)}deg`);
      piece.style.setProperty('--dur', `${dur.toFixed(2)}s`);

      this.confettiLayer.appendChild(piece);
      window.setTimeout(() => piece.remove(), dur * 1000 + 80);
    }
  }

  private completeStation(stationId: number, explanation: string): void {
    const cfg = STATIONS.find((s) => s.id === stationId)!;
    const callout = CELEBRATION_CALLOUTS[(stationId - 1) % CELEBRATION_CALLOUTS.length];
    delete this.stationWrongAttempts[stationId];

    // Trigger bright neon surge pulse + confetti burst!
    this.terminalCard?.classList.remove('celebrate-surge');
    void this.terminalCard?.offsetWidth;
    this.terminalCard?.classList.add('celebrate-surge');
    this.launchConfettiBurst();

    this.termFeedback.className = 'feedback-box visible success';
    this.termFeedback.innerHTML = `
      <div class="celebration-banner">${callout}</div>
      <div style="font-size:20px;"><strong>✓ STATION ${stationId} VERIFIED — CODE UNLOCKED: [ ${cfg.codeChar} ]</strong></div>
      <div style="margin-top:6px;">${explanation}</div>
    `;
    this.termActions.innerHTML = '';

    const contBtn = document.createElement('button');
    contBtn.type = 'button';
    contBtn.className = 'action-btn verify';
    contBtn.textContent =
      stationId < STATIONS.length ? `Proceed to Station ${stationId + 1} →` : 'Activate Master Power Core ⚡';
    contBtn.addEventListener('click', () => {
      this.emit('playClick');
      this.closeTerminal();
    });
    this.termActions.appendChild(contBtn);
    this.termFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    this.emit('stationSolved', stationId);
  }

  private renderEndScreen(state: GameStateSnapshot): void {
    const won = state.screen === 'victory';
    this.endBadge.textContent = won ? 'GRID RESTORED • VA SOL PS.5A–C MASTERED' : 'LOCKDOWN TIMER EXPIRED';
    this.endTitle.textContent = won ? 'FACILITY POWER RESTORED!' : 'POWER GRID OFFLINE';
    this.endDesc.textContent = won
      ? `Incredible scientific teamwork! Both researchers mastered kinetic & potential energy, calculations, transformations, conservation, and thermal transfers across all ${STATIONS.length} stations to bring the Energy Research Center back online.`
      : `Time ran out before all ${STATIONS.length} science stations were restored. Review your energy principles and try again!`;

    const secs = Math.max(0, Math.ceil(state.timeRemainingSec));
    const mm = String(Math.floor(secs / 60)).padStart(2, '0');
    const ss = String(secs % 60).padStart(2, '0');
    this.statTime.textContent = `${mm}:${ss}`;

    const acc =
      state.totalAttempts > 0 ? Math.round((state.correctAttempts / state.totalAttempts) * 100) : 100;
    this.statAccuracy.textContent = `${acc}%`;
    this.statCode.textContent = STATIONS.map((s) =>
      state.solvedStations.includes(s.id) ? s.codeChar : '?'
    ).join('-');
  }
}
