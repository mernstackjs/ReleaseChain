import { Link } from "react-router";
import { Plus, RefreshCw, Search } from "lucide-react";
import { useState } from "react";

import { useReleases } from "../hooks/useReleases";
import ReleaseTable from "../components/releases/ReleaseTable";

export default function Releases() {
    const { releases, loading, error, refresh } =
        useReleases();

    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");

    const filteredReleases = releases.filter((release) => {
        const query = search.toLowerCase();

        const matchesSearch =
            release.version.toLowerCase().includes(query) ||
            release.artifactHash.toLowerCase().includes(query) ||
            release.developer.toLowerCase().includes(query);

        const matchesStatus =
            status === "all" ||
            release.status === Number(status);

        return matchesSearch && matchesStatus;
    });

    return (
        <section className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">
                        Releases
                    </h1>

                    <p className="mt-2 text-muted">
                        View and track registered software releases.
                    </p>
                </div>

                <Link
                    to="/releases/create"
                    className="flex items-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-semibold"
                >
                    <Plus size={18} />
                    New Release
                </Link>
            </div>

            <div className="overflow-hidden rounded-xl border border-border bg-surface/40">
                <div className="flex flex-wrap items-center gap-4 border-b border-border p-5">
                    <div className="flex flex-1 items-center gap-3 rounded-lg border border-border bg-background px-4">
                        <Search size={18} className="text-muted" />

                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search releases..."
                            className="w-full bg-transparent py-3 text-sm outline-none"
                        />
                    </div>

                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        className="rounded-lg border border-border bg-background p-3 text-sm"
                    >
                        <option value="all">All Statuses</option>
                        <option value="0">Pending QA</option>
                        <option value="1">QA Approved</option>
                        <option value="2">QA Rejected</option>
                        <option value="3">Approved</option>
                        <option value="4">Rejected</option>
                    </select>

                    <button
                        disabled={loading}
                        onClick={() => void refresh()}
                        className="flex items-center gap-2 rounded-lg border border-border px-4 py-3 text-sm disabled:opacity-50"
                    >
                        <RefreshCw
                            size={16}
                            className={loading ? "animate-spin" : ""}
                        />
                        Refresh
                    </button>
                </div>

                {loading ? (
                    <p className="p-12 text-center text-muted">
                        Loading releases...
                    </p>
                ) : error ? (
                    <p role="alert" className="p-6 text-red-400">
                        {error}
                    </p>
                ) : (
                    <ReleaseTable releases={filteredReleases} />
                )}

                <div className="border-t border-border p-4 text-xs text-muted">
                    Showing {filteredReleases.length} of{" "}
                    {releases.length} releases
                </div>
            </div>
        </section>
    );
}