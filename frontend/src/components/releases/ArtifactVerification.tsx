import { useState } from "react";
import {
    Fingerprint,
    CircleCheck,
    CircleX,
} from "lucide-react";

import type { Hex } from "viem";
import { calculateFileHash } from "../../lib/hash";

type Props = {
    expectedHash: Hex;
    onVerified: (verified: boolean) => void;
    disabled?: boolean;
};

export default function ArtifactVerification({
    expectedHash,
    onVerified,
    disabled,
}: Props) {
    const [fileName, setFileName] = useState("");
    const [actualHash, setActualHash] = useState<Hex | null>(null);
    const [verified, setVerified] = useState<boolean | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function verifyArtifact(file: File) {
        setLoading(true);
        setFileName(file.name);
        setActualHash(null);
        setVerified(null);
        setError("");
        onVerified(false);

        try {
            const hash = await calculateFileHash(file);

            const matches =
                hash.toLowerCase() === expectedHash.toLowerCase();

            setActualHash(hash);
            setVerified(matches);
            onVerified(matches);
        } catch {
            setError("Artifact verification failed.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="space-y-4 rounded-lg border border-border bg-background p-5">
            <div className="flex items-center gap-2">
                <Fingerprint className="text-indigo-400" />
                <h3 className="font-semibold">
                    Artifact Verification
                </h3>
            </div>

            <p className="text-sm text-muted">
                Select the artifact received for QA testing.
            </p>

            <input
                type="file"
                disabled={loading || disabled}
                onChange={(e) => {
                    const file = e.target.files?.[0];

                    if (file) {
                        void verifyArtifact(file);
                    }
                }}
                className="w-full text-sm text-muted file:mr-4 file:rounded-lg file:border-0 file:bg-primary file:px-4 file:py-2 file:text-white"
            />

            {fileName && (
                <p className="text-sm">{fileName}</p>
            )}

            <div>
                <p className="mb-1 text-xs text-muted">
                    Registered Hash
                </p>

                <p className="break-all font-mono text-xs">
                    {expectedHash}
                </p>
            </div>

            {actualHash && (
                <div>
                    <p className="mb-1 text-xs text-muted">
                        Calculated Hash
                    </p>

                    <p className="break-all font-mono text-xs">
                        {actualHash}
                    </p>
                </div>
            )}

            {loading && (
                <p className="text-sm text-muted">
                    Verifying artifact...
                </p>
            )}

            {verified === true && (
                <div className="flex items-center gap-2 text-sm text-emerald-400">
                    <CircleCheck size={18} />
                    Artifact hash matches
                </div>
            )}

            {verified === false && (
                <div className="flex items-center gap-2 text-sm text-red-400">
                    <CircleX size={18} />
                    Artifact hash does not match
                </div>
            )}

            {error && (
                <p role="alert" className="text-sm text-red-400">
                    {error}
                </p>
            )}
        </div>
    );
}