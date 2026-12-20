import { Container, Graphics } from 'pixi.js';
import { type SymbolData } from '../assets/assets';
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
	private symbols: SymbolData[] = [];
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

		this.symbols = [randomSymbol(), randomSymbol(), randomSymbol()];
		for (let row = 0; row < 3; row += 1) {
			const tile = new Symbol(this.symbols[row]!, TILE_WIDTH, TILE_HEIGHT);
			tile.position.set(PADDING, PADDING + row * (TILE_HEIGHT + TILE_GAP));
			this.tiles.push(tile);
			this.addChild(tile);
		}
	}

	get isSpinning(): boolean {
		return this.spinning;
	}

	// get middleSymbol(): SymbolData {
	// 	return this.symbols[1]!;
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
            const firstSymbol = this.symbols.shift()!;
            const newSymbols = [...this.symbols, firstSymbol];
			this.setSymbols(newSymbols);
		}

		if (this.elapsed >= this.spinDuration) {
			this.spinning = false;
			const firstSymbol = this.symbols.shift()!;
            const newSymbols = [...this.symbols, firstSymbol];
			this.setSymbols(newSymbols);
		}
	}

	layout(x: number, y: number): void {
		this.position.set(x, y);
	}

	private setSymbols(symbols: SymbolData[]): void {
		this.symbols = symbols;
		this.tiles.forEach((tile, index) => tile.create(symbols[index]!, TILE_WIDTH, TILE_HEIGHT));
	}
}
