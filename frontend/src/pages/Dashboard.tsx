import {
    Package,
    Clock3,
    ShieldCheck,
    CircleCheck,
    CircleX,
    Plus,
} from "lucide-react";


import { Link } from "react-router";
import StatCard from "../components/ui/StatCard";
import ReleaseTable from "../components/releases/ReleaseTable";
import { useReleases } from "../hooks/useReleases";

export default function Dashboard() {
    const { releases, loading, error } = useReleases();

    if (loading) {
        return (
            <div className="p-12 text-center text-muted">
                Loading blockchain data...
            </div>
        );
    }

    if (error) {
        return (
            <div role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 p-6 text-red-400">
                {error}
            </div>
        );
    }

    const stats = [
        {
            title: "Total Releases",
            value: releases.length,
            icon: Package,
            color: "bg-indigo-500/10 text-indigo-400",
            description: "All registered releases",
        },
        {
            title: "Pending QA",
            value: releases.filter((r) => r.status === 0).length,
            icon: Clock3,
            color: "bg-amber-500/10 text-amber-400",
            description: "Awaiting QA review",
        },
        {
            title: "QA Approved",
            value: releases.filter((r) => r.status === 1).length,
            icon: ShieldCheck,
            color: "bg-blue-500/10 text-blue-400",
            description: "Awaiting manager decision",
        },
        {
            title: "Approved",
            value: releases.filter((r) => r.status === 3).length,
            icon: CircleCheck,
            color: "bg-emerald-500/10 text-emerald-400",
            description: "Successfully approved",
        },
        {
            title: "Rejected",
            value: releases.filter(
                (r) => r.status === 2 || r.status === 4
            ).length,
            icon: CircleX,
            color: "bg-red-500/10 text-red-400",
            description: "Rejected releases",
        },
    ];

    return (
        <section className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">
                        Overview
                    </h1>

                    <p className="mt-2 text-muted">
                        Monitor your software release pipeline.
                    </p>
                </div>

                <Link
                    to="/releases/create"
                    className="flex items-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-500"
                >
                    <Plus size={18} />
                    New Release
                </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
                {stats.map((stat) => (
                    <StatCard key={stat.title} {...stat} />
                ))}
            </div>

            <div className="overflow-hidden rounded-xl border border-border bg-surface/40">
                <div className="flex items-center justify-between border-b border-border p-6">
                    <div>
                        <h2 className="text-lg font-semibold">
                            Recent Releases
                        </h2>

                        <p className="mt-1 text-sm text-muted">
                            Track software releases and approval decisions.
                        </p>
                    </div>

                    <Link
                        to="/releases"
                        className="text-sm font-medium text-indigo-400 hover:text-indigo-300"
                    >
                        View all
                    </Link>
                </div>

                <ReleaseTable releases={releases} />
            </div>
        </section>
    );
}