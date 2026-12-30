import { useState, useEffect, useCallback } from "react";
import { getAuditHistory } from "../lib/audit";
import { getErrorMessage } from "../lib/errors";
import type { AuditEvent } from "../types/audit";

export function useAudit() {
    const [events, setEvents] = useState<AuditEvent[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const refresh = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            setEvents(await getAuditHistory());
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        let active = true;

        getAuditHistory()
            .then((data) => {
                if (active) setEvents(data);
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

    return { events, loading, error, refresh };
}