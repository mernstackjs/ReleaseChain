import { useState } from "react";
import { ShieldCheck, ShieldAlert } from "lucide-react";
import { getErrorMessage } from "../lib/errors";
import { useWallet } from "../hooks/useWallet";
import { useReleases } from "../hooks/useReleases";
import { submitQADecision } from "../lib/releases";

import ArtifactVerification from "../components/releases/ArtifactVerification";
import StatusBadge from "../components/ui/StatusBadge";

export default function QAReview() {
    const { account, role } = useWallet();

    const {
        releases,
        loading,
        error: loadError,
        refresh,
    } = useReleases();

    const [verified, setVerified] =
        useState<Record<string, boolean>>({});

    const [processing, setProcessing] =
        useState(false);

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const pendingReleases = releases.filter(
        (release) => release.status === 0
    );

    async function handleDecision(
        releaseId: bigint,
        approved: boolean
    ) {
        if (!account || role !== "QA") return;

        if (
            approved &&
            !verified[`${account}-${releaseId.toString()}`]
        ) {
            setError("Verify the artifact before approving.");
            return;
        }

        setProcessing(true);
        setError("");
        setMessage("");

        try {
            await submitQADecision(
                account,
                releaseId,
                approved
            );

            setMessage(
                approved
                    ? "QA approval recorded successfully."
                    : "QA rejection recorded successfully."
            );

            await refresh();
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setProcessing(false);
        }
    }

    if (role !== "QA") {
        return (
            <div className="rounded-xl border border-border bg-surface/40 p-12 text-center">
                <ShieldAlert className="mx-auto mb-4 text-amber-400" size={40} />

                <h2 className="text-xl font-semibold">
                    QA Access Required
                </h2>

                <p className="mt-2 text-muted">
                    Only QA accounts can review software releases.
                </p>
            </div>
        );
    }

    return (
        <section className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold">
                    QA Review
                </h1>

                <p className="mt-2 text-muted">
                    Verify artifacts and record quality assurance decisions.
                </p>
            </div>

            {message && (
                <p role="status" className="rounded-lg bg-emerald-500/10 p-4 text-emerald-400">
                    {message}
                </p>
            )}

            {(error || loadError) && (
                <p role="alert" className="break-words rounded-lg bg-red-500/10 p-4 text-red-400">
                    {error || loadError}
                </p>
            )}

            {loading && (
                <p className="text-muted">
                    Loading releases...
                </p>
            )}

            {!loading && !loadError &&
                pendingReleases.length === 0 && (
                    <div className="rounded-xl border border-border p-12 text-center">
                        <ShieldCheck className="mx-auto mb-4 text-muted" size={40} />
                        <p>No releases awaiting QA review.</p>
                    </div>
                )}

            {pendingReleases.map((release) => (
                <div
                    key={`${account}-${release.id}`}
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

                    <div>
                        <p className="text-xs text-muted">
                            Registered by
                        </p>

                        <p className="mt-1 break-all font-mono text-sm">
                            {release.developer}
                        </p>
                    </div>

                    <ArtifactVerification
                        key={`${account}-${release.id.toString()}`}
                        expectedHash={release.artifactHash}
                        disabled={processing !== null}
                        onVerified={(value) =>
                            setVerified((previous) => ({
                                ...previous,
                                [`${account}-${release.id.toString()}`]: value,
                            }))
                        }
                    />

                    <div className="flex gap-3">
                        <button
                            disabled={
                                processing ||
                                !verified[`${account}-${release.id.toString()}`]
                            }
                            onClick={() =>
                                void handleDecision(release.id, true)
                            }
                            className="flex-1 rounded-lg bg-emerald-600 px-4 py-3 font-semibold disabled:opacity-40"
                        >
                            Approve Release
                        </button>

                        <button
                            disabled={processing}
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