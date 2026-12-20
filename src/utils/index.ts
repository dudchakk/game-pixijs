export function getRandomRgbColor() {
    const randomRGB = [
        Math.floor(Math.random() * 255),
        Math.floor(Math.random() * 255),
        Math.floor(Math.random() * 255),
    ];
    const color = `rgb(${randomRGB[0]},${randomRGB[1]},${randomRGB[2]})`;
    return color;
}

export function getSizePreservingAspectRatio(
    originalWidth: number,
    originalHeight: number,
    targetValue: number,
    targetDimension: 'width' | 'height' = 'width'
): { width: number; height: number } {
    if (originalWidth <= 0 || originalHeight <= 0) {
        return { width: 0, height: 0 };
    }

    if (targetDimension === 'width') {
        const aspectRatio = targetValue / originalWidth;
        return { width: targetValue, height: originalHeight * aspectRatio };
    }

    const aspectRatio = targetValue / originalHeight;
    return { width: originalWidth * aspectRatio, height: targetValue };
}
