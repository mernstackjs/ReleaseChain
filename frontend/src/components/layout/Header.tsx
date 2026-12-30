import { Bell, Wallet, ChevronRight } from "lucide-react";
import { useLocation } from "react-router";
import { navigation } from "../../config/navigation";

export default function Header() {
    const { pathname } = useLocation();

    const currentPage =
        navigation.find((item) => item.path === pathname)?.label ||
        "Overview";

    return (
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-border bg-background/95 px-6 backdrop-blur">

            <div className="flex items-center gap-2 text-sm">
                <span className="text-muted">Workspace</span>

                <ChevronRight size={16} className="text-muted" />

                <span className="font-medium text-white">
                    {currentPage}
                </span>
            </div>

            <div className="flex items-center gap-4">

                <div className="hidden items-center gap-2 rounded-lg border border-border px-3 py-2 md:flex">
                    <span className="h-2 w-2 rounded-full bg-slate-400" />

                    <span className="text-xs text-muted">
                        Not connected
                    </span>
                </div>

                <button
                    aria-label="Notifications"
                    disabled
                    className="rounded-lg border border-border p-2.5 text-muted"
                >
                    <Bell size={19} />
                </button>

                <button
                    disabled
                    className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white"
                >
                    <Wallet size={18} />
                    Connect Wallet
                </button>

            </div>
        </header>
    );
}