import { useState } from "react";
import {
    UploadCloud,
    Fingerprint,
    PackagePlus,
    ShieldAlert,
    CircleCheck,
} from "lucide-react";

import type { Hex } from "viem";

import { useWallet } from "../hooks/useWallet";
import { calculateFileHash } from "../lib/hash";
import { registerRelease } from "../lib/releases";

export default function CreateRelease() {
    const { account, role } = useWallet();

    const [version, setVersion] = useState("");
    const [file, setFile] = useState<File | null>(null);
    const [artifactHash, setArtifactHash] =
        useState<Hex | null>(null);

    const [hashing, setHashing] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [transactionHash, setTransactionHash] =
        useState<Hex | null>(null);

    async function handleFile(selectedFile: File) {
        setFile(selectedFile);
        setArtifactHash(null);
        setTransactionHash(null);
        setError("");
        setHashing(true);

        try {
            const hash = await calculateFileHash(selectedFile);
            setArtifactHash(hash);
        } catch {
            setError("Unable to calculate artifact hash.");
        } finally {
            setHashing(false);
        }
    }

    async function handleSubmit() {
        if (
            !account ||
            role !== "Developer" ||
            !version.trim() ||
            !artifactHash
        ) {
            return;
        }

        setLoading(true);
        setError("");
        setTransactionHash(null);

        try {
            const hash = await registerRelease(
                account,
                version.trim(),
                artifactHash
            );

            setTransactionHash(hash);
            setVersion("");
            setFile(null);
            setArtifactHash(null);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Registration failed"
            );
        } finally {
            setLoading(false);
        }
    }

    if (role !== "Developer") {
        return (
            <div className="rounded-xl border border-border bg-surface/40 p-12 text-center">
                <ShieldAlert
                    size={42}
                    className="mx-auto mb-4 text-amber-400"
                />

                <h2 className="text-xl font-semibold">
                    Developer Access Required
                </h2>

                <p className="mt-2 text-muted">
                    Only developers can register software releases.
                </p>
            </div>
        );
    }

    return (
        <section className="max-w-4xl space-y-8">
            <div>
                <h1 className="text-3xl font-bold">
                    Create Release
                </h1>

                <p className="mt-2 text-muted">
                    Register a software artifact on the blockchain.
                </p>
            </div>

            <div className="space-y-6 rounded-xl border border-border bg-surface/40 p-6">
                <div className="flex items-center gap-3">
                    <PackagePlus className="text-indigo-400" />

                    <h2 className="text-lg font-semibold">
                        Release Information
                    </h2>
                </div>

                <div>
                    <label className="mb-2 block text-sm text-muted">
                        Release Version
                    </label>

                    <input
                        value={version}
                        disabled={loading}
                        onChange={(e) => setVersion(e.target.value)}
                        placeholder="e.g. v1.0.0"
                        className="w-full rounded-lg border border-border bg-background p-3 outline-none focus:border-primary"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm text-muted">
                        Software Artifact
                    </label>

                    <label className="flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-border bg-background/50 p-10 hover:border-primary">
                        <UploadCloud
                            size={42}
                            className="mb-4 text-indigo-400"
                        />

                        <p className="font-medium">
                            {file ? file.name : "Click to select artifact"}
                        </p>

                        <p className="mt-2 text-sm text-muted">
                            The file stays in your browser.
                        </p>

                        <input
                            type="file"
                            className="hidden"
                            disabled={loading || hashing}
                            onChange={(e) => {
                                const selected = e.target.files?.[0];

                                if (selected) {
                                    void handleFile(selected);
                                }
                            }}
                        />
                    </label>
                </div>

                <div className="rounded-lg border border-border bg-background p-4">
                    <div className="mb-3 flex items-center gap-2">
                        <Fingerprint
                            size={20}
                            className="text-indigo-400"
                        />

                        <span className="text-sm font-medium">
                            SHA-256 Artifact Hash
                        </span>
                    </div>

                    <p className="break-all font-mono text-sm text-muted">
                        {hashing
                            ? "Calculating hash..."
                            : artifactHash ?? "No artifact selected"}
                    </p>
                </div>

                <button
                    disabled={
                        loading ||
                        hashing ||
                        !version.trim() ||
                        !artifactHash
                    }
                    onClick={() => void handleSubmit()}
                    className="w-full rounded-lg bg-primary px-5 py-3 font-semibold hover:bg-indigo-500 disabled:opacity-50"
                >
                    {loading
                        ? "Registering on blockchain..."
                        : "Register Release"}
                </button>

                {error && (
                    <p role="alert" className="break-words text-sm text-red-400">
                        {error}
                    </p>
                )}

                {transactionHash && (
                    <div
                        role="status"
                        className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-4"
                    >
                        <div className="flex items-center gap-2 text-emerald-400">
                            <CircleCheck size={20} />
                            Release registered successfully
                        </div>

                        <p className="mt-3 break-all font-mono text-xs text-muted">
                            Transaction: {transactionHash}
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
}