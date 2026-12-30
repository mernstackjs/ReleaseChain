import type { Address } from "viem";
import type { AuditEvent } from "../types/audit";

import {
    publicClient,
    releaseChainContract,
} from "../config/blockchain";

const roleNames: Record<number, string> = {
    0: "Unassigned",
    1: "Developer",
    2: "QA",
    3: "Manager",
};

export async function getAuditHistory(): Promise<AuditEvent[]> {
    const logs = await publicClient.getContractEvents({
        ...releaseChainContract,
        fromBlock: 0n,
        toBlock: "latest",
        strict: true,
    });

    const events: AuditEvent[] = [];

    const blockCache = new Map<bigint, bigint>();

    for (const log of logs) {
        if (
            log.blockNumber === null ||
            log.transactionHash === null ||
            log.logIndex === null
        ) {
            continue;
        }

        const args = log.args as Record<string, unknown>;

        let actor: Address;
        let description: string;
        let releaseId: bigint | undefined;

        switch (log.eventName) {
            case "RoleAssigned":
                actor = args.account as Address;
                description = `${roleNames[Number(args.role)] ?? "Unknown"
                    } role assigned`;
                break;

            case "RoleRevoked":
                actor = args.account as Address;
                description = `${roleNames[Number(args.previousRole)] ?? "Unknown"
                    } role revoked`;
                break;

            case "ReleaseRegistered":
                actor = args.developer as Address;
                releaseId = args.releaseId as bigint;
                description = `Release ${String(args.version)} registered`;
                break;

            case "QADecision":
                actor = args.approver as Address;
                releaseId = args.releaseId as bigint;
                description = args.approved
                    ? "Release approved by QA"
                    : "Release rejected by QA";
                break;

            case "ManagerDecision":
                actor = args.approver as Address;
                releaseId = args.releaseId as bigint;
                description = args.approved
                    ? "Final release approval"
                    : "Release rejected by manager";
                break;

            default:
                continue;
        }

        let timestamp = blockCache.get(log.blockNumber);

        if (timestamp === undefined) {
            const block = await publicClient.getBlock({
                blockNumber: log.blockNumber,
            });

            timestamp = block.timestamp;
            blockCache.set(log.blockNumber, timestamp);
        }

        events.push({
            id: `${log.transactionHash}-${log.logIndex}`,
            eventName: log.eventName,
            description,
            actor,
            releaseId,
            transactionHash: log.transactionHash,
            blockNumber: log.blockNumber,
            timestamp,
            logIndex: log.logIndex,
        });
    }

    return events.sort((a, b) => {
        if (a.blockNumber !== b.blockNumber) {
            return a.blockNumber > b.blockNumber ? -1 : 1;
        }

        return b.logIndex - a.logIndex;
    });
}