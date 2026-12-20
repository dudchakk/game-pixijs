export const FLOWER_SPRITESHEET = 'flowerSpritesheet';
export const FLOWER_SPRITESHEET_URL = `${import.meta.env.BASE_URL}assets/flowers-atlas.json`;

export const SYMBOLS = ['flowerIcon', 'watercolorBouquet', 'watercolorBouquetFlowers'] as const;
export type SymbolData = (typeof SYMBOLS)[number];