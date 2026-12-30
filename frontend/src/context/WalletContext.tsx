import {
    createContext,
    useState,
    useCallback,
} from "react";

import type { ReactNode } from "react";
import type { Address } from "viem";

import {
    publicClient,
    walletClient,
    releaseChainContract,
} from "../config/blockchain";

type WalletContextType = {
    account: Address | null;
    accounts: Address[];
    role: string;
    loading: boolean;
    error: string | null;
    connect: () => Promise<void>;
    selectAccount: (address: Address) => Promise<void>;
    disconnect: () => void;
    refreshRole: () => Promise<void>;
};

export const WalletContext =
    createContext<WalletContextType | null>(null);

const roleNames: Record<number, string> = {
    0: "Unassigned",
    1: "Developer",
    2: "QA",
    3: "Manager",
};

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

    const selectAccount = useCallback(async (address: Address) => {
        setLoading(true);
        setError(null);

        try {
            const currentRole = await getRole(address);

            setAccount(address);
            setRole(currentRole);
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Connection failed"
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
                err instanceof Error ? err.message : "Connection failed"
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