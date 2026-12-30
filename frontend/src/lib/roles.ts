import type { Address } from "viem";

import {
    publicClient,
    walletClient,
    releaseChainContract,
} from "../config/blockchain";

export const ROLE_NAMES: Record<number, string> = {
    0: "Unassigned",
    1: "Developer",
    2: "QA",
    3: "Manager",
};

export async function readRole(address: Address) {
    const role = await publicClient.readContract({
        ...releaseChainContract,
        functionName: "roles",
        args: [address],
    });

    return Number(role);
}

export async function assignRole(
    admin: Address,
    target: Address,
    role: number
) {
    const { request } = await publicClient.simulateContract({
        ...releaseChainContract,
        functionName: "assignRole",
        args: [target, role],
        account: admin,
    });

    const hash = await walletClient.writeContract(request);

    const receipt =
        await publicClient.waitForTransactionReceipt({ hash });

    if (receipt.status !== "success") {
        throw new Error("Role assignment failed");
    }

    return hash;
}

export async function revokeRole(
    admin: Address,
    target: Address
) {
    const { request } = await publicClient.simulateContract({
        ...releaseChainContract,
        functionName: "revokeRole",
        args: [target],
        account: admin,
    });

    const hash = await walletClient.writeContract(request);

    const receipt =
        await publicClient.waitForTransactionReceipt({ hash });

    if (receipt.status !== "success") {
        throw new Error("Role removal failed");
    }

    return hash;
}