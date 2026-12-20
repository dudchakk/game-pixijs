import { Assets, Container, Graphics, Sprite, type Spritesheet } from 'pixi.js';
import { FLOWER_SPRITESHEET, SYMBOLS, type SymbolData } from '../assets/assets';

export function randomSymbol(): SymbolData {
	return SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]!;
}

export class Symbol extends Container {
	private readonly sprite = new Sprite();
	private readonly maskGraphic = new Graphics();
	private symbolName: SymbolData;

	constructor(symbol: SymbolData, width: number, height: number) {
		super();
		this.symbolName = symbol;
		this.sprite.anchor.set(0.5);
		this.addChild(this.sprite, this.maskGraphic);
		this.sprite.mask = this.maskGraphic;
		this.updateTexture(width, height);
	}

	get symbolData(): SymbolData {
		return this.symbolName;
	}

	setSymbol(symbol: SymbolData, width: number, height: number): void {
		this.symbolName = symbol;
		this.updateTexture(width, height);
	}

	private updateTexture(width: number, height: number): void {
		const spritesheet = Assets.get<Spritesheet>(FLOWER_SPRITESHEET);
		const texture = spritesheet.textures[this.symbolName];
		if (!texture) {
			throw new Error(`Missing '${this.symbolName}' frame in the flower spritesheet`);
		}

		this.sprite.texture = texture;
		this.sprite.scale.set(Math.min(0.25 + width / texture.width, 0.25 + height / texture.height));
		this.sprite.position.set(width / 2, height / 2);
		const maskWidth = Math.min(width, height);
		const maskHeight = maskWidth / 2;
		this.maskGraphic
			.clear()
			.roundRect((width - maskWidth) / 2, (height - maskHeight) / 2, maskWidth, maskHeight, 8)
			.fill({ color: 0xffffff });
	}
}
