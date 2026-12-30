import type { Address, Hex } from "viem";

export type AuditEvent = {
    id: string;
    eventName: string;
    description: string;
    actor: Address;
    releaseId?: bigint;
    transactionHash: Hex;
    blockNumber: bigint;
    timestamp: bigint;
    logIndex: number;
};