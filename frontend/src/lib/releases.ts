import type { Address, Hex } from "viem";

import {
    publicClient,
    walletClient,
    releaseChainContract,
} from "../config/blockchain";

export async function registerRelease(
    account: Address,
    version: string,
    artifactHash: Hex
) {
    const { request } = await publicClient.simulateContract({
        ...releaseChainContract,
        functionName: "registerRelease",
        args: [version, artifactHash],
        account,
    });

    const hash = await walletClient.writeContract(request);

    const receipt =
        await publicClient.waitForTransactionReceipt({
            hash,
        });

    if (receipt.status !== "success") {
        throw new Error("Release registration failed");
    }

    return hash;
}