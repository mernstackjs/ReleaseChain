import type { LucideIcon } from "lucide-react";

type StatCardProps = {
    title: string;
    value: number;
    icon: LucideIcon;
    color: string;
    description: string;
};

export default function StatCard({
    title,
    value,
    icon: Icon,
    color,
    description,
}: StatCardProps) {
    return (
        <div className="rounded-xl border border-border bg-surface/50 p-5 transition-colors hover:border-slate-500">
            <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted">
                    {title}
                </p>

                <div className={`rounded-lg p-2.5 ${color}`}>
                    <Icon size={20} />
                </div>
            </div>

            <h2 className="mt-4 text-3xl font-bold">
                {value}
            </h2>

            <p className="mt-2 text-xs text-muted">
                {description}
            </p>
        </div>
    );
}