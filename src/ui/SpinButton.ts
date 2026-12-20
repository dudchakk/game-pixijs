import { Container, Graphics, Text } from 'pixi.js';

/** Owns button visuals and pointer input; game rules stay in Game. */
export class SpinButton extends Container {
	private readonly background = new Graphics();
	private readonly labelText = new Text({
		text: 'SPIN',
		style: { fill: '#ffffff', fontFamily: 'Arial', fontSize: 22, fontWeight: 'bold' },
	});
	private enabled = true;

	constructor(onPress: () => void) {
		super();
		this.labelText.anchor.set(0.5);
		this.labelText.position.set(82, 27);
		this.addChild(this.background, this.labelText);
		this.draw();
		this.eventMode = 'static';
		this.cursor = 'pointer';
		this.on('pointerdown', () => {
			if (this.enabled) onPress();
		});
	}

	setEnabled(enabled: boolean): void {
		this.enabled = enabled;
		this.eventMode = enabled ? 'static' : 'none';
		this.cursor = enabled ? 'pointer' : 'default';
		this.draw();
	}

	private draw(): void {
		this.background
			.clear()
			.roundRect(0, 0, 164, 54, 18)
			.fill(this.enabled ? 0x2563eb : 0x64748b)
			.stroke({ color: 0xffffff, alpha: 0.9, width: 2 });
	}
}
