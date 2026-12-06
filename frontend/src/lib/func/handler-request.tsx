import { toast_ } from "@/lib/func";
import { authService } from "@/service";

type ParsedError = { code: string; message: string };

function parseWailsError(e: unknown): ParsedError {
    const raw = e instanceof Error ? e.message : String(e);
    const m = raw.match(/^(\w+):\s*(.*)$/);
    if (m) return { code: m[1], message: m[2] };

    return { code: 'Unknown', message: raw };
}

type ArgsType<T, R> = {
    fetch: (data: T) => Promise<R>
    data: T
    callback?: (data: R) => void,
    errcallback?: () => void,
}

export const handleRequest = async <T, R>({
    data,
    fetch,
    callback = () => { },
    errcallback = () => { },
}: ArgsType<T, R>) => {
    try {
        const response = await fetch(data)
        callback(response)
        return response
    } catch (err) {
        const { code, message } = parseWailsError(err);
        if (code == "Unauthenticated") {
            authService.refresh()
        }
        console.log('error: ', code, message);
        errcallback()
        toast_(message)
    }
}
