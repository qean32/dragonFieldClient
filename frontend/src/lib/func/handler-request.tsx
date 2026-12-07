import { toast_ } from "@/lib/func";
import { authService } from "@/service";

type ParsedError = { code: string; message: string };

function parseWailsError(e: unknown): ParsedError {
    const raw = e instanceof Error ? e.message : String(e);
    const m = raw.match(/^([A-Za-z][\w]*):\s*([\s\S]*)$/);
    if (m) return { code: m[1], message: m[2] };
    return { code: "Unknown", message: raw };
}

type ArgsType<T, R> = {
    fetch: (data: T) => Promise<R>;
    data: T;
    callback?: (data: R) => void;
    errcallback?: () => void;
};

export const handleRequest = async <T, R>({
    data,
    fetch,
    callback = () => { },
    errcallback = () => { },
}: ArgsType<T, R>): Promise<R | undefined> => {
    const run = async (retried: boolean): Promise<R | undefined> => {
        try {
            const response = await fetch(data);
            console.log(response)
            callback(response);
            return response;
        } catch (err) {
            const { code, message } = parseWailsError(err);

            if (code === "Unauthenticated" && !retried) {
                try {
                    await authService.refresh();
                } catch (refreshErr) {
                    console.error("refresh failed:", refreshErr);
                    errcallback();
                    toast_(message);
                    return undefined;
                }
                return run(true);
            }

            console.error("error:", code, message);
            errcallback();
            toast_(message);
            return undefined;
        }
    };

    return run(false);
};
