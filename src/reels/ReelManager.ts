import { Container } from 'pixi.js';
import { Reel } from './Reel';

const REEL_COUNT = 3;
const REEL_GAP = 16;

export class ReelManager extends Container {
	private readonly reels = Array.from({ length: REEL_COUNT }, () => new Reel());

	constructor() {
		super();
		this.addChild(...this.reels);
	}

	startSpin(): void {
		this.reels.forEach((reel, index) => reel.startSpin(1.1 + index * 0.45));
	}

	update(deltaSeconds: number): boolean {
		this.reels.forEach((reel) => reel.update(deltaSeconds));
		return this.reels.every((reel) => !reel.isSpinning);
	}

	// hasWinningLine(): boolean {
	// 	const [first, ...others] = this.reels.map((reel) => reel.middleSymbol.label);
	// 	return others.every((symbol) => symbol === first);
	// }

	layout(screenWidth: number, screenHeight: number): void {
		const reelWidth = this.reels[0]!.widthInPixels;
		const reelHeight = this.reels[0]!.heightInPixels;
		const totalWidth = REEL_COUNT * reelWidth + (REEL_COUNT - 1) * REEL_GAP;
		const startX = (screenWidth - totalWidth) / 2;
		const startY = (screenHeight - reelHeight) / 2 - 35;
		this.reels.forEach((reel, index) => reel.layout(startX + index * (reelWidth + REEL_GAP), startY));
	}
}
