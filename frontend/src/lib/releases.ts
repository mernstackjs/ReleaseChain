import type { Release } from "../types/release";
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

export async function getReleaseCount(): Promise<bigint> {
    const count = await publicClient.readContract({
        ...releaseChainContract,
        functionName: "releaseCount",
    });

    return count as bigint;
}

export async function getRelease(id: bigint): Promise<Release> {
    const result = await publicClient.readContract({
        ...releaseChainContract,
        functionName: "releases",
        args: [id],
    });

    const [
        releaseId,
        version,
        artifactHash,
        developer,
        qaApprover,
        managerApprover,
        status,
        createdAt,
    ] = result as [
        bigint,
        string,
        Hex,
        Address,
        Address,
        Address,
        number,
        bigint,
    ];

    return {
        id: releaseId,
        version,
        artifactHash,
        developer,
        qaApprover,
        managerApprover,
        status: Number(status),
        createdAt,
    };
}

export async function getAllReleases(): Promise<Release[]> {
    const count = await getReleaseCount();

    const ids = Array.from(
        { length: Number(count) },
        (_, index) => BigInt(index + 1)
    );

    const releases = await Promise.all(
        ids.map((id) => getRelease(id))
    );

    return releases.reverse();
}


export async function submitQADecision(
    account: Address,
    releaseId: bigint,
    approved: boolean
) {
    const { request } = await publicClient.simulateContract({
        ...releaseChainContract,
        functionName: "qaDecision",
        args: [releaseId, approved],
        account,
    });

    const hash = await walletClient.writeContract(request);

    const receipt =
        await publicClient.waitForTransactionReceipt({ hash });

    if (receipt.status !== "success") {
        throw new Error("QA decision failed");
    }

    return hash;
}

export async function submitManagerDecision(
    account: Address,
    releaseId: bigint,
    approved: boolean
) {
    const { request } = await publicClient.simulateContract({
        ...releaseChainContract,
        functionName: "managerDecision",
        args: [releaseId, approved],
        account,
    });

    const hash = await walletClient.writeContract(request);

    const receipt =
        await publicClient.waitForTransactionReceipt({ hash });

    if (receipt.status !== "success") {
        throw new Error("Manager decision failed");
    }

    return hash;
}