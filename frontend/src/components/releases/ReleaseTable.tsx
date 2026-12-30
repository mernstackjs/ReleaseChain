import { Package } from "lucide-react";
import type { Release } from "../../types/release";
import StatusBadge from "../ui/StatusBadge";

export default function ReleaseTable({
    releases,
}: {
    releases: Release[];
}) {
    return (
        <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
                <thead className="border-b border-border bg-background/50 text-xs uppercase text-muted">
                    <tr>
                        <th className="px-6 py-4">Release</th>
                        <th className="px-6 py-4">Artifact Hash</th>
                        <th className="px-6 py-4">Developer</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">Created</th>
                    </tr>
                </thead>

                <tbody className="divide-y divide-border">
                    {releases.map((release) => (
                        <tr
                            key={release.id.toString()}
                            className="hover:bg-white/5"
                        >
                            <td className="px-6 py-4 font-medium">
                                {release.version}
                            </td>

                            <td className="px-6 py-4 font-mono text-muted">
                                {release.artifactHash.slice(0, 10)}...
                                {release.artifactHash.slice(-6)}
                            </td>

                            <td className="px-6 py-4 text-muted">
                                {release.developer.slice(0, 6)}...
                                {release.developer.slice(-4)}
                            </td>

                            <td className="px-6 py-4">
                                <StatusBadge status={release.status} />
                            </td>

                            <td className="px-6 py-4 text-muted">
                                {new Date(
                                    Number(release.createdAt) * 1000
                                ).toLocaleDateString()}
                            </td>
                        </tr>
                    ))}

                    {releases.length === 0 && (
                        <tr>
                            <td colSpan={5} className="py-16 text-center">
                                <Package
                                    size={36}
                                    className="mx-auto mb-4 text-muted"
                                />

                                <p className="font-medium">
                                    No releases found
                                </p>

                                <p className="mt-2 text-sm text-muted">
                                    Registered software releases will appear here.
                                </p>
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}