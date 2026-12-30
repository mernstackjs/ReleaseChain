import {
    createPublicClient,
    createWalletClient,
    http,
    defineChain,
    isAddress,
} from "viem";

import type { Abi } from "viem";
import releaseChainAbi from "../contracts/ReleaseChain.json";

const rpcUrl = import.meta.env.VITE_RPC_URL;
const address = import.meta.env.VITE_CONTRACT_ADDRESS;

if (!rpcUrl || !address || !isAddress(address)) {
    throw new Error("Invalid blockchain configuration");
}

export const localChain = defineChain({
    id: 31337,
    name: "Hardhat Local",
    nativeCurrency: {
        name: "Ether",
        symbol: "ETH",
        decimals: 18,
    },
    rpcUrls: {
        default: {
            http: [rpcUrl],
        },
    },
});

export const publicClient = createPublicClient({
    chain: localChain,
    transport: http(rpcUrl),
});

export const walletClient = createWalletClient({
    chain: localChain,
    transport: http(rpcUrl),
});

export const releaseChainContract = {
    address,
    abi: releaseChainAbi as Abi,
} as const;