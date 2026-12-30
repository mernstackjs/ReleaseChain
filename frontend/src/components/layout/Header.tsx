import {
    Wallet,
    ChevronRight,
    LogOut,
} from "lucide-react";

import { useLocation } from "react-router";
import type { Address } from "viem";

import { navigation } from "../../config/navigation";
import { useWallet } from "../../hooks/useWallet";

export default function Header() {
    const { pathname } = useLocation();

    const {
        account,
        accounts,
        role,
        loading,
        error,
        connect,
        selectAccount,
        disconnect,
    } = useWallet();

    const currentPage =
        navigation.find((item) => item.path === pathname)?.label ||
        "Overview";

    return (
        <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">

            <div className="flex min-h-20 flex-wrap items-center justify-between gap-4 px-6 py-3">

                <div className="flex items-center gap-2 text-sm">
                    <span className="text-muted">Workspace</span>

                    <ChevronRight size={16} className="text-muted" />

                    <span className="font-medium text-white">
                        {currentPage}
                    </span>
                </div>

                <div className="flex flex-wrap items-center gap-3">

                    <div className="flex items-center gap-2 rounded-lg border border-border px-3 py-2">
                        <span
                            className={`h-2 w-2 rounded-full ${account ? "bg-emerald-400" : "bg-slate-400"
                                }`}
                        />

                        <span className="text-xs text-muted">
                            {account ? "Hardhat Local" : "Not connected"}
                        </span>
                    </div>

                    {account ? (
                        <>
                            <span className="rounded-lg bg-indigo-500/10 px-3 py-2 text-xs font-medium text-indigo-400">
                                {role}
                            </span>

                            <select
                                value={account}
                                disabled={loading}
                                onChange={(event) =>
                                    void selectAccount(
                                        event.target.value as Address
                                    )
                                }
                                className="rounded-lg border border-border bg-surface px-3 py-2 text-sm text-white"
                            >
                                {accounts.map((address, index) => (
                                    <option key={address} value={address}>
                                        Account {index} — {address.slice(0, 6)}...
                                        {address.slice(-4)}
                                    </option>
                                ))}
                            </select>

                            <button
                                onClick={disconnect}
                                aria-label="Disconnect account"
                                className="rounded-lg border border-border p-2.5 text-muted hover:text-white"
                            >
                                <LogOut size={18} />
                            </button>
                        </>
                    ) : (
                        <button
                            onClick={() => void connect()}
                            disabled={loading}
                            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-50"
                        >
                            <Wallet size={18} />

                            {loading ? "Connecting..." : "Connect Wallet"}
                        </button>
                    )}
                </div>
            </div>

            {error && (
                <p role="alert" className="px-6 pb-3 text-sm text-red-400">
                    {error}
                </p>
            )}
        </header>
    );
}