export type Release = {
    id: bigint;
    version: string;
    artifactHash: `0x${string}`;
    developer: `0x${string}`;
    qaApprover: `0x${string}`;
    managerApprover: `0x${string}`;
    status: number;
    createdAt: bigint;
};