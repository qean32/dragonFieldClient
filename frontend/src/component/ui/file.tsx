import { getStaticUrl } from "@/lib/func";

interface Props {
    url: string;
    className?: string;
}

const isImageUrl = (url: string) =>
    /\.(png|jpe?g|gif|webp|svg|bmp|avif)(\?.*)?$/i.test(url);

const getFileName = (url: string) => {
    try {
        const clean = url.split("?")[0];
        return decodeURIComponent(clean.split("/").pop() || "Файл");
    } catch {
        return "Файл";
    }
};

export const File = ({ url }: Props) => {
    const fullUrl = getStaticUrl(url);
    const isImage = isImageUrl(url);
    const fileName = getFileName(url);

    if (isImage) {
        return (
            <a
                key={url}
                href={fullUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-40 overflow-hidden rounded-lg bg-dark-card"
            >
                <img
                    src={fullUrl}
                    alt={fileName}
                    className="aspect-4/3 h-full w-full object-cover"
                />
            </a>
        );
    }
    return (
        <a
            key={url}
            href={fullUrl}
            target="_blank"
            rel="noopener noreferrer"
            download
            className="flex items-center gap-2 rounded-lg border border-white/10 bg-dark-card px-3 py-2 transition-colors hover:border-white/30 hover:bg-white/5"
        >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-white/5">
                <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-smoke-muted"
                >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                </svg>
            </div>
            <span className="truncate text-sm text-smoke">{fileName}</span>
        </a>
    );
}
