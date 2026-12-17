export type ScreenState = 'title' | 'playing' | 'gameover' | 'victory';

export interface StationConfig {
  id: number; // 1..5
  codeChar: string;
  requiredCode: string | null; // code from previous station
  worldX: number;
  shortName: string;
  fullTitle: string;
  solTag: string;
  subtitle: string;
}

export interface PlayerSnapshot {
  x: number;
  y: number;
  facing: 'left' | 'right';
  nearStationId: number | null;
}

export interface GameStateSnapshot {
  screen: ScreenState;
  score: number;
  lives: number;
  timeRemainingSec: number;
  solvedStations: number[];
  unlockedCodes: string[];
  activeStationId: number | null;
  fluctuationActive: boolean;
  fluctuationWarning: boolean;
  fluctuationWarningSec: number;
  lockoutRemainingSec: number;
  totalAttempts: number;
  correctAttempts: number;
  player: PlayerSnapshot;
  player2: PlayerSnapshot;
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  openStation(stationId: number): void;
  solveStationForTest(stationId: number): void;
  triggerFluctuation(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
    pillowfort?: {
      storage?: {
        getItem?(key: string): Promise<string | null> | string | null;
        setItem?(key: string, value: string): Promise<void> | void;
      };
      gamepad?: {
        setControls?(config: Record<string, unknown>): void;
        hide?(): void;
      };
    };
  }
}
