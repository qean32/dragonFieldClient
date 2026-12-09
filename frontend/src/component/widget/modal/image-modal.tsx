interface Props {
    src: string;
    alt: string;
    onClose: () => void;
}

export const ImageModal = ({ src, alt, onClose }: Props) => {
    return (
        <div
            className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/90"
            onClick={onClose}
        >
            <div
                className="relative z-10 w-full h-full flex items-center justify-center"
                onClick={(e) => e.stopPropagation()}
            >
                <img
                    src={src}
                    alt={alt}
                    className="max-w-[90vw] max-h-[90vh] w-auto h-auto object-contain rounded-lg shadow-2xl"
                />
            </div>
        </div>
    );
};
