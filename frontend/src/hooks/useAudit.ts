import {
    useState,
    useEffect,
    useCallback,
} from "react";

import type { AuditEvent } from "../types/audit";
import { getAuditHistory } from "../lib/audit";

export function useAudit() {
    const [events, setEvents] = useState<AuditEvent[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const refresh = useCallback(async () => {
        setLoading(true);
        setError("");

        try {
            const data = await getAuditHistory();
            setEvents(data);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to load audit history"
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void refresh();
    }, [refresh]);

    return {
        events,
        loading,
        error,
        refresh,
    };
}