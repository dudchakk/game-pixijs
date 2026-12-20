import type { ReelManager } from '../reels/ReelManager';
import type { GameUI } from '../ui/GameUi';

export type GamePhase = 'idle' | 'spinning' | 'result';

/** The small surface state objects need from the game coordinator. */
export interface GameStateContext {
  reels: ReelManager;
  ui: GameUI;
  changeState(nextState: GameState): void;
}

export interface GameState {
  enter(game: GameStateContext): void;
  update(game: GameStateContext, deltaSeconds: number): void;
  onSpin(game: GameStateContext): void;
}

export class IdleState implements GameState {
  enter(game: GameStateContext): void {
    game.ui.setPhase('idle');
  }

  update(_game: GameStateContext, _deltaSeconds: number): void {}

  onSpin(game: GameStateContext): void {
    game.reels.startSpin();
    game.changeState(new SpinningState());
  }
}

export class SpinningState implements GameState {
  enter(game: GameStateContext): void {
    game.ui.setPhase('spinning');
  }

  update(game: GameStateContext, deltaSeconds: number): void {
    if (game.reels.update(deltaSeconds)) {
      game.changeState(new ResultState());
    }
  }

  onSpin(): void {}
}

export class ResultState implements GameState {
  private elapsed = 0;
  private readonly duration = 1.8;

  enter(game: GameStateContext): void {
    game.ui.showResult();
  }

  update(game: GameStateContext, deltaSeconds: number): void {
    this.elapsed += deltaSeconds;
    if (this.elapsed >= this.duration) {
      game.changeState(new IdleState());
    }
  }

  onSpin(): void {}
}
