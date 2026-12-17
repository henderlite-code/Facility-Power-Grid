import Phaser from 'phaser';
import { AudioManager } from '../audio';
import { platform } from '../platform';
import { CELEBRATION_CALLOUTS, STATIONS } from '../puzzles';
import { GameStateSnapshot, ScreenState } from '../types';
import { UIController } from '../ui';

const WORLD_WIDTH = 3960;
const CORE_X = 3720;
const BASE_HEIGHT = 720;
const FLOOR_Y = 602;
const MOVE_SPEED = 310;
const INTERACT_RADIUS = 145;
const TOTAL_TIME_SEC = 30 * 60; // 30:00 countdown
const PLAYER_BASE_SCALE = 0.68;

// Fairer power fluctuation timings
const FLUCTUATION_FIRST_INTERVAL = 32; // seconds before first warning
const FLUCTUATION_MIN_INTERVAL = 35;
const FLUCTUATION_MAX_INTERVAL = 45;
const FLUCTUATION_WARNING_SEC = 4.0;
const FLUCTUATION_DURATION_SEC = 2.8;

interface StationVisual {
  id: number;
  x: number;
  sprite: Phaser.GameObjects.Sprite;
  labelBg: Phaser.GameObjects.Rectangle;
  labelText: Phaser.GameObjects.Text;
  promptBg: Phaser.GameObjects.Rectangle;
  promptText: Phaser.GameObjects.Text;
  glowCircle: Phaser.GameObjects.Arc;
}

interface EnergyParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  radius: number;
  color: number;
  kind: 'spark' | 'mote' | 'ring' | 'dust' | 'confetti';
  rot?: number;
  vrot?: number;
}

export class LabScene extends Phaser.Scene {
  private audio!: AudioManager;
  private ui!: UIController;

  // World display objects
  private bgTile!: Phaser.GameObjects.TileSprite;
  private floorTile!: Phaser.GameObjects.TileSprite;
  private circuitGraphics!: Phaser.GameObjects.Graphics;
  private terminalFxGraphics!: Phaser.GameObjects.Graphics;
  private fxGraphics!: Phaser.GameObjects.Graphics;
  private fluctuationOverlay!: Phaser.GameObjects.Graphics;
  private powerCore!: Phaser.GameObjects.Image;
  private coreGlow!: Phaser.GameObjects.Arc;
  private coreLabel!: Phaser.GameObjects.Text;
  private coreSubLabel!: Phaser.GameObjects.Text;

  // Directional beacon & off-screen arrow
  private beaconContainer!: Phaser.GameObjects.Container;
  private beaconText!: Phaser.GameObjects.Text;
  private beaconBeam!: Phaser.GameObjects.Rectangle;
  private edgePointerContainer!: Phaser.GameObjects.Container;
  private edgePointerBg!: Phaser.GameObjects.Rectangle;
  private edgePointerText!: Phaser.GameObjects.Text;

  // Players
  private p1!: Phaser.GameObjects.Sprite;
  private p2!: Phaser.GameObjects.Sprite;
  private p1Tag!: Phaser.GameObjects.Text;
  private p2Tag!: Phaser.GameObjects.Text;
  private p1Facing: 'left' | 'right' = 'right';
  private p2Facing: 'left' | 'right' = 'right';
  private p1TargetX: number | null = null;
  private p1AutoOpenStation: number | null = null;
  private p1WalkPhase = 0;
  private p2WalkPhase = 0;
  private p1Moving = false;
  private p2Moving = false;
  private celebrateTimer = 0;
  private stepCooldown = 0;
  private dustCooldown = 0;

  // Stations & particles
  private stationVisuals: StationVisual[] = [];
  private particles: EnergyParticle[] = [];
  private ambientSpawnTimer = 0;

  // Input keys
  private keys!: {
    w: Phaser.Input.Keyboard.Key;
    a: Phaser.Input.Keyboard.Key;
    s: Phaser.Input.Keyboard.Key;
    d: Phaser.Input.Keyboard.Key;
    e: Phaser.Input.Keyboard.Key;
    space: Phaser.Input.Keyboard.Key;
    left: Phaser.Input.Keyboard.Key;
    right: Phaser.Input.Keyboard.Key;
    up: Phaser.Input.Keyboard.Key;
    down: Phaser.Input.Keyboard.Key;
    enter: Phaser.Input.Keyboard.Key;
    shift: Phaser.Input.Keyboard.Key;
  };
  private prevGamepadInteract = [false, false];
  private isCoarsePointer = false;

  // Game state
  private screen: ScreenState = 'title';
  private timeRemainingSec = TOTAL_TIME_SEC;
  private solvedStations: number[] = [];
  private activeStationId: number | null = null;
  private totalAttempts = 0;
  private correctAttempts = 0;
  private paused = false;

  // Power fluctuation state
  private fluctuationTimer = FLUCTUATION_FIRST_INTERVAL;
  private fluctuationWarning = false;
  private fluctuationWarningSec = 0;
  private fluctuationActive = false;
  private fluctuationRemaining = 0;
  private animClock = 0;

  private boundResizeHandler: (() => void) | null = null;

  constructor() {
    super({ key: 'LabScene' });
  }

  public bindServices(audio: AudioManager, ui: UIController): void {
    this.audio = audio;
    this.ui = ui;
  }

  public preload(): void {
    this.load.image('lab_bg', 'assets/backgrounds/lab_bg.png');
    this.load.image('lab_floor', 'assets/backgrounds/lab_floor_deck.png');
    this.load.image('p1_idle', 'assets/sprites/p1_researcher.png');
    this.load.image('p2_idle', 'assets/sprites/p2_researcher.png');
    this.load.image('power_core', 'assets/sprites/power_core.png');

    this.load.spritesheet('station_terminal', 'assets/sprites/station_terminal_2x1.png', {
      frameWidth: 256,
      frameHeight: 256,
    });
    this.load.spritesheet('p1_walk', 'assets/sprites/p1_walk_8x4.png', {
      frameWidth: 256,
      frameHeight: 256,
    });
    this.load.spritesheet('p2_walk', 'assets/sprites/p2_walk_8x4.png', {
      frameWidth: 256,
      frameHeight: 256,
    });
  }

  public create(): void {
    // Reset per-run flags for singleton scene safety
    this.stationVisuals = [];
    this.particles = [];
    this.p1TargetX = null;
    this.p1AutoOpenStation = null;
    this.p1Facing = 'right';
    this.p2Facing = 'right';
    this.p1Moving = false;
    this.p2Moving = false;
    this.celebrateTimer = 0;
    this.paused = false;
    this.isCoarsePointer = !!window.matchMedia?.('(pointer: coarse)').matches;

    this.createAnimations();
    this.buildWorld();
    this.buildPlayers();
    this.buildDirectionalGuides();
    this.setupInputs();
    this.setupCameraAndLayout();
    this.registerGameHandle();

    // Seed ambient floating energy particles across the lab
    for (let i = 0; i < 38; i++) {
      this.spawnAmbientMote(Phaser.Math.Between(60, WORLD_WIDTH - 80), Phaser.Math.Between(140, FLOOR_Y - 20));
    }

    // Sync initial UI state
    this.ui.syncState(this.getStateSnapshot());
    platform.hideTouchGamepad();

    this.events.once('shutdown', () => {
      if (this.boundResizeHandler) {
        this.scale.off('resize', this.boundResizeHandler);
        this.boundResizeHandler = null;
      }
    });
  }

  private createAnimations(): void {
    if (!this.anims.exists('p1_walk_anim')) {
      this.anims.create({
        key: 'p1_walk_anim',
        frames: this.anims.generateFrameNumbers('p1_walk', { start: 0, end: 23 }),
        frameRate: 13,
        repeat: -1,
      });
    }
    if (!this.anims.exists('p2_walk_anim')) {
      this.anims.create({
        key: 'p2_walk_anim',
        frames: this.anims.generateFrameNumbers('p2_walk', { start: 0, end: 23 }),
        frameRate: 13,
        repeat: -1,
      });
    }
  }

  private buildWorld(): void {
    // Background wall tiled seamlessly
    this.bgTile = this.add
      .tileSprite(0, 0, WORLD_WIDTH, 550, 'lab_bg')
      .setOrigin(0, 0)
      .setTileScale(0.54, 0.54)
      .setDepth(0);

    // Metallic floor deck tiled seamlessly
    this.floorTile = this.add
      .tileSprite(0, 520, WORLD_WIDTH, 240, 'lab_floor')
      .setOrigin(0, 0)
      .setTileScale(0.48, 0.48)
      .setDepth(1);

    // Neon circuit wires layer
    this.circuitGraphics = this.add.graphics().setDepth(3);

    // Vertical light beam for the next active station
    this.beaconBeam = this.add
      .rectangle(STATIONS[0].worldX, FLOOR_Y - 190, 118, 380, 0x22d3ee, 0.08)
      .setDepth(3.5);

    // Animated terminal monitor overlays
    this.terminalFxGraphics = this.add.graphics().setDepth(6);

    // 5 Science Stations
    STATIONS.forEach((st) => {
      const glow = this.add
        .circle(st.worldX, FLOOR_Y - 88, 108, 0x22d3ee, 0.12)
        .setDepth(4);

      const sprite = this.add
        .sprite(st.worldX, FLOOR_Y + 4, 'station_terminal', 0)
        .setOrigin(0.5, 1)
        .setScale(0.76)
        .setDepth(5)
        .setInteractive({ useHandCursor: true });

      sprite.on('pointerdown', () => {
        if (this.screen !== 'playing' || this.activeStationId !== null) return;
        const dist = Math.abs(this.p1.x - st.worldX);
        if (dist <= INTERACT_RADIUS) {
          this.openStation(st.id);
        } else {
          this.p1TargetX = st.worldX;
          this.p1AutoOpenStation = st.id;
        }
      });

      const labelBg = this.add
        .rectangle(st.worldX, FLOOR_Y - 284, 306, 46, 0x061222, 0.94)
        .setStrokeStyle(2.5, 0x22d3ee, 0.8)
        .setDepth(7);

      const labelText = this.add
        .text(st.worldX, FLOOR_Y - 284, `ST-0${st.id}: ${st.shortName}`, {
          fontFamily: '"Chakra Petch", sans-serif',
          fontSize: '22px',
          fontStyle: 'bold',
          color: '#f0f9ff',
          shadow: { offsetX: 0, offsetY: 2, color: '#000000', blur: 4, fill: true },
        })
        .setOrigin(0.5)
        .setDepth(8);

      const promptBg = this.add
        .rectangle(st.worldX, FLOOR_Y - 230, 324, 38, 0x051a2e, 0.96)
        .setStrokeStyle(2, 0x34d399, 0.95)
        .setDepth(14)
        .setVisible(false);

      const promptText = this.add
        .text(st.worldX, FLOOR_Y - 230, '▶ [E] / [ENTER] OPEN TERMINAL', {
          fontFamily: '"Space Mono", monospace',
          fontSize: '17px',
          fontStyle: 'bold',
          color: '#ecfdf5',
          shadow: { offsetX: 0, offsetY: 2, color: '#000000', blur: 4, fill: true },
        })
        .setOrigin(0.5)
        .setDepth(15)
        .setVisible(false);

      this.stationVisuals.push({
        id: st.id,
        x: st.worldX,
        sprite,
        labelBg,
        labelText,
        promptBg,
        promptText,
        glowCircle: glow,
      });
    });

    // Master Power Core at far right
    this.coreGlow = this.add.circle(CORE_X, FLOOR_Y - 140, 165, 0x22d3ee, 0.14).setDepth(4);
    this.powerCore = this.add
      .image(CORE_X, FLOOR_Y + 8, 'power_core')
      .setOrigin(0.5, 1)
      .setScale(0.76)
      .setDepth(5);
    this.coreLabel = this.add
      .text(CORE_X, FLOOR_Y - 322, 'MASTER POWER CORE', {
        fontFamily: '"Chakra Petch", sans-serif',
        fontSize: '24px',
        fontStyle: 'bold',
        color: '#67e8f9',
        backgroundColor: 'rgba(6, 18, 34, 0.94)',
        padding: { x: 14, y: 6 },
      })
      .setOrigin(0.5)
      .setDepth(8);

    this.coreSubLabel = this.add
      .text(CORE_X, FLOOR_Y - 284, `0 / ${STATIONS.length} STATIONS ONLINE`, {
        fontFamily: '"Space Mono", monospace',
        fontSize: '16px',
        fontStyle: 'bold',
        color: '#fde68a',
        backgroundColor: 'rgba(6, 18, 34, 0.9)',
        padding: { x: 10, y: 4 },
      })
      .setOrigin(0.5)
      .setDepth(8);

    // Energy particles & celebratory bursts layer
    this.fxGraphics = this.add.graphics().setDepth(16);

    // Power fluctuation ambient overlay (below HTML UI modals)
    this.fluctuationOverlay = this.add.graphics().setDepth(20);
  }

  private buildPlayers(): void {
    this.p1 = this.add
      .sprite(240, FLOOR_Y + 6, 'p1_idle')
      .setOrigin(0.5, 1)
      .setScale(PLAYER_BASE_SCALE)
      .setDepth(10);

    this.p2 = this.add
      .sprite(330, FLOOR_Y + 6, 'p2_idle')
      .setOrigin(0.5, 1)
      .setScale(PLAYER_BASE_SCALE)
      .setDepth(11);

    this.p1Tag = this.add
      .text(this.p1.x, this.p1.y - 196, 'P1 NOVA', {
        fontFamily: '"Chakra Petch", sans-serif',
        fontSize: '19px',
        fontStyle: 'bold',
        color: '#38bdf8',
        backgroundColor: 'rgba(6, 18, 34, 0.92)',
        padding: { x: 10, y: 4 },
        shadow: { offsetX: 0, offsetY: 2, color: '#000000', blur: 4, fill: true },
      })
      .setOrigin(0.5)
      .setDepth(15);

    this.p2Tag = this.add
      .text(this.p2.x, this.p2.y - 196, 'P2 VOLT', {
        fontFamily: '"Chakra Petch", sans-serif',
        fontSize: '19px',
        fontStyle: 'bold',
        color: '#fbbf24',
        backgroundColor: 'rgba(6, 18, 34, 0.92)',
        padding: { x: 10, y: 4 },
        shadow: { offsetX: 0, offsetY: 2, color: '#000000', blur: 4, fill: true },
      })
      .setOrigin(0.5)
      .setDepth(15);
  }

  private buildDirectionalGuides(): void {
    // Bouncing beacon above the next active station
    const bg = this.add
      .rectangle(0, 0, 210, 38, 0x052e2b, 0.95)
      .setStrokeStyle(2.5, 0x34d399, 1);
    const arrow = this.add.triangle(0, 26, -12, -8, 12, -8, 0, 10, 0x34d399, 1);
    this.beaconText = this.add
      .text(0, 0, '▼ NEXT STATION', {
        fontFamily: '"Chakra Petch", sans-serif',
        fontSize: '18px',
        fontStyle: 'bold',
        color: '#a7f3d0',
      })
      .setOrigin(0.5);

    this.beaconContainer = this.add
      .container(STATIONS[0].worldX, FLOOR_Y - 344, [bg, arrow, this.beaconText])
      .setDepth(17)
      .setVisible(false);

    // Off-screen directional pointer anchored to viewport edge
    this.edgePointerBg = this.add
      .rectangle(0, 0, 220, 46, 0x062038, 0.95)
      .setStrokeStyle(2.5, 0x22d3ee, 1);
    this.edgePointerText = this.add
      .text(0, 0, 'NEXT: ST-01 →', {
        fontFamily: '"Chakra Petch", sans-serif',
        fontSize: '20px',
        fontStyle: 'bold',
        color: '#e0f7ff',
      })
      .setOrigin(0.5);

    this.edgePointerContainer = this.add
      .container(200, 360, [this.edgePointerBg, this.edgePointerText])
      .setDepth(19)
      .setVisible(false);
    this.edgePointerContainer.setScrollFactor(0, 0, true);
  }

  private setupInputs(): void {
    const kb = this.input.keyboard!;
    this.keys = {
      w: kb.addKey(Phaser.Input.Keyboard.KeyCodes.W),
      a: kb.addKey(Phaser.Input.Keyboard.KeyCodes.A),
      s: kb.addKey(Phaser.Input.Keyboard.KeyCodes.S),
      d: kb.addKey(Phaser.Input.Keyboard.KeyCodes.D),
      e: kb.addKey(Phaser.Input.Keyboard.KeyCodes.E),
      space: kb.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE),
      left: kb.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT),
      right: kb.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT),
      up: kb.addKey(Phaser.Input.Keyboard.KeyCodes.UP),
      down: kb.addKey(Phaser.Input.Keyboard.KeyCodes.DOWN),
      enter: kb.addKey(Phaser.Input.Keyboard.KeyCodes.ENTER),
      shift: kb.addKey(Phaser.Input.Keyboard.KeyCodes.SHIFT),
    };

    // Tap floor to walk P1 (mobile & mouse convenience)
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer, currentlyOver: Phaser.GameObjects.GameObject[]) => {
      if (this.screen !== 'playing' || this.activeStationId !== null) return;
      if (currentlyOver.length > 0) return;
      const worldPt = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
      this.p1TargetX = Phaser.Math.Clamp(worldPt.x, 90, WORLD_WIDTH - 120);
      this.p1AutoOpenStation = null;
    });
  }

  private setupCameraAndLayout(): void {
    this.cameras.main.setBounds(0, 0, WORLD_WIDTH, BASE_HEIGHT);
    const applyLayout = () => {
      const h = this.scale.height;
      const zoomY = h / BASE_HEIGHT;
      const baseZoom = Phaser.Math.Clamp(zoomY, 0.55, 1.35);
      this.cameras.main.setZoom(baseZoom);
    };
    applyLayout();
    this.boundResizeHandler = applyLayout;
    this.scale.on('resize', applyLayout);
  }

  public startMission(): void {
    this.audio.unlockAndStartBgm();
    this.screen = 'playing';
    this.timeRemainingSec = TOTAL_TIME_SEC;
    this.solvedStations = [];
    this.activeStationId = null;
    this.totalAttempts = 0;
    this.correctAttempts = 0;
    this.fluctuationTimer = FLUCTUATION_FIRST_INTERVAL;
    this.fluctuationWarning = false;
    this.fluctuationWarningSec = 0;
    this.fluctuationActive = false;
    this.fluctuationRemaining = 0;
    this.celebrateTimer = 0;
    this.p1.setPosition(240, FLOOR_Y + 6);
    this.p2.setPosition(330, FLOOR_Y + 6);
    this.p1TargetX = null;
    this.p1AutoOpenStation = null;
    this.ui.resetSelections();
    this.refreshStationVisuals();
    this.ui.syncState(this.getStateSnapshot());
  }

  public onStationSolved(stationId: number): void {
    this.totalAttempts += 1;
    this.correctAttempts += 1;
    if (!this.solvedStations.includes(stationId)) {
      this.solvedStations.push(stationId);
    }
    const isFinal = this.solvedStations.length >= STATIONS.length;
    this.audio.play('unlock');
    this.audio.playCorrectFanfare(isFinal);
    this.refreshStationVisuals();

    // Synthesized computer voice prompt announcing station completion & unlocked code
    const st = STATIONS.find((s) => s.id === stationId);
    if (st) {
      const voiceLine = isFinal
        ? `Station ${st.id} online. Access code ${st.codeChar} unlocked. All systems operational. Facility power restored!`
        : `Station ${st.id} online. ${st.shortName} verified. Access code ${st.codeChar} unlocked.`;
      this.time.delayedCall(350, () => {
        this.audio.speakComputerPrompt(voiceLine);
      });
    }

    // Celebratory burst + shockwave + neon glow pulse + floating banner + character celebration
    if (st) {
      this.spawnCelebrationBurst(st.worldX, FLOOR_Y - 110, st.id, st.codeChar);
      const sv = this.stationVisuals.find((v) => v.id === stationId);
      if (sv) {
        this.tweens.add({
          targets: sv.glowCircle,
          scale: 1.55,
          alpha: 0.72,
          duration: 320,
          yoyo: true,
          repeat: 1,
          ease: 'Sine.easeOut',
          onComplete: () => {
            sv.glowCircle.setScale(1);
            sv.glowCircle.setAlpha(0.24);
          },
        });
      }
    }

    // Extra celebratory confetti pops right around both researchers!
    this.spawnPlayerConfetti(this.p1.x, this.p1.y - 110);
    this.spawnPlayerConfetti(this.p2.x, this.p2.y - 110);
    this.celebrateTimer = 2.4;

    // Bright neon emerald surge flash
    this.cameras.main.flash(320, 52, 211, 153, false);

    if (isFinal) {
      // Also burst the Master Power Core!
      this.spawnCelebrationBurst(3160, FLOOR_Y - 140, 5, '⚡');
      // Delay victory screen slightly so player sees final unlock message
      this.time.delayedCall(1500, () => {
        if (this.screen === 'playing') {
          this.screen = 'victory';
          this.activeStationId = null;
          this.audio.play('victory');
          void platform.saveBestTime(this.timeRemainingSec);
          this.ui.syncState(this.getStateSnapshot());
        }
      });
    } else {
      this.ui.syncState(this.getStateSnapshot());
    }
  }

  private spawnPlayerConfetti(x: number, y: number): void {
    const palette = [0x34d399, 0x22d3ee, 0xfde047, 0xfb7185, 0xa78bfa, 0x38bdf8];
    for (let i = 0; i < 16; i++) {
      const angle = Phaser.Math.FloatBetween(-Math.PI * 0.9, -Math.PI * 0.1);
      const speed = Phaser.Math.Between(110, 260);
      this.particles.push({
        x: x + Phaser.Math.FloatBetween(-18, 18),
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 40,
        life: Phaser.Math.FloatBetween(0.95, 1.65),
        maxLife: 1.65,
        radius: Phaser.Math.FloatBetween(5, 8.5),
        color: palette[i % palette.length],
        kind: 'confetti',
        rot: Phaser.Math.FloatBetween(0, Math.PI * 2),
        vrot: Phaser.Math.FloatBetween(-9, 9),
      });
    }
  }

  private spawnCelebrationBurst(x: number, y: number, stationId: number, codeChar: string): void {
    // Double expanding shockwave rings (emerald + cyan)
    this.particles.push({
      x,
      y,
      vx: 0,
      vy: 0,
      life: 0.85,
      maxLife: 0.85,
      radius: 18,
      color: 0x34d399,
      kind: 'ring',
    });
    this.particles.push({
      x,
      y,
      vx: 0,
      vy: 0,
      life: 0.65,
      maxLife: 0.65,
      radius: 8,
      color: 0x22d3ee,
      kind: 'ring',
    });

    // 44 bright celebratory sparks + 28 fluttering confetti pieces
    const palette = [0x34d399, 0x22d3ee, 0xfde047, 0x67e8f9, 0xa7f3d0, 0xfb7185, 0xc084fc];
    for (let i = 0; i < 44; i++) {
      const angle = (Math.PI * 2 * i) / 44 + (Math.random() - 0.5) * 0.2;
      const speed = Phaser.Math.Between(100, 320);
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 75,
        life: Phaser.Math.FloatBetween(0.7, 1.45),
        maxLife: 1.45,
        radius: Phaser.Math.FloatBetween(3.5, 7.5),
        color: palette[i % palette.length],
        kind: 'spark',
      });
    }
    for (let i = 0; i < 28; i++) {
      const angle = Phaser.Math.FloatBetween(-Math.PI * 0.95, -Math.PI * 0.05);
      const speed = Phaser.Math.Between(120, 310);
      this.particles.push({
        x: x + Phaser.Math.FloatBetween(-26, 26),
        y: y - 20,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 50,
        life: Phaser.Math.FloatBetween(1.1, 1.85),
        maxLife: 1.85,
        radius: Phaser.Math.FloatBetween(5.5, 9),
        color: palette[(i * 2) % palette.length],
        kind: 'confetti',
        rot: Phaser.Math.FloatBetween(0, Math.PI * 2),
        vrot: Phaser.Math.FloatBetween(-10, 10),
      });
    }

    // Rising celebratory popup text in-world with bouncy scale-in
    const hype = CELEBRATION_CALLOUTS[(stationId - 1) % CELEBRATION_CALLOUTS.length];
    const label =
      codeChar === '⚡'
        ? '⚡ MASTER POWER CORE ONLINE!'
        : `${hype}  CODE: [ ${codeChar} ]`;
    const popupStartY = Math.min(y - 220, FLOOR_Y - 340);
    const popup = this.add
      .text(x, popupStartY, label, {
        fontFamily: '"Chakra Petch", sans-serif',
        fontSize: '28px',
        fontStyle: 'bold',
        color: '#fef08a',
        backgroundColor: 'rgba(5, 36, 34, 0.96)',
        padding: { x: 18, y: 9 },
        shadow: { offsetX: 0, offsetY: 2, color: '#000000', blur: 6, fill: true },
      })
      .setOrigin(0.5)
      .setScale(0.65)
      .setDepth(18);

    this.tweens.add({
      targets: popup,
      scale: 1.06,
      duration: 240,
      ease: 'Back.easeOut',
    });

    this.tweens.add({
      targets: popup,
      y: popupStartY - 95,
      alpha: 0,
      delay: 450,
      duration: 2100,
      ease: 'Cubic.easeOut',
      onComplete: () => popup.destroy(),
    });
  }

  private spawnAmbientMote(x: number, y: number): void {
    const energizedRatio = this.solvedStations.length / STATIONS.length;
    const color = Math.random() < energizedRatio ? 0x34d399 : 0x22d3ee;
    this.particles.push({
      x,
      y,
      vx: Phaser.Math.FloatBetween(-12, 12),
      vy: Phaser.Math.FloatBetween(-28, -12),
      life: Phaser.Math.FloatBetween(2.5, 5.2),
      maxLife: 5.2,
      radius: Phaser.Math.FloatBetween(2, 4),
      color,
      kind: 'mote',
    });
  }

  private spawnFootstepDust(x: number, y: number, color: number): void {
    for (let i = 0; i < 3; i++) {
      this.particles.push({
        x: x + Phaser.Math.FloatBetween(-8, 8),
        y: y - 4,
        vx: Phaser.Math.FloatBetween(-32, 32),
        vy: Phaser.Math.FloatBetween(-38, -12),
        life: 0.35,
        maxLife: 0.35,
        radius: Phaser.Math.FloatBetween(2.5, 4.5),
        color,
        kind: 'dust',
      });
    }
  }

  public onWrongAttempt(): void {
    this.totalAttempts += 1;
    this.timeRemainingSec = Math.max(0, this.timeRemainingSec - 10);
    this.audio.play('error');
    this.cameras.main.shake(180, 0.004);
    this.ui.syncState(this.getStateSnapshot());
  }

  public onTerminalClosed(): void {
    this.activeStationId = null;
    this.ui.syncState(this.getStateSnapshot());
  }

  public openStation(stationId: number): void {
    if (this.screen !== 'playing') return;
    this.activeStationId = stationId;
    this.p1TargetX = null;
    this.p1AutoOpenStation = null;
    this.audio.play('open');

    // Quick tactile interaction pulse on the nearest researcher
    const st = STATIONS.find((s) => s.id === stationId);
    if (st) {
      const targetPlayer =
        Math.abs(this.p1.x - st.worldX) <= Math.abs(this.p2.x - st.worldX) ? this.p1 : this.p2;
      this.tweens.add({
        targets: targetPlayer,
        scaleY: PLAYER_BASE_SCALE * 1.09,
        scaleX: PLAYER_BASE_SCALE * 0.94,
        duration: 110,
        yoyo: true,
        ease: 'Sine.easeOut',
      });
    }

    const coopBoost =
      !!st &&
      Math.abs(this.p1.x - st.worldX) <= INTERACT_RADIUS + 40 &&
      Math.abs(this.p2.x - st.worldX) <= INTERACT_RADIUS + 40;
    this.ui.openTerminal(stationId, this.solvedStations, coopBoost);
    this.ui.syncState(this.getStateSnapshot());
  }

  private refreshStationVisuals(): void {
    const nextId = this.solvedStations.length + 1;
    this.stationVisuals.forEach((sv) => {
      const solved = this.solvedStations.includes(sv.id);
      const isNext = sv.id === nextId;
      sv.sprite.setFrame(solved || isNext ? 1 : 0);
      sv.glowCircle.setFillStyle(
        solved ? 0x34d399 : isNext ? 0x22d3ee : 0xf59e0b,
        solved ? 0.24 : isNext ? 0.18 : 0.06
      );
      sv.labelBg.setStrokeStyle(2.5, solved ? 0x34d399 : isNext ? 0x22d3ee : 0x64748b, 0.95);
      sv.labelText.setColor(solved ? '#a7f3d0' : isNext ? '#ffffff' : '#94a3b8');
    });

    const solvedCount = this.solvedStations.length;
    if (solvedCount >= STATIONS.length) {
      this.coreSubLabel.setText('⚡ ALL 5 STATIONS ONLINE!');
      this.coreSubLabel.setColor('#6ee7b7');
    } else {
      this.coreSubLabel.setText(`${solvedCount} / 5 STATIONS ONLINE`);
      this.coreSubLabel.setColor('#fde68a');
    }
  }

  public update(_time: number, delta: number): void {
    if (this.paused) return;
    const dt = Math.min(delta / 1000, 0.05);
    this.stepSimulation(dt);
  }

  public stepSimulation(dt: number): void {
    this.animClock += dt;

    if (this.screen === 'playing') {
      // Countdown timer
      this.timeRemainingSec = Math.max(0, this.timeRemainingSec - dt);
      if (this.timeRemainingSec <= 0) {
        this.screen = 'gameover';
        this.activeStationId = null;
        this.audio.play('error');
        this.ui.syncState(this.getStateSnapshot());
        return;
      }

      // Tick terminal lockout bar
      this.ui.tickLockout(dt);

      // Periodic power fluctuations (fairer timing + warning)
      this.updatePowerFluctuations(dt);

      // Movement & interaction when modal is closed
      if (this.activeStationId === null && !this.ui.isVocabOpen()) {
        this.updatePlayers(dt);
      } else {
        this.p1Moving = false;
        this.p2Moving = false;
        this.setPlayerIdle(this.p1, 'p1_idle');
        this.setPlayerIdle(this.p2, 'p2_idle');
      }

      this.animateCharacters(dt);
      this.ui.syncState(this.getStateSnapshot());
    } else if (this.screen === 'title') {
      // Gentle living lab camera pan on title screen
      const camX = 120 + Math.sin(this.animClock * 0.22) * 120;
      this.cameras.main.scrollX = camX;
      this.animateCharacters(dt);
    }

    this.updateCamera(dt);
    this.updateParticles(dt);
    this.drawCircuitWires();
    this.drawTerminalScreens();
    this.drawParticlesAndCoreFx();
    this.drawFluctuationLighting();
    this.updateStationPrompts();
    this.updateDirectionalGuides();
  }

  private updatePowerFluctuations(dt: number): void {
    // Pause fluctuation countdown while a terminal modal is open so players aren't ambushed mid-puzzle
    if (this.activeStationId !== null && !this.fluctuationActive) {
      return;
    }

    if (this.fluctuationActive) {
      this.fluctuationRemaining -= dt;
      if (this.fluctuationRemaining <= 0) {
        this.fluctuationActive = false;
        this.fluctuationWarning = false;
        this.fluctuationWarningSec = 0;
        this.fluctuationTimer = Phaser.Math.Between(FLUCTUATION_MIN_INTERVAL, FLUCTUATION_MAX_INTERVAL);
      }
    } else if (this.fluctuationWarning) {
      this.fluctuationWarningSec -= dt;
      if (this.fluctuationWarningSec <= 0) {
        this.fluctuationWarning = false;
        this.fluctuationWarningSec = 0;
        this.triggerFluctuation();
      }
    } else {
      this.fluctuationTimer -= dt;
      if (this.fluctuationTimer <= 0) {
        this.fluctuationWarning = true;
        this.fluctuationWarningSec = FLUCTUATION_WARNING_SEC;
      }
    }
  }

  public triggerFluctuation(): void {
    this.fluctuationWarning = false;
    this.fluctuationWarningSec = 0;
    this.fluctuationActive = true;
    this.fluctuationRemaining = FLUCTUATION_DURATION_SEC;
    this.audio.play('fluctuation');
    this.audio.playEmergencyAlarm();
  }

  private updatePlayers(dt: number): void {
    // Hardware gamepad support (pad 0 -> P1, pad 1 -> P2)
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const gp0 = pads[0];
    const gp1 = pads[1];

    // P1 horizontal movement (A/D or touch target or Gamepad 0)
    let vx1 = 0;
    if (this.keys.a.isDown) vx1 -= 1;
    if (this.keys.d.isDown) vx1 += 1;
    if (gp0 && Math.abs(gp0.axes[0] ?? 0) > 0.25) vx1 = Math.sign(gp0.axes[0]);

    if (vx1 !== 0) {
      this.p1TargetX = null;
      this.p1AutoOpenStation = null;
    } else if (this.p1TargetX !== null) {
      const diff = this.p1TargetX - this.p1.x;
      if (Math.abs(diff) > 10) {
        vx1 = Math.sign(diff);
      } else {
        this.p1TargetX = null;
        if (this.p1AutoOpenStation !== null) {
          const openId = this.p1AutoOpenStation;
          this.p1AutoOpenStation = null;
          this.openStation(openId);
        }
      }
    }

    // P2 horizontal movement (Left/Right or Gamepad 1)
    let vx2 = 0;
    if (this.keys.left.isDown) vx2 -= 1;
    if (this.keys.right.isDown) vx2 += 1;
    if (gp1 && Math.abs(gp1.axes[0] ?? 0) > 0.25) vx2 = Math.sign(gp1.axes[0]);

    this.p1Moving = vx1 !== 0;
    this.p2Moving = vx2 !== 0;

    // Apply movement
    if (vx1 !== 0) {
      this.p1.x = Phaser.Math.Clamp(this.p1.x + vx1 * MOVE_SPEED * dt, 70, WORLD_WIDTH - 120);
      this.p1Facing = vx1 > 0 ? 'right' : 'left';
      this.p1.setFlipX(this.p1Facing === 'left');
      this.p1WalkPhase += dt * 13;
      if (this.p1.anims.currentAnim?.key !== 'p1_walk_anim') {
        this.p1.play('p1_walk_anim');
      }
    } else {
      this.setPlayerIdle(this.p1, 'p1_idle');
    }

    if (vx2 !== 0) {
      this.p2.x = Phaser.Math.Clamp(this.p2.x + vx2 * MOVE_SPEED * dt, 70, WORLD_WIDTH - 120);
      this.p2Facing = vx2 > 0 ? 'right' : 'left';
      this.p2.setFlipX(this.p2Facing === 'left');
      this.p2WalkPhase += dt * 13;
      if (this.p2.anims.currentAnim?.key !== 'p2_walk_anim') {
        this.p2.play('p2_walk_anim');
      }
    } else {
      this.setPlayerIdle(this.p2, 'p2_idle');
    }

    // Subtle footstep audio + floor dust puffs
    if (vx1 !== 0 || vx2 !== 0) {
      this.stepCooldown -= dt;
      if (this.stepCooldown <= 0) {
        this.audio.play('step');
        this.stepCooldown = 0.28;
      }
      this.dustCooldown -= dt;
      if (this.dustCooldown <= 0) {
        if (vx1 !== 0) this.spawnFootstepDust(this.p1.x, FLOOR_Y + 4, 0x38bdf8);
        if (vx2 !== 0) this.spawnFootstepDust(this.p2.x, FLOOR_Y + 4, 0xfbbf24);
        this.dustCooldown = 0.18;
      }
    }

    // P1 interact (E / Space / Gamepad 0 button 0)
    const gp0Interact = !!(gp0 && gp0.buttons[0]?.pressed);
    const p1Pressed =
      Phaser.Input.Keyboard.JustDown(this.keys.e) ||
      Phaser.Input.Keyboard.JustDown(this.keys.space) ||
      (gp0Interact && !this.prevGamepadInteract[0]);
    this.prevGamepadInteract[0] = gp0Interact;

    if (p1Pressed) {
      const near = this.findNearestStation(this.p1.x);
      if (near !== null) this.openStation(near);
    }

    // P2 interact (Enter / Shift / Gamepad 1 button 0)
    const gp1Interact = !!(gp1 && gp1.buttons[0]?.pressed);
    const p2Pressed =
      Phaser.Input.Keyboard.JustDown(this.keys.enter) ||
      Phaser.Input.Keyboard.JustDown(this.keys.shift) ||
      (gp1Interact && !this.prevGamepadInteract[1]);
    this.prevGamepadInteract[1] = gp1Interact;

    if (p2Pressed) {
      const near = this.findNearestStation(this.p2.x);
      if (near !== null) this.openStation(near);
    }
  }

  private animateCharacters(dt: number): void {
    const baseY = FLOOR_Y + 6;
    let celebHop1 = 0;
    let celebHop2 = 0;
    let celebRot1 = 0;
    let celebRot2 = 0;

    if (this.celebrateTimer > 0) {
      this.celebrateTimer = Math.max(0, this.celebrateTimer - dt);
      const t = this.animClock * 11;
      celebHop1 = Math.abs(Math.sin(t)) * 26;
      celebHop2 = Math.abs(Math.sin(t + 0.9)) * 26;
      celebRot1 = Math.sin(t) * 0.08;
      celebRot2 = Math.sin(t + 0.9) * 0.08;

      if (Math.random() < dt * 14) {
        this.particles.push({
          x: this.p1.x + Phaser.Math.FloatBetween(-24, 24),
          y: this.p1.y - Phaser.Math.FloatBetween(60, 150),
          vx: Phaser.Math.FloatBetween(-25, 25),
          vy: Phaser.Math.FloatBetween(-80, -35),
          life: 0.55,
          maxLife: 0.55,
          radius: 4,
          color: 0xfde047,
          kind: 'spark',
        });
        this.particles.push({
          x: this.p2.x + Phaser.Math.FloatBetween(-24, 24),
          y: this.p2.y - Phaser.Math.FloatBetween(60, 150),
          vx: Phaser.Math.FloatBetween(-25, 25),
          vy: Phaser.Math.FloatBetween(-80, -35),
          life: 0.55,
          maxLife: 0.55,
          radius: 4,
          color: 0x34d399,
          kind: 'spark',
        });
      }
    }

    // P1 procedural bob + idle breathing
    if (this.p1Moving) {
      const bob = Math.abs(Math.sin(this.p1WalkPhase)) * 7;
      const squash = Math.sin(this.p1WalkPhase * 2) * 0.03;
      this.p1.y = baseY - bob - celebHop1;
      this.p1.setScale(PLAYER_BASE_SCALE * (1 - squash), PLAYER_BASE_SCALE * (1 + squash));
      this.p1.setRotation((this.p1Facing === 'right' ? 0.035 : -0.035) + celebRot1);
    } else {
      const breathe = Math.sin(this.animClock * 3.0) * 0.024;
      this.p1.y = baseY - celebHop1;
      this.p1.setScale(PLAYER_BASE_SCALE * (1 - breathe * 0.55), PLAYER_BASE_SCALE * (1 + breathe));
      this.p1.setRotation(celebRot1);
    }

    // P2 procedural bob + idle breathing (slightly phase-shifted for natural feel)
    if (this.p2Moving) {
      const bob = Math.abs(Math.sin(this.p2WalkPhase)) * 7;
      const squash = Math.sin(this.p2WalkPhase * 2) * 0.03;
      this.p2.y = baseY - bob - celebHop2;
      this.p2.setScale(PLAYER_BASE_SCALE * (1 - squash), PLAYER_BASE_SCALE * (1 + squash));
      this.p2.setRotation((this.p2Facing === 'right' ? 0.035 : -0.035) + celebRot2);
    } else {
      const breathe = Math.sin(this.animClock * 3.0 + 1.4) * 0.024;
      this.p2.y = baseY - celebHop2;
      this.p2.setScale(PLAYER_BASE_SCALE * (1 - breathe * 0.55), PLAYER_BASE_SCALE * (1 + breathe));
      this.p2.setRotation(celebRot2);
    }

    this.p1Tag.setPosition(this.p1.x, this.p1.y - 196);
    this.p2Tag.setPosition(this.p2.x, this.p2.y - 196);
  }

  private setPlayerIdle(sprite: Phaser.GameObjects.Sprite, idleKey: string): void {
    if (sprite.anims.isPlaying) {
      sprite.stop();
    }
    if (sprite.texture.key !== idleKey) {
      sprite.setTexture(idleKey);
    }
  }

  private findNearestStation(x: number): number | null {
    let bestId: number | null = null;
    let bestDist = INTERACT_RADIUS;
    for (const st of STATIONS) {
      const d = Math.abs(x - st.worldX);
      if (d <= bestDist) {
        bestDist = d;
        bestId = st.id;
      }
    }
    return bestId;
  }

  private updateCamera(dt: number): void {
    if (this.screen === 'title') return;
    const midX = (this.p1.x + this.p2.x) * 0.5;
    const cam = this.cameras.main;
    const viewW = cam.width / cam.zoom;
    const targetScrollX = Phaser.Math.Clamp(midX - viewW * 0.5, 0, Math.max(0, WORLD_WIDTH - viewW));
    cam.scrollX = Phaser.Math.Linear(cam.scrollX, targetScrollX, Math.min(1, dt * 6));
  }

  private updateParticles(dt: number): void {
    // Spawn ambient floating motes steadily
    this.ambientSpawnTimer -= dt;
    if (this.ambientSpawnTimer <= 0 && this.particles.length < 95) {
      const cam = this.cameras.main;
      const viewW = cam.width / cam.zoom;
      const spawnX = Phaser.Math.Clamp(
        cam.scrollX + Phaser.Math.FloatBetween(-80, viewW + 80),
        60,
        WORLD_WIDTH - 80
      );
      this.spawnAmbientMote(spawnX, FLOOR_Y - Phaser.Math.FloatBetween(10, 120));
      this.ambientSpawnTimer = 0.18;
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
        continue;
      }
      if (p.kind === 'ring') {
        p.radius += dt * 230;
      } else {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.kind === 'spark') {
          p.vy += 260 * dt; // gentle gravity arc
        }
      }
    }
  }

  private drawCircuitWires(): void {
    const g = this.circuitGraphics;
    g.clear();

    const wireY = FLOOR_Y - 12;
    const nodes = [...STATIONS.map((s) => s.worldX), CORE_X];
    const nextId = this.solvedStations.length + 1;

    for (let i = 0; i < nodes.length - 1; i++) {
      const x1 = nodes[i];
      const x2 = nodes[i + 1];
      const stationId = i + 1;
      const energized = this.solvedStations.includes(stationId);
      const leadingToNext = stationId + 1 === nextId;

      // Conduit base rail
      g.lineStyle(12, 0x081628, 0.94);
      g.beginPath();
      g.moveTo(x1, wireY);
      g.lineTo(x2, wireY);
      g.strokePath();

      // Glowing neon wire
      const color = energized ? 0x34d399 : leadingToNext ? 0x22d3ee : 0x334155;
      const alpha = energized ? 0.95 : leadingToNext ? 0.55 : 0.4;
      g.lineStyle(4, color, alpha);
      g.beginPath();
      g.moveTo(x1, wireY);
      g.lineTo(x2, wireY);
      g.strokePath();

      // Energized circuits: 3 staggered energy pulses with glowing trails & electric micro-sparks
      if (energized) {
        for (let k = 0; k < 3; k++) {
          const pulseT = (this.animClock * 0.72 + i * 0.19 + k * 0.333) % 1;
          const px = Phaser.Math.Linear(x1, x2, pulseT);
          const tailX = Phaser.Math.Linear(x1, x2, Math.max(0, pulseT - 0.06));
          g.lineStyle(5, 0x67e8f9, 0.55);
          g.beginPath();
          g.moveTo(tailX, wireY);
          g.lineTo(px, wireY);
          g.strokePath();

          g.fillStyle(0xffffff, 0.95);
          g.fillCircle(px, wireY, 5.5);
          g.fillStyle(0x34d399, 0.4);
          g.fillCircle(px, wireY, 14);
        }

        // Subtle crackling arc offset along energized wire
        const arcT = (this.animClock * 1.9 + i * 0.41) % 1;
        const ax = Phaser.Math.Linear(x1 + 30, x2 - 30, arcT);
        const jitter = Math.sin(this.animClock * 42 + i) * 6;
        g.lineStyle(2, 0xa7f3d0, 0.75);
        g.beginPath();
        g.moveTo(ax - 12, wireY);
        g.lineTo(ax, wireY + jitter);
        g.lineTo(ax + 12, wireY);
        g.strokePath();
      } else if (leadingToNext) {
        // Animated directional chevrons guiding players toward next active station
        for (let c = 0; c < 4; c++) {
          const ct = (this.animClock * 0.5 + c * 0.25) % 1;
          const cx = Phaser.Math.Linear(x1 + 30, x2 - 30, ct);
          const ca = Math.sin(ct * Math.PI) * 0.85;
          g.lineStyle(3, 0x22d3ee, ca);
          g.beginPath();
          g.moveTo(cx - 7, wireY - 7);
          g.lineTo(cx + 3, wireY);
          g.lineTo(cx - 7, wireY + 7);
          g.strokePath();
        }
      }
    }

    // Pulse Master Power Core glow & halo
    const allOnline = this.solvedStations.length >= STATIONS.length;
    const pulse = 0.16 + Math.sin(this.animClock * 4) * 0.07;
    this.coreGlow.setFillStyle(allOnline ? 0x34d399 : 0x22d3ee, allOnline ? 0.34 + pulse : pulse);
  }

  private drawTerminalScreens(): void {
    const g = this.terminalFxGraphics;
    g.clear();

    const nextId = this.solvedStations.length + 1;

    this.stationVisuals.forEach((sv) => {
      const solved = this.solvedStations.includes(sv.id);
      const isNext = sv.id === nextId;

      // Monitor screen rectangle aligned with the terminal sprite's display bezel
      const sx = sv.x - 36;
      const sy = FLOOR_Y - 150;
      const sw = 72;
      const sh = 46;

      if (solved || isNext) {
        const waveColor = solved ? 0x6ee7b7 : 0x67e8f9;
        const barColor = solved ? 0x34d399 : 0x22d3ee;

        // Scrolling oscilloscope sine wave across the terminal monitor
        g.lineStyle(2.2, waveColor, 0.9);
        g.beginPath();
        const steps = 16;
        for (let i = 0; i <= steps; i++) {
          const t = i / steps;
          const wx = sx + 4 + t * (sw - 8);
          const freq = solved ? 7.5 : 5.5;
          const amp = solved ? 9 : 11;
          const wy = sy + sh * 0.5 + Math.sin(t * freq + this.animClock * (solved ? 6 : 4.5) + sv.id) * amp;
          if (i === 0) g.moveTo(wx, wy);
          else g.lineTo(wx, wy);
        }
        g.strokePath();

        // Moving horizontal scanline sweep
        const scanY = sy + 2 + ((this.animClock * 26 + sv.id * 11) % (sh - 4));
        g.lineStyle(2, 0xffffff, 0.25);
        g.beginPath();
        g.moveTo(sx + 2, scanY);
        g.lineTo(sx + sw - 2, scanY);
        g.strokePath();

        // Blinking cursor / telemetry bars at bottom of screen
        if (Math.floor(this.animClock * 2.5 + sv.id) % 2 === 0) {
          g.fillStyle(barColor, 0.9);
          g.fillRect(sx + sw - 12, sy + sh - 10, 7, 5);
        }

        // Pulsing floor target ring under the next active station
        if (isNext) {
          const ringR = 54 + Math.sin(this.animClock * 4.5) * 10;
          g.lineStyle(3, 0x22d3ee, 0.55 + Math.sin(this.animClock * 4.5) * 0.25);
          g.strokeEllipse(sv.x, FLOOR_Y + 2, ringR * 2, 24);
        }
      } else {
        // Locked terminal: subtle slow amber standby scan + blinking indicator dot
        const scanY = sy + 4 + ((this.animClock * 12 + sv.id * 7) % (sh - 8));
        g.lineStyle(1.5, 0xf59e0b, 0.3);
        g.beginPath();
        g.moveTo(sx + 4, scanY);
        g.lineTo(sx + sw - 4, scanY);
        g.strokePath();

        if (Math.floor(this.animClock * 1.6 + sv.id) % 2 === 0) {
          g.fillStyle(0xfb7185, 0.85);
          g.fillCircle(sx + sw - 10, sy + 9, 3.5);
        }
      }
    });
  }

  private drawParticlesAndCoreFx(): void {
    const g = this.fxGraphics;
    g.clear();

    // Animated rotating arcs around the Master Power Core
    const coreX = 3160;
    const coreY = FLOOR_Y - 140;
    const allOnline = this.solvedStations.length >= STATIONS.length;
    const arcColor = allOnline ? 0x34d399 : 0x22d3ee;
    const rot1 = this.animClock * (allOnline ? 2.4 : 1.1);
    const rot2 = -this.animClock * (allOnline ? 1.8 : 0.8);

    g.lineStyle(3.5, arcColor, allOnline ? 0.85 : 0.45);
    g.beginPath();
    g.arc(coreX, coreY, 96, rot1, rot1 + 1.4);
    g.strokePath();
    g.beginPath();
    g.arc(coreX, coreY, 96, rot1 + Math.PI, rot1 + Math.PI + 1.4);
    g.strokePath();

    g.lineStyle(2.5, 0x67e8f9, allOnline ? 0.75 : 0.3);
    g.beginPath();
    g.arc(coreX, coreY, 122, rot2, rot2 + 1.1);
    g.strokePath();

    // Draw all active energy particles
    for (const p of this.particles) {
      const alpha = Phaser.Math.Clamp(p.life / p.maxLife, 0, 1);
      if (p.kind === 'ring') {
        g.lineStyle(4 * alpha, p.color, alpha * 0.9);
        g.strokeCircle(p.x, p.y, p.radius);
      } else if (p.kind === 'mote') {
        g.fillStyle(p.color, alpha * 0.45);
        g.fillCircle(p.x, p.y, p.radius * 2.1);
        g.fillStyle(0xffffff, alpha * 0.7);
        g.fillCircle(p.x, p.y, p.radius * 0.8);
      } else if (p.kind === 'confetti') {
        const w = p.radius * 1.6;
        const h = p.radius * (0.45 + Math.abs(Math.cos(p.rot ?? 0)) * 0.65);
        g.fillStyle(p.color, alpha);
        g.fillRect(p.x - w * 0.5, p.y - h * 0.5, w, h);
        g.fillStyle(0xffffff, alpha * 0.45);
        g.fillRect(p.x - w * 0.35, p.y - h * 0.35, w * 0.4, h * 0.4);
      } else if (p.kind === 'dust') {
        g.fillStyle(p.color, alpha * 0.55);
        g.fillCircle(p.x, p.y, p.radius);
      } else {
        g.fillStyle(p.color, alpha);
        g.fillCircle(p.x, p.y, p.radius);
        g.fillStyle(0xffffff, alpha * 0.75);
        g.fillCircle(p.x, p.y, p.radius * 0.45);
      }
    }
  }

  private drawFluctuationLighting(): void {
    const g = this.fluctuationOverlay;
    g.clear();
    if (this.screen !== 'playing') return;

    // Pre-warning red/amber strobe pulse so players see a power dip coming
    if (this.fluctuationWarning) {
      const warnPulse = 0.5 + 0.5 * Math.sin(this.animClock * 9);
      g.fillStyle(0xef4444, 0.04 + warnPulse * 0.07);
      g.fillRect(0, 0, WORLD_WIDTH, BASE_HEIGHT + 80);

      for (let lx = 260; lx < WORLD_WIDTH; lx += 520) {
        g.fillStyle(0xef4444, 0.22 * warnPulse);
        g.fillCircle(lx, 86, 52);
        g.fillStyle(0xfca5a5, 0.7 * warnPulse);
        g.fillCircle(lx, 86, 12);
      }
      return;
    }

    if (!this.fluctuationActive) return;

    // Smooth fade-in and fade-out ramp (0.35s in, 0.45s out) with dramatic red-alert flashing
    const elapsed = FLUCTUATION_DURATION_SEC - this.fluctuationRemaining;
    const fadeIn = Phaser.Math.Clamp(elapsed / 0.35, 0, 1);
    const fadeOut = Phaser.Math.Clamp(this.fluctuationRemaining / 0.45, 0, 1);
    const envelope = Math.min(fadeIn, fadeOut);

    // Darkened blackout backdrop + flashing crimson emergency pulse
    const gentleFlicker = (0.28 + Math.sin(this.animClock * 10) * 0.04) * envelope;
    g.fillStyle(0x040b18, gentleFlicker);
    g.fillRect(0, 0, WORLD_WIDTH, BASE_HEIGHT + 80);

    const redStrobe = 0.5 + 0.5 * Math.sin(this.animClock * 14);
    g.fillStyle(0xdc2626, (0.07 + redStrobe * 0.14) * envelope);
    g.fillRect(0, 0, WORLD_WIDTH, BASE_HEIGHT + 80);

    // Overhead flashing red emergency strobe beacons & downward light cones across the lab
    for (let lx = 260; lx < WORLD_WIDTH; lx += 520) {
      const phase = 0.5 + 0.5 * Math.sin(this.animClock * 14 + (lx / 520) * 0.8);
      const coneAlpha = (0.08 + phase * 0.18) * envelope;

      // Downward crimson emergency cone
      g.fillStyle(0xef4444, coneAlpha);
      g.fillTriangle(lx - 18, 88, lx + 18, 88, lx + 150, FLOOR_Y);
      g.fillTriangle(lx - 18, 88, lx + 150, FLOOR_Y, lx - 150, FLOOR_Y);

      // Glowing red strobe halo + bright bulb core
      g.fillStyle(0xef4444, (0.22 + phase * 0.32) * envelope);
      g.fillCircle(lx, 84, 72);
      g.fillStyle(0xff4d6d, (0.55 + phase * 0.45) * envelope);
      g.fillCircle(lx, 84, 18);
      g.fillStyle(0xffffff, (0.5 + phase * 0.5) * envelope);
      g.fillCircle(lx, 84, 7);
    }

    // Wide, generous emergency light pools around both researchers so coordination stays comfortable
    g.fillStyle(0x38bdf8, 0.14 * envelope);
    g.fillCircle(this.p1.x, this.p1.y - 95, 220);
    g.fillStyle(0x67e8f9, 0.12 * envelope);
    g.fillCircle(this.p1.x, this.p1.y - 95, 130);

    g.fillStyle(0xfbbf24, 0.14 * envelope);
    g.fillCircle(this.p2.x, this.p2.y - 95, 220);
    g.fillStyle(0xfde68a, 0.12 * envelope);
    g.fillCircle(this.p2.x, this.p2.y - 95, 130);

    // Keep the next active station illuminated with an emergency beacon glow
    const nextCfg = STATIONS.find((s) => !this.solvedStations.includes(s.id));
    if (nextCfg) {
      g.fillStyle(0x34d399, 0.15 * envelope);
      g.fillCircle(nextCfg.worldX, FLOOR_Y - 120, 185);
    }
  }

  private updateStationPrompts(): void {
    const p1Near = this.findNearestStation(this.p1.x);
    const p2Near = this.findNearestStation(this.p2.x);
    const nextId = this.solvedStations.length + 1;
    const bobOffset = Math.sin(this.animClock * 5) * 4;

    this.stationVisuals.forEach((sv) => {
      const show =
        this.screen === 'playing' &&
        this.activeStationId === null &&
        (p1Near === sv.id || p2Near === sv.id);
      sv.promptBg.setVisible(show);
      sv.promptText.setVisible(show);

      if (show) {
        const solved = this.solvedStations.includes(sv.id);
        const locked = sv.id > nextId;
        let text: string;
        let strokeColor: number;

        if (solved) {
          text = this.isCoarsePointer ? '✓ ONLINE — TAP TO VIEW' : '✓ ONLINE — [E]/[ENTER] VIEW';
          strokeColor = 0x34d399;
        } else if (locked) {
          text = `🔒 SOLVE STATION ${sv.id - 1} FIRST`;
          strokeColor = 0xf59e0b;
        } else {
          text = this.isCoarsePointer
            ? '▶ TAP TO OPEN TERMINAL'
            : '▶ PRESS [E] or [ENTER] OPEN';
          strokeColor = 0x22d3ee;
        }

        sv.promptText.setText(text);
        const targetW = Math.max(290, sv.promptText.width + 28);
        sv.promptBg.setSize(targetW, 40);
        sv.promptBg.setStrokeStyle(2.5, strokeColor, 0.95);
        sv.promptBg.setPosition(sv.x, FLOOR_Y - 228 + bobOffset);
        sv.promptText.setPosition(sv.x, FLOOR_Y - 228 + bobOffset);
      }
    });
  }

  private updateDirectionalGuides(): void {
    const nextCfg = STATIONS.find((s) => !this.solvedStations.includes(s.id));
    const showGuide = this.screen === 'playing' && this.activeStationId === null && !!nextCfg;

    this.beaconContainer.setVisible(showGuide);
    this.beaconBeam.setVisible(showGuide);

    if (!showGuide || !nextCfg) {
      this.edgePointerContainer.setVisible(false);
      return;
    }

    // Bounce beacon directly above next active station
    const bounce = Math.sin(this.animClock * 5.2) * 9;
    this.beaconContainer.setPosition(nextCfg.worldX, FLOOR_Y - 348 + bounce);
    this.beaconText.setText(`▼ NEXT: ST-0${nextCfg.id}`);
    this.beaconBeam.setPosition(nextCfg.worldX, FLOOR_Y - 190);
    this.beaconBeam.setAlpha(0.06 + Math.sin(this.animClock * 4) * 0.03);

    // Check if next active station is outside the visible camera view
    const cam = this.cameras.main;
    const viewLeft = cam.scrollX;
    const viewRight = cam.scrollX + cam.width / cam.zoom;
    const margin = 90;

    if (nextCfg.worldX > viewRight - margin) {
      this.edgePointerContainer.setVisible(true);
      this.edgePointerText.setText(`NEXT: ST-0${nextCfg.id} →`);
      const pulseX = Math.sin(this.animClock * 6) * 6;
      this.edgePointerContainer.setPosition(this.scale.width - 135 + pulseX, this.scale.height * 0.52);
    } else if (nextCfg.worldX < viewLeft + margin) {
      this.edgePointerContainer.setVisible(true);
      this.edgePointerText.setText(`← NEXT: ST-0${nextCfg.id}`);
      const pulseX = Math.sin(this.animClock * 6) * 6;
      this.edgePointerContainer.setPosition(135 + pulseX, this.scale.height * 0.52);
    } else {
      this.edgePointerContainer.setVisible(false);
    }
  }

  public getStateSnapshot(): GameStateSnapshot {
    return {
      screen: this.screen,
      score: this.solvedStations.length * 200,
      lives: 1,
      timeRemainingSec: Math.round(this.timeRemainingSec * 10) / 10,
      solvedStations: [...this.solvedStations],
      unlockedCodes: STATIONS.filter((s) => this.solvedStations.includes(s.id)).map((s) => s.codeChar),
      activeStationId: this.activeStationId,
      fluctuationActive: this.fluctuationActive,
      fluctuationWarning: this.fluctuationWarning,
      fluctuationWarningSec: Math.round(this.fluctuationWarningSec * 10) / 10,
      lockoutRemainingSec: Math.round(this.ui.getLockoutRemaining() * 10) / 10,
      totalAttempts: this.totalAttempts,
      correctAttempts: this.correctAttempts,
      player: {
        x: Math.round(this.p1?.x ?? 240),
        y: Math.round(this.p1?.y ?? FLOOR_Y),
        facing: this.p1Facing,
        nearStationId: this.p1 ? this.findNearestStation(this.p1.x) : null,
      },
      player2: {
        x: Math.round(this.p2?.x ?? 330),
        y: Math.round(this.p2?.y ?? FLOOR_Y),
        facing: this.p2Facing,
        nearStationId: this.p2 ? this.findNearestStation(this.p2.x) : null,
      },
    };
  }

  private registerGameHandle(): void {
    const scene = this;
    window.game = {
      get state() {
        return scene.getStateSnapshot();
      },
      sim(seconds: number) {
        const steps = Math.max(1, Math.round(seconds * 60));
        const stepDt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          scene.stepSimulation(stepDt);
        }
      },
      pause() {
        scene.paused = true;
      },
      resume() {
        scene.paused = false;
      },
      startGame() {
        scene.startMission();
      },
      openStation(stationId: number) {
        scene.openStation(stationId);
      },
      solveStationForTest(stationId: number) {
        scene.onStationSolved(stationId);
      },
      triggerFluctuation() {
        scene.triggerFluctuation();
      },
    };
  }
}
