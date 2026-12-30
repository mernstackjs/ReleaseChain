const styles: Record<number, string> = {
    0: "bg-amber-500/10 text-amber-400",
    1: "bg-blue-500/10 text-blue-400",
    2: "bg-red-500/10 text-red-400",
    3: "bg-emerald-500/10 text-emerald-400",
    4: "bg-red-500/10 text-red-400",
};

const labels: Record<number, string> = {
    0: "Pending QA",
    1: "QA Approved",
    2: "QA Rejected",
    3: "Approved",
    4: "Rejected",
};

export default function StatusBadge({
    status,
}: {
    status: number;
}) {
    return (
        <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${styles[status] ?? "bg-slate-500/10 text-muted"
                }`}
        >
            {labels[status] ?? "Unknown"}
        </span>
    );
}