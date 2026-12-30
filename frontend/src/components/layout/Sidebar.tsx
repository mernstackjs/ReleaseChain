import { NavLink } from "react-router";
import { Blocks, CircleHelp } from "lucide-react";
import { navigation } from "../../config/navigation";

export default function Sidebar() {
    return (
        <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-border bg-sidebar lg:flex">

            {/* Brand */}
            <div className="flex h-20 items-center gap-3 px-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
                    <Blocks size={23} className="text-white" />
                </div>

                <div>
                    <h1 className="text-lg font-bold tracking-tight">
                        Release<span className="text-indigo-400">Chain</span>
                    </h1>

                    <p className="text-xs text-muted">
                        Release Management
                    </p>
                </div>
            </div>

            {/* Navigation */}
            <div className="flex-1 overflow-y-auto px-4 py-6">
                <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
                    Workspace
                </p>

                <nav className="space-y-1">
                    {navigation.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end
                                className={({ isActive }) =>
                                    `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors ${isActive
                                        ? "bg-indigo-500/15 text-indigo-400"
                                        : "text-muted hover:bg-surface hover:text-white"
                                    }`
                                }
                            >
                                <Icon size={19} />
                                <span>{item.label}</span>
                            </NavLink>
                        );
                    })}
                </nav>
            </div>

            {/* Footer */}
            <div className="border-t border-border p-4">
                <div className="rounded-xl border border-border bg-background p-4">
                    <div className="flex items-center gap-2">
                        <CircleHelp size={17} className="text-indigo-400" />

                        <span className="text-sm font-semibold">
                            ReleaseChain
                        </span>
                    </div>

                    <p className="mt-2 text-xs leading-relaxed text-muted">
                        Secure and transparent software release approvals.
                    </p>

                    <p className="mt-3 text-xs text-slate-500">
                        Version 1.0.0
                    </p>
                </div>
            </div>
        </aside>
    );
}