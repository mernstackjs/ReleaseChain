import {
    Sparkles,
    ShieldAlert,
    ListChecks,
    CircleHelp,
    Lightbulb,
} from "lucide-react";

import type {
    AIReviewResult,
    Severity,
} from "../../types/ai";

const severityStyles: Record<Severity, string> = {
    info: "bg-blue-500/10 text-blue-400",
    low: "bg-emerald-500/10 text-emerald-400",
    medium: "bg-amber-500/10 text-amber-400",
    high: "bg-red-500/10 text-red-400",
    critical: "bg-red-600/20 text-red-300",
};

type Props = {
    result: AIReviewResult;
};

export default function AIAnalysisResult({
    result,
}: Props) {
    const { data, metadata } = result;

    return (
        <div className="space-y-6">
            <div className="rounded-xl border border-border bg-surface/40 p-6">
                <div className="mb-5 flex items-center gap-3">
                    <Sparkles className="text-indigo-400" />

                    <h2 className="text-xl font-semibold">
                        AI Analysis Result
                    </h2>
                </div>

                <div
                    className={`rounded-xl p-5 ${severityStyles[data.riskLevel]
                        }`}
                >
                    <p className="text-sm">Risk Level</p>

                    <h3 className="mt-2 text-3xl font-bold capitalize">
                        {data.riskLevel} Risk
                    </h3>
                </div>

                <p className="mt-5 leading-relaxed text-slate-300">
                    {data.summary}
                </p>
            </div>

            <div className="rounded-xl border border-border bg-surface/40 p-6">
                <div className="mb-5 flex items-center gap-3">
                    <ListChecks className="text-indigo-400" />

                    <h2 className="text-lg font-semibold">
                        Findings
                    </h2>
                </div>

                <div className="space-y-4">
                    {data.findings.map((finding, index) => (
                        <div
                            key={index}
                            className="rounded-lg border border-border bg-background p-4"
                        >
                            <div className="mb-3 flex items-center justify-between gap-3">
                                <h3 className="font-medium capitalize">
                                    {finding.category}
                                </h3>

                                <span
                                    className={`rounded-full px-3 py-1 text-xs capitalize ${severityStyles[finding.severity]
                                        }`}
                                >
                                    {finding.severity}
                                </span>
                            </div>

                            <p className="text-sm leading-relaxed text-muted">
                                {finding.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="rounded-xl border border-border bg-surface/40 p-6">
                <div className="mb-5 flex items-center gap-3">
                    <Lightbulb className="text-amber-400" />

                    <h2 className="text-lg font-semibold">
                        Recommendations
                    </h2>
                </div>

                <div className="space-y-3">
                    {data.recommendations.map((item, index) => (
                        <div
                            key={index}
                            className="flex items-start gap-3"
                        >
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-500/10 text-sm text-indigo-400">
                                {index + 1}
                            </span>

                            <p className="text-sm leading-relaxed text-slate-300">
                                {item}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="rounded-xl border border-border bg-surface/40 p-6">
                <div className="mb-5 flex items-center gap-3">
                    <CircleHelp className="text-blue-400" />

                    <h2 className="text-lg font-semibold">
                        Missing Information
                    </h2>
                </div>

                <ul className="space-y-3">
                    {data.missingInformation.map((item, index) => (
                        <li
                            key={index}
                            className="flex gap-3 text-sm text-muted"
                        >
                            <span className="text-blue-400">•</span>
                            {item}
                        </li>
                    ))}
                </ul>
            </div>

            <div className="rounded-xl border border-amber-500/20 bg-amber-500/10 p-5">
                <div className="flex items-start gap-3">
                    <ShieldAlert className="shrink-0 text-amber-400" />

                    <div>
                        <h3 className="font-semibold text-amber-400">
                            Advisory Only
                        </h3>

                        <p className="mt-2 text-sm text-muted">
                            AI analysis does not approve releases,
                            verify actual testing, or modify blockchain
                            records. Final decisions remain with
                            authorized human approvers.
                        </p>

                        <p className="mt-4 text-xs text-muted">
                            Provider: {metadata.provider}
                            {" · "}
                            {new Date(
                                metadata.generatedAt
                            ).toLocaleString()}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}