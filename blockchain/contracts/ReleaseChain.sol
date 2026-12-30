// SPDX-License-Identifier: MIT
pragma solidity ^0.8.39;

contract ReleaseChain {
    enum Role {
        None,
        Developer,
        QA,
        Manager
    }

    enum Status {
        PendingQA,
        QAApproved,
        QARejected,
        Approved,
        Rejected
    }

    struct Release {
        uint256 id;
        string version;
        bytes32 artifactHash;
        address developer;
        address qaApprover;
        address managerApprover;
        Status status;
        uint256 createdAt;
    }

    address public immutable admin;
    uint256 public releaseCount;

    mapping(address => Role) public roles;
    mapping(uint256 => Release) public releases;

    event RoleAssigned(address indexed account, Role role);
    event RoleRevoked(address indexed account, Role previousRole);
    constructor() {
        admin = msg.sender;
    }

    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin");
        _;
    }

    modifier onlyRole(Role requiredRole) {
        require(roles[msg.sender] == requiredRole, "Unauthorized role");
        _;
    }

    function assignRole(address account, Role role) external onlyAdmin {
        require(account != address(0), "Invalid address");
        require(account != admin, "Admin cannot hold approval roles");
        require(role != Role.None, "Invalid role");
        require(roles[account] == Role.None, "Account already has a role");

        roles[account] = role;

        emit RoleAssigned(account, role);
    }

    function revokeRole(address account) external onlyAdmin {
        Role previousRole = roles[account];

        require(previousRole != Role.None, "Account has no role");

        roles[account] = Role.None;

        emit RoleRevoked(account, previousRole);
    }

    event ReleaseRegistered(
        uint256 indexed releaseId,
        address indexed developer,
        string version,
        bytes32 artifactHash
    );

    function registerRelease(
        string calldata version,
        bytes32 artifactHash
    ) external onlyRole(Role.Developer) returns (uint256) {
        require(bytes(version).length > 0, "Version is required");
        require(artifactHash != bytes32(0), "Invalid artifact hash");

        releaseCount++;

        uint256 releaseId = releaseCount;

        releases[releaseId] = Release({
            id: releaseId,
            version: version,
            artifactHash: artifactHash,
            developer: msg.sender,
            qaApprover: address(0),
            managerApprover: address(0),
            status: Status.PendingQA,
            createdAt: block.timestamp
        });

        emit ReleaseRegistered(releaseId, msg.sender, version, artifactHash);

        return releaseId;
    }
}
