import {
    publicClient,
    releaseChainContract,
} from "../config/blockchain";

export async function checkBlockchainConnection() {
    const chainId = await publicClient.getChainId();

    const bytecode = await publicClient.getCode({
        address: releaseChainContract.address,
    });

    if (chainId !== 31337) {
        throw new Error("Unexpected network");
    }

    if (!bytecode || bytecode === "0x") {
        throw new Error("ReleaseChain contract not found");
    }

    const releaseCount = await publicClient.readContract({
        ...releaseChainContract,
        functionName: "releaseCount",
    });

    return {
        chainId,
        contractAddress: releaseChainContract.address,
        releaseCount,
    };
}