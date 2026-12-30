import {
    useState,
    useEffect,
    useCallback,
} from "react";

import type { Release } from "../types/release";
import { getAllReleases } from "../lib/releases";

export function useReleases() {
    const [releases, setReleases] = useState<Release[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const refresh = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            const data = await getAllReleases();
            setReleases(data);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to load releases"
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void refresh();
    }, [refresh]);

    return {
        releases,
        loading,
        error,
        refresh,
    };
}