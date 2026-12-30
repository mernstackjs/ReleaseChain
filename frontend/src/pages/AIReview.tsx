import { useState } from "react";
import {
    Sparkles,
    LoaderCircle,
    ShieldAlert,
} from "lucide-react";

import { analyzeRelease } from "../lib/ai";
import { useReleases } from "../hooks/useReleases";

import type {
    ReviewRequest,
    AIReviewResult,
} from "../types/ai";

import AIAnalysisResult from "../components/ai/AIAnalysisResult";

const initialForm: ReviewRequest = {
    version: "",
    releaseNotes: "",
    codeChanges: "",
    testResults: "",
    knownIssues: "",
    securityConcerns: "",
};

const fields = [
    {
        name: "releaseNotes",
        label: "Release Notes",
        placeholder: "Describe the purpose of this release...",
        maxLength: 5000,
        required: true,
    },
    {
        name: "codeChanges",
        label: "Code Changes",
        placeholder: "Summarize implemented features and changes...",
        maxLength: 5000,
    },
    {
        name: "testResults",
        label: "Test Results",
        placeholder: "Describe automated and manual test results...",
        maxLength: 5000,
    },
    {
        name: "knownIssues",
        label: "Known Issues",
        placeholder: "Describe known bugs or limitations...",
        maxLength: 3000,
    },
    {
        name: "securityConcerns",
        label: "Security Concerns",
        placeholder: "Describe potential security risks...",
        maxLength: 3000,
    },
] as const;

export default function AIReview() {
    const { releases } = useReleases();

    const [form, setForm] =
        useState<ReviewRequest>(initialForm);

    const [result, setResult] =
        useState<AIReviewResult | null>(null);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    function updateField(
        name: keyof ReviewRequest,
        value: string
    ) {
        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));
    }

    async function handleAnalyze() {
        if (
            !form.version.trim() ||
            form.releaseNotes.trim().length < 10
        ) {
            setError(
                "Select a version and enter at least 10 characters of release notes."
            );
            return;
        }

        setLoading(true);
        setError("");
        setResult(null);

        try {
            const analysis = await analyzeRelease(form);
            setResult(analysis);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to complete analysis."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className="space-y-8">
            <div>
                <div className="flex items-center gap-3">
                    <Sparkles
                        size={30}
                        className="text-indigo-400"
                    />

                    <h1 className="text-3xl font-bold">
                        AI Release Review
                    </h1>
                </div>

                <p className="mt-2 text-muted">
                    Analyze release information and identify
                    potential risks using DeepSeek AI.
                </p>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-indigo-500/20 bg-indigo-500/10 p-5">
                <ShieldAlert className="shrink-0 text-indigo-400" />

                <p className="text-sm leading-relaxed text-muted">
                    AI provides advisory recommendations only.
                    Do not submit confidential source code,
                    credentials or personal information.
                    Human approvers remain responsible for
                    all release decisions.
                </p>
            </div>

            <div className="grid items-start gap-6 xl:grid-cols-2">
                <div className="space-y-6 rounded-xl border border-border bg-surface/40 p-6">
                    <h2 className="text-xl font-semibold">
                        Release Information
                    </h2>

                    <div>
                        <label className="mb-2 block text-sm text-muted">
                            Release Version
                        </label>

                        <select
                            value={form.version}
                            disabled={loading}
                            onChange={(e) =>
                                updateField(
                                    "version",
                                    e.target.value
                                )
                            }
                            className="w-full rounded-lg border border-border bg-background p-3"
                        >
                            <option value="">
                                Select release
                            </option>

                            {releases.map((release) => (
                                <option
                                    key={release.id.toString()}
                                    value={release.version}
                                >
                                    {release.version}
                                    {" — Release #"}
                                    {release.id.toString()}
                                </option>
                            ))}
                        </select>
                    </div>

                    {fields.map((field) => (
                        <div key={field.name}>
                            <label
                                htmlFor={field.name}
                                className="mb-2 block text-sm text-muted"
                            >
                                {field.label}
                            </label>

                            <textarea
                                id={field.name}
                                rows={4}
                                maxLength={field.maxLength}
                                disabled={loading}
                                value={form[field.name]}
                                placeholder={field.placeholder}
                                onChange={(e) =>
                                    updateField(
                                        field.name,
                                        e.target.value
                                    )
                                }
                                className="w-full resize-y rounded-lg border border-border bg-background p-3 text-sm outline-none focus:border-primary"
                            />
                        </div>
                    ))}

                    {error && (
                        <p
                            role="alert"
                            className="rounded-lg bg-red-500/10 p-4 text-sm text-red-400"
                        >
                            {error}
                        </p>
                    )}

                    <button
                        disabled={
                            loading ||
                            !form.version ||
                            form.releaseNotes.trim().length < 10
                        }
                        onClick={() => void handleAnalyze()}
                        className="flex w-full items-center justify-center gap-3 rounded-lg bg-primary px-5 py-4 font-semibold disabled:opacity-40"
                    >
                        {loading ? (
                            <LoaderCircle
                                className="animate-spin"
                                size={20}
                            />
                        ) : (
                            <Sparkles size={20} />
                        )}

                        {loading
                            ? "Analyzing Release..."
                            : "Analyze Release"}
                    </button>
                </div>

                <div>
                    {result ? (
                        <AIAnalysisResult result={result} />
                    ) : (
                        <div className="rounded-xl border border-border bg-surface/40 p-12 text-center">
                            {loading ? (
                                <LoaderCircle
                                    size={48}
                                    className="mx-auto mb-5 animate-spin text-indigo-400"
                                />
                            ) : (
                                <Sparkles
                                    size={48}
                                    className="mx-auto mb-5 text-indigo-400"
                                />
                            )}

                            <h2 className="text-lg font-semibold">
                                {loading
                                    ? "Analyzing Release"
                                    : "AI Analysis Results"}
                            </h2>

                            <p className="mt-3 text-sm text-muted">
                                {loading
                                    ? "DeepSeek is evaluating the submitted information."
                                    : "Complete the release information to generate an AI risk assessment."}
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}