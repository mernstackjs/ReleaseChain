import { createContext } from "react";
import type { Address } from "viem";

export type WalletContextType = {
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