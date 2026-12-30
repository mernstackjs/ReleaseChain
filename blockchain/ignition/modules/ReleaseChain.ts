import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("ReleaseChainModule", (m) => {
    const releaseChain = m.contract("ReleaseChain");

    return { releaseChain };
});