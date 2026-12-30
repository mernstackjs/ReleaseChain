import { useState } from "react";
import { ShieldCheck, UsersRound } from "lucide-react";
import type { Address } from "viem";

import { useWallet } from "../hooks/useWallet";

import {
    assignRole,
    revokeRole,
    readRole,
    ROLE_NAMES,
} from "../lib/roles";

export default function RoleManagement() {
    const { account, accounts, role } = useWallet();

    const [target, setTarget] = useState("");
    const [selectedRole, setSelectedRole] = useState(1);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [accountRoles, setAccountRoles] =
        useState<Record<string, number>>({});

    async function loadRoles() {
        setError("");

        try {
            const results = await Promise.all(
                accounts.map(async (address) => {
                    return [address, await readRole(address)] as const;
                })
            );

            setAccountRoles(Object.fromEntries(results));
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Unable to load roles"
            );
        }
    }

    async function handleAssign() {
        if (!account || !target || role !== "Administrator") return;

        setLoading(true);
        setError("");
        setMessage("");

        try {
            await assignRole(account, target as Address, selectedRole);

            setMessage("Role assigned successfully.");
            await loadRoles();
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Assignment failed"
            );
        } finally {
            setLoading(false);
        }
    }

    async function handleRevoke(address: Address) {
        if (!account || role !== "Administrator") return;

        setLoading(true);
        setError("");
        setMessage("");

        try {
            await revokeRole(account, address);

            setMessage("Role revoked successfully.");
            await loadRoles();
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Removal failed"
            );
        } finally {
            setLoading(false);
        }
    }

    if (role !== "Administrator") {
        return (
            <div className="rounded-xl border border-border bg-surface/40 p-12 text-center">
                <ShieldCheck
                    size={40}
                    className="mx-auto mb-4 text-indigo-400"
                />

                <h2 className="text-xl font-semibold">
                    Administrator Access Required
                </h2>

                <p className="mt-2 text-muted">
                    Only the contract administrator can manage roles.
                </p>
            </div>
        );
    }

    return (
        <section className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold">
                    Role Management
                </h1>

                <p className="mt-2 text-muted">
                    Manage blockchain permissions and approval roles.
                </p>
            </div>

            <div className="rounded-xl border border-border bg-surface/40 p-6">
                <div className="mb-6 flex items-center gap-3">
                    <UsersRound className="text-indigo-400" />

                    <h2 className="text-lg font-semibold">
                        Assign Role
                    </h2>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    <div>
                        <label className="mb-2 block text-sm text-muted">
                            Select Account
                        </label>

                        <select
                            value={target}
                            onChange={(e) => setTarget(e.target.value)}
                            className="w-full rounded-lg border border-border bg-background p-3"
                        >
                            <option value="">Select wallet</option>

                            {accounts
                                .filter((address) => address !== account)
                                .map((address) => (
                                    <option key={address} value={address}>
                                        {address}
                                    </option>
                                ))}
                        </select>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm text-muted">
                            Select Role
                        </label>

                        <select
                            value={selectedRole}
                            onChange={(e) =>
                                setSelectedRole(Number(e.target.value))
                            }
                            className="w-full rounded-lg border border-border bg-background p-3"
                        >
                            <option value={1}>Developer</option>
                            <option value={2}>QA</option>
                            <option value={3}>Manager</option>
                        </select>
                    </div>
                </div>

                <button
                    disabled={loading || !target}
                    onClick={() => void handleAssign()}
                    className="mt-6 rounded-lg bg-primary px-5 py-3 text-sm font-semibold disabled:opacity-50"
                >
                    {loading ? "Processing..." : "Assign Role"}
                </button>

                {message && (
                    <p role="status" className="mt-4 text-sm text-emerald-400">
                        {message}
                    </p>
                )}

                {error && (
                    <p role="alert" className="mt-4 break-words text-sm text-red-400">
                        {error}
                    </p>
                )}
            </div>

            <div className="rounded-xl border border-border bg-surface/40">
                <div className="flex items-center justify-between border-b border-border p-6">
                    <h2 className="text-lg font-semibold">
                        Wallet Accounts
                    </h2>

                    <button
                        onClick={() => void loadRoles()}
                        className="rounded-lg border border-border px-4 py-2 text-sm"
                    >
                        Refresh Roles
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="text-muted">
                            <tr>
                                <th className="p-4">Wallet</th>
                                <th className="p-4">Role</th>
                                <th className="p-4">Action</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-border">
                            {accounts.map((address, index) => (
                                <tr key={address}>
                                    <td className="p-4">
                                        <p>Account {index}</p>
                                        <p className="mt-1 font-mono text-xs text-muted">
                                            {address}
                                        </p>
                                    </td>

                                    <td className="p-4">
                                        {address === account
                                            ? "Administrator"
                                            : ROLE_NAMES[accountRoles[address]] ??
                                            "Not loaded"}
                                    </td>

                                    <td className="p-4">
                                        {address !== account &&
                                            accountRoles[address] > 0 && (
                                                <button
                                                    disabled={loading}
                                                    onClick={() =>
                                                        void handleRevoke(address)
                                                    }
                                                    className="text-red-400 hover:text-red-300 disabled:opacity-50"
                                                >
                                                    Revoke
                                                </button>
                                            )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    );
}