# ReleaseChain

# ReleaseChain

### AI-Assisted Blockchain Software Release Approval System

ReleaseChain is a decentralized application prototype designed to improve transparency, accountability, and traceability in software release approval workflows.

The system combines Ethereum smart contracts, a React dashboard, SHA-256 artifact verification, and DeepSeek AI-assisted risk analysis.

## Project Information

| Information | Details |
|---|---|
| Developer | Ahmed Abdirizaak |
| School | Medieinstitutet |
| Programme | Blockchain Developer |
| Class | BCU25D |
| Project | Degree Project — Examensarbete |
| Year | 2026 |

## Features

- Role-based access control.
- Administrator role assignment and revocation.
- Software release registration.
- SHA-256 artifact hashing and verification.
- QA approval and rejection.
- Manager approval and rejection.
- Blockchain-based audit history.
- Release dashboard and status filtering.
- Human-readable transaction errors.
- DeepSeek AI-assisted risk analysis.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React, TypeScript, Vite |
| Styling | Tailwind CSS |
| Blockchain | Ethereum, Solidity |
| Development network | Hardhat |
| Blockchain communication | Viem |
| Backend | Node.js, Express, TypeScript |
| AI | DeepSeek API |
| Validation | Zod |
| Version control | Git and GitHub |
| Project management | GitHub Projects |

## Architecture

```mermaid
flowchart TD
    A[React Frontend] --> B[Viem]
    B --> C[Hardhat Local Blockchain]
    C --> D[ReleaseChain Smart Contract]
    A --> E[Express REST API]
    E --> F[Zod Validation]
    F --> G[DeepSeek AI API]
    G --> E
    E --> A
```

The blockchain approval workflow and AI analysis operate independently. The AI service cannot approve releases or modify blockchain records.

## Release Workflow

```mermaid
flowchart TD
    A[Developer registers release] --> B[Pending QA]
    B --> C[QA artifact verification]
    C --> D{QA decision}
    D -->|Reject| E[QA Rejected]
    D -->|Approve| F[QA Approved]
    F --> G{Manager decision}
    G -->|Approve| H[Approved]
    G -->|Reject| I[Rejected]
```

## User Roles

| Role | Permissions |
|---|---|
| Administrator | Assign and revoke roles |
| Developer | Register software releases |
| QA | Review artifacts and approve or reject releases |
| Manager | Make final decisions after QA approval |
| Unassigned | Read publicly available release information |

The smart contract permits one assigned role per wallet. It also prevents the same wallet from performing conflicting approval actions for an individual release.

## Project Structure

```text
ReleaseChain/
├── blockchain/
│   ├── contracts/
│   ├── ignition/
│   └── test/
├── frontend/
│   └── src/
│       ├── components/
│       ├── config/
│       ├── context/
│       ├── contracts/
│       ├── hooks/
│       ├── lib/
│       ├── pages/
│       └── types/
├── backend/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── routes/
│       ├── schemas/
│       └── services/
├── docs/
└── README.md
```

## Installation

### Prerequisites

- Node.js compatible with Hardhat 3
- npm
- Git
- An authorized DeepSeek API configuration for optional AI analysis

### 1. Clone the Repository

```bash
git clone https://github.com/mernstackjs/ReleaseChain.git
cd ReleaseChain
```

### 2. Install Dependencies

```bash
cd blockchain
npm ci

cd ../frontend
npm ci

cd ../backend
npm ci
```

### 3. Start the Blockchain

In terminal 1:

```bash
cd blockchain
npx hardhat node
```

In a separate terminal:

```bash
cd blockchain
npx hardhat ignition deploy ignition/modules/ReleaseChain.ts --network localhost
```

Copy the deployed contract address.

### 4. Configure the Frontend

Create `frontend/.env.local`:

```env
VITE_RPC_URL=http://127.0.0.1:8545
VITE_CONTRACT_ADDRESS=YOUR_DEPLOYED_CONTRACT_ADDRESS
VITE_API_URL=http://127.0.0.1:4000/api
```

### 5. Configure the Backend

Create `backend/.env` using `.env.example` as a reference.

The optional AI service requires an authorized DeepSeek API configuration. Never commit credentials or environment secrets.

### 6. Start the Backend

```bash
cd backend
npm run dev
```

### 7. Start the Frontend

```bash
cd frontend
npm run dev
```

Open `http://localhost:5173`.

## Demo Instructions

1. Connect the local development wallet.
2. Select the administrator account.
3. Assign Developer, QA and Manager roles to separate test accounts.
4. Switch to the Developer account.
5. Register a release and select a software artifact.
6. Switch to the QA account and verify the original artifact.
7. Approve the release.
8. Switch to the Manager account and make the final decision.
9. Review the blockchain audit history.
10. Optionally generate an AI risk assessment using non-confidential release information.

## Testing

Run the smart contract tests:

```bash
cd blockchain
npx hardhat test
```

| Test Category | Passed |
|---|---:|
| Role Management | 6/6 |
| Release Registration | 4/4 |
| QA Workflow | 5/5 |
| Manager Workflow | 5/5 |
| **Total** | **20/20** |

Frontend verification:

```bash
cd frontend
npm run lint
npm run build
```

Backend verification:

```bash
cd backend
npm run build
```

The smart contract tests, frontend build and backend build passed on 30 December 2026. The latest frontend lint check reported zero warnings and zero errors.

Detailed results are available in `docs/testing-results.md`.

## Security and Limitations

- The application uses a local Hardhat development blockchain.
- Local development accounts are not suitable for production.
- The administrator retains control over role assignment and removal.
- Separate wallet addresses do not guarantee separate human identities.
- Artifact verification is performed in the frontend.
- Blockchain approval records do not independently prove that testing occurred.
- AI-generated recommendations depend on submitted information and may contain errors.
- AI analysis is advisory and is not permanently stored on-chain.
- The prototype has not undergone an independent security audit.

## Future Improvements

- External wallet integration.
- Public testnet deployment.
- Alchemy RPC integration.
- Improved identity and administrator key management.
- CI/CD artifact verification.
- Persistent AI analysis history.
- Backend authentication and rate limiting.
- Frontend bundle optimization.
- Additional integration and security testing.

## Project Management

- [GitHub Repository](https://github.com/mernstackjs/ReleaseChain)
- [GitHub Issues](https://github.com/mernstackjs/ReleaseChain/issues)
- [Project Board](https://github.com/users/mernstackjs/projects/7/views/1)

## Author

Ahmed Abdirizaak

Degree Project — Blockchain Developer, Medieinstitutet, 2026.