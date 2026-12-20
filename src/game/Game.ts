import { Container, type Application } from 'pixi.js';
import { IdleState, type GameState } from './GameState';
import { ReelManager } from '../reels/ReelManager';
import { GameUI } from '../ui/GameUi';

export class Game {
	readonly reels: ReelManager;
	readonly ui: GameUI;
	private readonly root = new Container();
	private state: GameState = new IdleState();
	private lastWidth = 0;
	private lastHeight = 0;

	constructor(private readonly app: Application) {
		this.reels = new ReelManager();
		this.ui = new GameUI(() => this.state.onSpin(this));

		this.root.addChild(this.reels, this.ui);
		this.app.stage.addChild(this.root);
		this.app.ticker.add((ticker) => this.update(ticker.deltaMS / 1000));
		this.state.enter(this);
		this.layout();
	}

	changeState(nextState: GameState): void {
		this.state = nextState;
		this.state.enter(this);
	}

	private update(deltaSeconds: number): void {
		if (this.app.screen.width !== this.lastWidth || this.app.screen.height !== this.lastHeight) {
			this.layout();
		}

		this.state.update(this, deltaSeconds);
	}

	private layout(): void {
		this.lastWidth = this.app.screen.width;
		this.lastHeight = this.app.screen.height;
		this.reels.layout(this.lastWidth, this.lastHeight);
		this.ui.layout(this.lastWidth, this.lastHeight);
	}
}
