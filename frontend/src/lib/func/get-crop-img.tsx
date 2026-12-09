function getRadianAngle(degreeValue: number) {
    return (degreeValue * Math.PI) / 180;
}

function loadImage(src: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
    });
}

export async function getCroppedImg(
    imageSrc: string,
    crop: { x: number; y: number; width: number; height: number },
    rotation = 0,
): Promise<string> {
    const image = await loadImage(imageSrc);

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('No 2d context');

    canvas.width = Math.round(crop.width);
    canvas.height = Math.round(crop.height);

    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(getRadianAngle(rotation));
    ctx.translate(-canvas.width / 2, -canvas.height / 2);

    // crop.x/y/width/height — уже в натуральных пикселях
    ctx.drawImage(
        image,
        crop.x,
        crop.y,
        crop.width,
        crop.height,
        0,
        0,
        canvas.width,
        canvas.height,
    );

    ctx.restore();

    return new Promise((resolve, reject) => {
        canvas.toBlob((file) => {
            if (file) resolve(URL.createObjectURL(file));
            else reject(new Error('Canvas toBlob failed'));
        }, 'image/png');
    });
}
