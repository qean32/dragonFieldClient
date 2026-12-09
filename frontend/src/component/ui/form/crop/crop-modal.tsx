import { useCallback, useState } from 'react';
import Cropper, { type Area } from 'react-easy-crop';
import { Button } from '@/component/ui';
import { getCroppedImg } from '@/lib/func';

interface Props {
    blob: string;
    onCropped: (file: File) => void;
    onCancel: () => void;
    aspect?: number;
}

const DEFAULT_CROP = { x: 0, y: 0 };

export const CropModal = ({ blob, onCropped, onCancel, aspect = 2 / 3 }: Props) => {
    const [crop, setCrop] = useState(DEFAULT_CROP);
    const [zoom, setZoom] = useState(1);
    const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);

    const onCropComplete = useCallback((_: Area, croppedAreaPixels: Area) => {
        setCroppedAreaPixels(croppedAreaPixels);
    }, []);

    const cropHandler = useCallback(async () => {
        if (!croppedAreaPixels) return;

        try {
            // Передаём URL (blob) и координаты кропа — без HTMLImageElement
            const blobUrl = await getCroppedImg(blob, croppedAreaPixels);
            const res = await fetch(blobUrl);
            const file = new File([await res.blob()], 'cropped.png', {
                type: 'image/png',
            });
            URL.revokeObjectURL(blobUrl);
            onCropped(file);
        } catch (e) {
            console.error(e);
            onCancel();
        }
    }, [blob, croppedAreaPixels, onCropped, onCancel]);

    return (
        <div className="flex flex-col gap-4">
            <div className="relative h-[60vh] w-full overflow-hidden rounded-lg bg-black">
                {blob && (
                    <Cropper
                        image={blob}
                        crop={crop}
                        zoom={zoom}
                        aspect={aspect}
                        cropShape="rect"
                        onCropChange={setCrop}
                        onZoomChange={setZoom}   // ← прямой setZoom
                        onCropComplete={onCropComplete}
                    />
                )}
            </div>

            <div className="flex justify-end gap-2">
                <Button variant="ghost" onClick={onCancel}>
                    Отмена
                </Button>
                <Button onClick={cropHandler} disabled={!croppedAreaPixels}>
                    Обрезать
                </Button>
            </div>
        </div>
    );
};
