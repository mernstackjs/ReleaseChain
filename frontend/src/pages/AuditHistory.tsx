import { useState } from "react";
import { getErrorMessage } from "../lib/errors";
import {
    History,
    RefreshCw,
    ShieldCheck,
    UserRound,
    Package,
    UserCheck,
    Copy,
} from "lucide-react";

import { useAudit } from "../hooks/useAudit";

const eventIcons = {
    RoleAssigned: UserRound,
    RoleRevoked: UserRound,
    ReleaseRegistered: Package,
    QADecision: ShieldCheck,
    ManagerDecision: UserCheck,
};

export default function AuditHistory() {
    const { events, loading, error, refresh } =
        useAudit();

    const [filter, setFilter] = useState("all");
    const [copied, setCopied] = useState("");
    const [copyError, setCopyError] = useState("");

    const filteredEvents = events.filter(
        (event) =>
            filter === "all" ||
            event.eventName === filter
    );

    async function copyHash(hash: string) {
        setCopyError("");

        try {
            await navigator.clipboard.writeText(hash);
            setCopied(hash);

            setTimeout(() => setCopied(""), 2000);
        } catch (err) {
            setCopyError(getErrorMessage(err));
        }
    }

    return (
        <section className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">
                        Audit History
                    </h1>

                    <p className="mt-2 text-muted">
                        Explore recorded blockchain events and release decisions.
                    </p>
                </div>

                <button
                    disabled={loading}
                    onClick={() => void refresh()}
                    className="flex items-center gap-2 rounded-lg border border-border px-4 py-3 text-sm disabled:opacity-50"
                >
                    <RefreshCw
                        size={18}
                        className={loading ? "animate-spin" : ""}
                    />
                    Refresh
                </button>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-xl border border-border bg-surface/40 p-5">
                    <p className="text-sm text-muted">
                        Total Events
                    </p>

                    <h2 className="mt-3 text-3xl font-bold">
                        {events.length}
                    </h2>
                </div>

                <div className="rounded-xl border border-border bg-surface/40 p-5">
                    <p className="text-sm text-muted">
                        Release Registrations
                    </p>

                    <h2 className="mt-3 text-3xl font-bold">
                        {
                            events.filter(
                                (event) =>
                                    event.eventName === "ReleaseRegistered"
                            ).length
                        }
                    </h2>
                </div>

                <div className="rounded-xl border border-border bg-surface/40 p-5">
                    <p className="text-sm text-muted">
                        Approval Decisions
                    </p>

                    <h2 className="mt-3 text-3xl font-bold">
                        {
                            events.filter(
                                (event) =>
                                    event.eventName === "QADecision" ||
                                    event.eventName === "ManagerDecision"
                            ).length
                        }
                    </h2>
                </div>
            </div>

            <div className="rounded-xl border border-border bg-surface/40">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border p-6">
                    <h2 className="text-lg font-semibold">
                        Activity Timeline
                    </h2>

                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="rounded-lg border border-border bg-background px-4 py-2 text-sm"
                    >
                        <option value="all">All Events</option>
                        <option value="RoleAssigned">Role Assigned</option>
                        <option value="RoleRevoked">Role Revoked</option>
                        <option value="ReleaseRegistered">
                            Release Registered
                        </option>
                        <option value="QADecision">QA Decision</option>
                        <option value="ManagerDecision">
                            Manager Decision
                        </option>
                    </select>
                </div>

                {loading ? (
                    <p className="p-12 text-center text-muted">
                        Loading blockchain events...
                    </p>
                ) : error ? (
                    <p role="alert" className="break-words p-6 text-red-400">
                        {error}
                    </p>
                ) : filteredEvents.length === 0 ? (
                    <div className="p-12 text-center">
                        <History
                            size={40}
                            className="mx-auto mb-4 text-muted"
                        />

                        <p>No audit events found.</p>
                    </div>
                ) : (
                    <div className="divide-y divide-border">
                        {filteredEvents.map((event) => {
                            const Icon =
                                eventIcons[
                                event.eventName as keyof typeof eventIcons
                                ] ?? History;

                            const isRoleEvent =
                                event.eventName === "RoleAssigned" ||
                                event.eventName === "RoleRevoked";

                            return (
                                <div
                                    key={event.id}
                                    className="flex gap-4 p-6"
                                >
                                    <div className="h-fit rounded-xl bg-indigo-500/10 p-3 text-indigo-400">
                                        <Icon size={22} />
                                    </div>

                                    <div className="min-w-0 flex-1 space-y-3">
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <h3 className="font-semibold">
                                                {event.description}
                                            </h3>

                                            <span className="text-xs text-muted">
                                                {new Date(
                                                    Number(event.timestamp) * 1000
                                                ).toLocaleString()}
                                            </span>
                                        </div>

                                        <p className="break-all font-mono text-xs text-muted">
                                            {isRoleEvent
                                                ? "Affected wallet"
                                                : "Actor"}: {event.actor}
                                        </p>

                                        {event.releaseId !== undefined && (
                                            <p className="text-sm text-indigo-400">
                                                Release #{event.releaseId.toString()}
                                            </p>
                                        )}

                                        <div className="rounded-lg border border-border bg-background p-3">
                                            <p className="mb-2 text-xs text-muted">
                                                Transaction Hash
                                            </p>

                                            <div className="flex items-center gap-3">
                                                <p className="min-w-0 flex-1 break-all font-mono text-xs">
                                                    {event.transactionHash}
                                                </p>

                                                <button
                                                    aria-label="Copy transaction hash"
                                                    onClick={() =>
                                                        void copyHash(event.transactionHash)
                                                    }
                                                    className="text-indigo-400"
                                                >
                                                    {copied === event.transactionHash
                                                        ? "Copied"
                                                        : <Copy size={16} />}
                                                </button>
                                            </div>

                                            <p className="mt-2 text-xs text-muted">
                                                Block #{event.blockNumber.toString()}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                {copyError && (
                    <p role="alert" className="p-4 text-sm text-red-400">
                        {copyError}
                    </p>
                )}
            </div>
        </section>
    );
}