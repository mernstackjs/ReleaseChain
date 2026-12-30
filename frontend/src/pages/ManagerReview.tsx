import { useState } from "react";
import {
    ShieldAlert,
    ShieldCheck,
    UserCheck,
    Fingerprint,
} from "lucide-react";

import { useWallet } from "../hooks/useWallet";
import { useReleases } from "../hooks/useReleases";
import { submitManagerDecision } from "../lib/releases";
import StatusBadge from "../components/ui/StatusBadge";

export default function ManagerReview() {
    const { account, role } = useWallet();

    const {
        releases,
        loading,
        error: loadError,
        refresh,
    } = useReleases();

    const [processing, setProcessing] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const pendingReleases = releases.filter(
        (release) => release.status === 1
    );

    async function handleDecision(
        releaseId: bigint,
        approved: boolean
    ) {
        if (!account || role !== "Manager") return;

        setProcessing(true);
        setError("");
        setMessage("");

        try {
            await submitManagerDecision(
                account,
                releaseId,
                approved
            );

            setMessage(
                approved
                    ? "Release successfully approved."
                    : "Release rejected by manager."
            );

            await refresh();
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Manager decision failed"
            );
        } finally {
            setProcessing(false);
        }
    }

    if (role !== "Manager") {
        return (
            <div className="rounded-xl border border-border bg-surface/40 p-12 text-center">
                <ShieldAlert
                    size={40}
                    className="mx-auto mb-4 text-amber-400"
                />

                <h2 className="text-xl font-semibold">
                    Manager Access Required
                </h2>

                <p className="mt-2 text-muted">
                    Only managers can make final release decisions.
                </p>
            </div>
        );
    }

    return (
        <section className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold">
                    Manager Review
                </h1>

                <p className="mt-2 text-muted">
                    Review QA-approved releases and make final decisions.
                </p>
            </div>

            {message && (
                <p
                    role="status"
                    className="rounded-lg bg-emerald-500/10 p-4 text-emerald-400"
                >
                    {message}
                </p>
            )}

            {(error || loadError) && (
                <p
                    role="alert"
                    className="break-words rounded-lg bg-red-500/10 p-4 text-red-400"
                >
                    {error || loadError}
                </p>
            )}

            {loading && (
                <p className="text-muted">
                    Loading releases...
                </p>
            )}

            {!loading &&
                !loadError &&
                pendingReleases.length === 0 && (
                    <div className="rounded-xl border border-border p-12 text-center">
                        <UserCheck
                            size={40}
                            className="mx-auto mb-4 text-muted"
                        />

                        <p>No releases awaiting manager approval.</p>
                    </div>
                )}

            {pendingReleases.map((release) => (
                <div
                    key={release.id.toString()}
                    className="space-y-6 rounded-xl border border-border bg-surface/40 p-6"
                >
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-xl font-semibold">
                                {release.version}
                            </h2>

                            <p className="mt-1 text-sm text-muted">
                                Release #{release.id.toString()}
                            </p>
                        </div>

                        <StatusBadge status={release.status} />
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                        <div className="rounded-lg border border-border bg-background p-4">
                            <p className="mb-2 text-xs text-muted">
                                Developer
                            </p>

                            <p className="break-all font-mono text-sm">
                                {release.developer}
                            </p>
                        </div>

                        <div className="rounded-lg border border-border bg-background p-4">
                            <p className="mb-2 text-xs text-muted">
                                QA Approver
                            </p>

                            <p className="break-all font-mono text-sm">
                                {release.qaApprover}
                            </p>
                        </div>
                    </div>

                    <div className="rounded-lg border border-border bg-background p-4">
                        <div className="mb-3 flex items-center gap-2">
                            <Fingerprint
                                size={20}
                                className="text-indigo-400"
                            />

                            <span className="text-sm font-medium">
                                Registered Artifact Hash
                            </span>
                        </div>

                        <p className="break-all font-mono text-xs text-muted">
                            {release.artifactHash}
                        </p>
                    </div>

                    <div className="flex items-start gap-3 rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-4">
                        <ShieldCheck
                            size={22}
                            className="shrink-0 text-emerald-400"
                        />

                        <div>
                            <p className="font-medium text-emerald-400">
                                QA Approval Recorded
                            </p>

                            <p className="mt-1 text-sm text-muted">
                                The blockchain records a QA approval.
                                This does not independently prove that
                                software testing was performed.
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <button
                            disabled={processing || loading}
                            onClick={() =>
                                void handleDecision(release.id, true)
                            }
                            className="flex-1 rounded-lg bg-emerald-600 px-4 py-3 font-semibold disabled:opacity-40"
                        >
                            {processing
                                ? "Processing..."
                                : "Final Approval"}
                        </button>

                        <button
                            disabled={processing || loading}
                            onClick={() =>
                                void handleDecision(release.id, false)
                            }
                            className="flex-1 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 font-semibold text-red-400 disabled:opacity-40"
                        >
                            Reject Release
                        </button>
                    </div>
                </div>
            ))}
        </section>
    );
}