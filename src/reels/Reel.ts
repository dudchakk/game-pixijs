import { Container, Graphics } from 'pixi.js';
import { randomSymbol, Symbol } from './Symbol';

const TILE_WIDTH = 96;
const TILE_HEIGHT = 62;
const TILE_GAP = 16;
const PADDING = 10;
const ROLL_INTERVAL = 0.25;

export class Reel extends Container {
	readonly widthInPixels = TILE_WIDTH + PADDING * 2;
	readonly heightInPixels = TILE_HEIGHT * 3 + TILE_GAP * 2 + PADDING * 2;
	private readonly tiles: Symbol[] = [];
	private spinDuration = 0;
	private elapsed = 0;
	private rollTime = 0;
	private spinning = false;

	constructor() {
		super();
		const frame = new Graphics()
			.roundRect(0, 0, this.widthInPixels, this.heightInPixels, 18)
			.fill({ color: 0x172554, alpha: 0.96 });
		this.addChild(frame);

		for (let row = 0; row < 3; row += 1) {
			const tile = new Symbol(randomSymbol(), TILE_WIDTH, TILE_HEIGHT);
			tile.position.set(PADDING, PADDING + row * (TILE_HEIGHT + TILE_GAP));
			this.tiles.push(tile);
			this.addChild(tile);
		}
	}

	get isSpinning(): boolean {
		return this.spinning;
	}

	// get middleSymbol(): string {
	// 	return this.tiles[1]!.symbolData;
	// }

	startSpin(duration: number): void {
		this.spinDuration = duration;
		this.elapsed = 0;
		this.rollTime = 0;
		this.spinning = true;
	}

	update(deltaSeconds: number): void {
		if (!this.spinning) return;

		this.elapsed += deltaSeconds;
		this.rollTime += deltaSeconds;
		while (this.rollTime >= ROLL_INTERVAL) {
			this.rollTime -= ROLL_INTERVAL;
			this.rotateSymbols();
		}

		if (this.elapsed >= this.spinDuration) {
			this.spinning = false;
			this.rotateSymbols();
		}
	}

	layout(x: number, y: number): void {
		this.position.set(x, y);
	}

	private rotateSymbols(): void {
		const [top, middle, bottom] = this.tiles;
		const topSymbol = top!.symbolData;
		const middleSymbol = middle!.symbolData;
		const bottomSymbol = bottom!.symbolData;

		top!.setSymbol(middleSymbol, TILE_WIDTH, TILE_HEIGHT);
		middle!.setSymbol(bottomSymbol, TILE_WIDTH, TILE_HEIGHT);
		bottom!.setSymbol(topSymbol, TILE_WIDTH, TILE_HEIGHT);
	}
}
