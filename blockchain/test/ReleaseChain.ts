import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { network } from "hardhat";


const { viem } = await network.create();

const Role = {
    None: 0,
    Developer: 1,
    QA: 2,
    Manager: 3,
} as const;

const Status = {
    PendingQA: 0,
    QAApproved: 1,
    QARejected: 2,
    Approved: 3,
    Rejected: 4,
} as const;

const ARTIFACT_HASH = `0x${"ab".repeat(32)}` as const;
const ZERO_HASH = `0x${"00".repeat(32)}` as const;

async function setup() {
    const [admin, developer, qa, manager, outsider] =
        await viem.getWalletClients();

    const releaseChain = await viem.deployContract(
        "ReleaseChain"
    );

    return {
        releaseChain,
        admin,
        developer,
        qa,
        manager,
        outsider,
    };
}

async function setupWithRoles() {
    const context = await setup();

    const { releaseChain, developer, qa, manager } = context;

    await releaseChain.write.assignRole([
        developer.account.address,
        Role.Developer,
    ]);

    await releaseChain.write.assignRole([
        qa.account.address,
        Role.QA,
    ]);

    await releaseChain.write.assignRole([
        manager.account.address,
        Role.Manager,
    ]);

    return context;
}
async function setupWithRelease() {
    const context = await setupWithRoles();

    const { releaseChain, developer } = context;

    await releaseChain.write.registerRelease(
        ["v1.0.0", ARTIFACT_HASH],
        { account: developer.account }
    );

    return {
        ...context,
        releaseId: 1n,
    };
}

async function setupWithQAApproval() {
    const context = await setupWithRelease();

    const { releaseChain, qa, releaseId } = context;

    await releaseChain.write.qaDecision(
        [releaseId, true],
        { account: qa.account }
    );

    return context;
}
describe("ReleaseChain - Role Management", () => {
    it("Admin can assign roles", async () => {
        const { releaseChain, developer } = await setup();

        await releaseChain.write.assignRole([
            developer.account.address,
            Role.Developer,
        ]);

        assert.equal(
            await releaseChain.read.roles([
                developer.account.address,
            ]),
            Role.Developer
        );
    });

    it("Admin can revoke roles", async () => {
        const { releaseChain, developer } = await setup();

        await releaseChain.write.assignRole([
            developer.account.address,
            Role.Developer,
        ]);

        await releaseChain.write.revokeRole([
            developer.account.address,
        ]);

        assert.equal(
            await releaseChain.read.roles([
                developer.account.address,
            ]),
            Role.None
        );
    });

    it("Non-admin cannot assign roles", async () => {
        const { releaseChain, developer, outsider } =
            await setup();

        await assert.rejects(
            releaseChain.write.assignRole(
                [developer.account.address, Role.Developer],
                { account: outsider.account }
            ),
            /Only admin/
        );
    });

    it("Non-admin cannot revoke roles", async () => {
        const { releaseChain, developer, outsider } =
            await setup();

        await releaseChain.write.assignRole([
            developer.account.address,
            Role.Developer,
        ]);

        await assert.rejects(
            releaseChain.write.revokeRole(
                [developer.account.address],
                { account: outsider.account }
            ),
            /Only admin/
        );
    });

    it("Wallet cannot hold multiple roles", async () => {
        const { releaseChain, developer } = await setup();

        await releaseChain.write.assignRole([
            developer.account.address,
            Role.Developer,
        ]);

        await assert.rejects(
            releaseChain.write.assignRole([
                developer.account.address,
                Role.QA,
            ]),
            /Account already has a role/
        );
    });

    it("Admin cannot hold approval roles", async () => {
        const { releaseChain, admin } = await setup();

        await assert.rejects(
            releaseChain.write.assignRole([
                admin.account.address,
                Role.Manager,
            ]),
            /Admin cannot hold approval roles/
        );
    });
});


describe("ReleaseChain - Release Registration", () => {
    it("Developer can register release", async () => {
        const { releaseChain, developer } = await setupWithRoles();

        await releaseChain.write.registerRelease(
            ["v1.0.0", ARTIFACT_HASH],
            { account: developer.account }
        );

        assert.equal(
            await releaseChain.read.releaseCount(),
            1n
        );

        const release = await releaseChain.read.releases([1n]);

        assert.equal(release[0], 1n);
        assert.equal(release[1], "v1.0.0");
        assert.equal(release[2], ARTIFACT_HASH);
        assert.equal(
            release[3].toLowerCase(),
            developer.account.address.toLowerCase()
        );
        assert.equal(release[6], 0);
    });

    it("Unauthorized wallet cannot register release", async () => {
        const { releaseChain, outsider } = await setupWithRoles();

        await assert.rejects(
            releaseChain.write.registerRelease(
                ["v1.0.0", ARTIFACT_HASH],
                { account: outsider.account }
            ),
            /Unauthorized role/
        );
    });

    it("Empty version is rejected", async () => {
        const { releaseChain, developer } = await setupWithRoles();

        await assert.rejects(
            releaseChain.write.registerRelease(
                ["", ARTIFACT_HASH],
                { account: developer.account }
            ),
            /Version is required/
        );
    });

    it("Zero artifact hash is rejected", async () => {
        const { releaseChain, developer } = await setupWithRoles();

        await assert.rejects(
            releaseChain.write.registerRelease(
                ["v1.0.0", ZERO_HASH],
                { account: developer.account }
            ),
            /Invalid artifact hash/
        );
    });
});


describe("ReleaseChain - QA Workflow", () => {
    it("QA can approve release", async () => {
        const { releaseChain, qa, releaseId } =
            await setupWithRelease();

        await releaseChain.write.qaDecision(
            [releaseId, true],
            { account: qa.account }
        );

        const release = await releaseChain.read.releases([
            releaseId,
        ]);

        assert.equal(release[6], Status.QAApproved);

        assert.equal(
            release[4].toLowerCase(),
            qa.account.address.toLowerCase()
        );
    });

    it("QA can reject release", async () => {
        const { releaseChain, qa, releaseId } =
            await setupWithRelease();

        await releaseChain.write.qaDecision(
            [releaseId, false],
            { account: qa.account }
        );

        const release = await releaseChain.read.releases([
            releaseId,
        ]);

        assert.equal(release[6], Status.QARejected);
    });

    it("Unauthorized wallet cannot make QA decision", async () => {
        const { releaseChain, outsider, releaseId } =
            await setupWithRelease();

        await assert.rejects(
            releaseChain.write.qaDecision(
                [releaseId, true],
                { account: outsider.account }
            ),
            /Unauthorized role/
        );
    });

    it("QA cannot decide twice", async () => {
        const { releaseChain, qa, releaseId } =
            await setupWithRelease();

        await releaseChain.write.qaDecision(
            [releaseId, true],
            { account: qa.account }
        );

        await assert.rejects(
            releaseChain.write.qaDecision(
                [releaseId, false],
                { account: qa.account }
            ),
            /Release is not pending QA/
        );
    });

    it("Nonexistent release is rejected", async () => {
        const { releaseChain, qa } =
            await setupWithRelease();

        await assert.rejects(
            releaseChain.write.qaDecision(
                [999n, true],
                { account: qa.account }
            ),
            /Release does not exist/
        );
    });
});


describe("ReleaseChain - Manager Workflow", () => {
    it("Manager can approve after QA approval", async () => {
        const { releaseChain, manager, releaseId } =
            await setupWithQAApproval();

        await releaseChain.write.managerDecision(
            [releaseId, true],
            { account: manager.account }
        );

        const release = await releaseChain.read.releases([
            releaseId,
        ]);

        assert.equal(release[6], Status.Approved);

        assert.equal(
            release[5].toLowerCase(),
            manager.account.address.toLowerCase()
        );
    });

    it("Manager can reject after QA approval", async () => {
        const { releaseChain, manager, releaseId } =
            await setupWithQAApproval();

        await releaseChain.write.managerDecision(
            [releaseId, false],
            { account: manager.account }
        );

        const release = await releaseChain.read.releases([
            releaseId,
        ]);

        assert.equal(release[6], Status.Rejected);
    });

    it("Manager cannot approve before QA", async () => {
        const { releaseChain, manager, releaseId } =
            await setupWithRelease();

        await assert.rejects(
            releaseChain.write.managerDecision(
                [releaseId, true],
                { account: manager.account }
            ),
            /QA approval required/
        );
    });

    it("Developer cannot approve own release after role change", async () => {
        const { releaseChain, developer, releaseId } =
            await setupWithQAApproval();

        await releaseChain.write.revokeRole([
            developer.account.address,
        ]);

        await releaseChain.write.assignRole([
            developer.account.address,
            Role.Manager,
        ]);

        await assert.rejects(
            releaseChain.write.managerDecision(
                [releaseId, true],
                { account: developer.account }
            ),
            /Developer cannot approve own release/
        );
    });

    it("QA cannot act as manager for same release after role change", async () => {
        const { releaseChain, qa, releaseId } =
            await setupWithQAApproval();

        await releaseChain.write.revokeRole([
            qa.account.address,
        ]);

        await releaseChain.write.assignRole([
            qa.account.address,
            Role.Manager,
        ]);

        await assert.rejects(
            releaseChain.write.managerDecision(
                [releaseId, true],
                { account: qa.account }
            ),
            /QA and manager must be different/
        );
    });
});