import { Application, Assets } from 'pixi.js';
import { Game } from './game/Game';
import { FLOWER_SPRITESHEET, FLOWER_SPRITESHEET_URL } from './assets/assets';

(async () => {
    const appContainer = document.getElementById('app');
    if (!appContainer) throw new Error('Missing #app mount element');

    const app = new Application();
    await app.init({
        resizeTo: appContainer,
        background: '#0f172a',
        antialias: true,
    });

    Assets.add({ alias: FLOWER_SPRITESHEET, src: FLOWER_SPRITESHEET_URL });
    await Assets.load(FLOWER_SPRITESHEET);

    appContainer.appendChild(app.canvas);
    new Game(app);
})();