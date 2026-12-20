import { Container, Text } from 'pixi.js';
import type { GamePhase } from '../game/GameState';
import { SpinButton } from './SpinButton';

/** Presents status and the spin control, delegating interaction to SpinButton. */
export class GameUI extends Container {
	private readonly status = new Text({
		text: 'Ready to spin',
		style: { fill: '#ffffff', fontFamily: 'Arial', fontSize: 20, fontWeight: 'bold' },
	});
	private readonly spinButton: SpinButton;

	constructor(onSpin: () => void) {
		super();
		this.spinButton = new SpinButton(onSpin);
		this.status.anchor.set(0.5);
		this.addChild(this.status, this.spinButton);
	}

	setPhase(phase: GamePhase): void {
		this.spinButton.setEnabled(phase === 'idle');
		if (phase === 'idle') this.status.text = 'Ready to spin';
		if (phase === 'spinning') this.status.text = 'Spinning...';
	}

	showResult(): void {
		this.status.text = "Finished spinning";
	}

	layout(screenWidth: number, screenHeight: number): void {
		this.status.position.set(screenWidth / 2, screenHeight / 2 + 164);
		this.spinButton.position.set(screenWidth / 2 - 82, screenHeight / 2 + 192);
	}
}
