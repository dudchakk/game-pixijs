import { Assets, Container, Sprite, type Spritesheet } from 'pixi.js';
import { FLOWER_SPRITESHEET, SYMBOLS, type SymbolData } from '../assets/assets';

export function randomSymbol(): SymbolData {
	return SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]!;
}

export class Symbol extends Container {
	private readonly sprite = new Sprite();

	constructor(symbol: SymbolData, width: number, height: number) {
		super();
		this.sprite.anchor.set(0.5);
		this.addChild(this.sprite);
		this.create(symbol, width, height);
	}

	create(symbol: SymbolData, width: number, height: number): void {
		const spritesheet = Assets.get<Spritesheet>(FLOWER_SPRITESHEET);
		const texture = spritesheet.textures[symbol];
		if (!texture) {
			throw new Error(`Missing '${symbol}' frame in the flower spritesheet`);
		}

		this.sprite.texture = texture;
		this.sprite.scale.set(Math.min(width / texture.width, height / texture.height));
		this.sprite.position.set(width / 2, height / 2);
	}
}
