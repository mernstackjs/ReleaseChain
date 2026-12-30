import { useState, useCallback } from "react";
import type { ReactNode } from "react";
import type { Address } from "viem";

import { WalletContext } from "./wallet-context";

import {
    publicClient,
    walletClient,
    releaseChainContract,
} from "../config/blockchain";

const roleNames: Record<number, string> = {
    0: "Unassigned",
    1: "Developer",
    2: "QA",
    3: "Manager",
};

async function getRole(address: Address) {
    const admin = await publicClient.readContract({
        ...releaseChainContract,
        functionName: "admin",
    }) as Address;

    if (admin.toLowerCase() === address.toLowerCase()) {
        return "Administrator";
    }

    const result = await publicClient.readContract({
        ...releaseChainContract,
        functionName: "roles",
        args: [address],
    });

    return roleNames[Number(result)] ?? "Unknown";
}

export function WalletProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [account, setAccount] = useState<Address | null>(null);
    const [accounts, setAccounts] = useState<Address[]>([]);
    const [role, setRole] = useState("Disconnected");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const selectAccount = useCallback(async (address: Address) => {
        setLoading(true);
        setError(null);

        try {
            const currentRole = await getRole(address);

            setAccount(address);
            setRole(currentRole);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Connection failed"
            );
        } finally {
            setLoading(false);
        }
    }, []);

    async function connect() {
        setLoading(true);
        setError(null);

        try {
            const addresses = await walletClient.getAddresses();

            if (!addresses.length) {
                throw new Error("No local test accounts found");
            }

            setAccounts(addresses);

            await selectAccount(addresses[0]);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Connection failed"
            );
        } finally {
            setLoading(false);
        }
    }

    function disconnect() {
        setAccount(null);
        setAccounts([]);
        setRole("Disconnected");
        setError(null);
    }

    async function refreshRole() {
        if (account) {
            await selectAccount(account);
        }
    }

    return (
        <WalletContext.Provider
            value={{
                account,
                accounts,
                role,
                loading,
                error,
                connect,
                selectAccount,
                disconnect,
                refreshRole,
            }}
        >
            {children}
        </WalletContext.Provider>
    );
}