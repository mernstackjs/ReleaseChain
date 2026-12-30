import { useState, useEffect, useCallback } from "react";
import { getAllReleases } from "../lib/releases";
import { getErrorMessage } from "../lib/errors";
import type { Release } from "../types/release";

export function useReleases() {
    const [releases, setReleases] = useState<Release[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const refresh = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            setReleases(await getAllReleases());
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        let active = true;

        getAllReleases()
            .then((data) => {
                if (active) setReleases(data);
            })
            .catch((err) => {
                if (active) setError(getErrorMessage(err));
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
        };
    }, []);

    return { releases, loading, error, refresh };
}