import { useEffect } from "react";
import { useStat } from "./use-stat";
import { handleRequest } from "../func";
import { statService } from "@/service";
import type { StatKitListResult, StatListResult } from "@/bindings/dfclient/pkg/service";

export const useTrySetStats = () => {
    const { setStats, setStatKits } = useStat();

    useEffect(() => {
        handleRequest<null, StatListResult>({
            data: null,
            fetch: () => statService.listStats({ take: 1000 }),
            callback: (data) => {
                // @ts-ignore
                setStats(data.data ?? data.stats ?? []);
            },
        });

        handleRequest<null, StatKitListResult>({
            data: null,
            fetch: () => statService.listStatKits({ take: 1000 }),
            callback: (data) => {
                // @ts-ignore
                setStatKits(data.data ?? data.statKits ?? []);
            },
        });
    }, [setStats, setStatKits]);
};
