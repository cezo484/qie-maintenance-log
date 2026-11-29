# QIE Maintenance Log

A minimal maintenance-log dApp for QIE Hackathon 3.0.

The project records maintenance work in a public, append-only log on QIE mainnet. Each entry stores an asset id, the hash of a short maintenance note, the block timestamp, and the recorder address. The readable note is emitted in the `EntryAdded` event.

## Why this exists

Maintenance records are often kept in notebooks, chats, or spreadsheets. Those records can be lost or changed. A public log gives a small team a simple shared record: what was checked, when it was checked, and who recorded it.

## QIE mainnet parameters

- Chain ID: `1990` (`0x7c6`)
- RPC: `https://rpc1mainnet.qie.digital`
- Explorer: `https://mainnet.qie.digital`
- Currency: QIE, 18 decimals

Sources:

- QIE Developers page: https://www.qie.digital/developers
- QIE FAQ: https://www.qie.digital/faq

## Project layout

- `contracts/MaintenanceLog.sol` - Solidity contract
- `test/MaintenanceLog.t.sol` - plain Foundry-style tests
- `web/` - static public demo
- `docs/deployment.md` - deployment and submission checklist
- `docs/demo-video-script.md` - short demo video script
- `docs/team-presentation.md` - one-slide team presentation text

## Contract interface

```solidity
function addEntry(string calldata assetId, string calldata note) external returns (uint256 index);
function entryCount() external view returns (uint256);
function getEntry(uint256 index) external view returns (
    string memory assetId,
    bytes32 noteHash,
    uint256 timestamp,
    address recorder
);
function hashNote(string calldata note) external pure returns (bytes32);
```

Event:

```solidity
event EntryAdded(
    uint256 indexed index,
    string assetId,
    bytes32 indexed noteHash,
    string note,
    uint256 timestamp,
    address indexed recorder
);
```

## Run the demo locally

Open `web/index.html` in a browser, or serve the folder with any static file server.

The deployed mainnet contract address is set in `web/config.js`. The page reads `entryCount()` and `getEntry(uint256)` from QIE mainnet through the public RPC. At finalization time the contract returned an entry count of 0, so the live page correctly shows that no maintenance entries have been added yet.

## Compile and test

The contract targets Solidity `^0.8.24`.

With Foundry:

```bash
forge test
```

With Hardhat, use the QIE network settings from `docs/deployment.md`.

The contract was compiled in Remix and deployed to QIE mainnet. The included Solidity tests remain available for Foundry.

## Deployment status

Deployed on QIE mainnet.

- Contract: `0x1e6c1611e4adedca52347e192580ce18df01499f`
- Deployment transaction: `0xa8203d3b77deb7f5c6446a7de9b2634a60fca07ca52d331d91c2be23c58e3569`
- Block: `12259318`
- Receipt status: success (`0x1`)
- Gas used: `699114`
- Effective gas price: `1125000000` wei
- Deployment cost: `0.00078650325` QIE
- Explorer contract page: https://mainnet.qie.digital/address/0x1e6c1611e4adedca52347e192580ce18df01499f
- Explorer transaction page: https://mainnet.qie.digital/tx/0xa8203d3b77deb7f5c6446a7de9b2634a60fca07ca52d331d91c2be23c58e3569

The contract code and `entryCount()` response were checked through the QIE mainnet RPC after deployment.

## Submission fields

- Project name: QIE Maintenance Log
- Track: Commerce & Real World
- Deployed contract address: `0x1e6c1611e4adedca52347e192580ce18df01499f`
- GitHub repository: pending public repository publication
- Live demo URL: pending static demo publication
- Demo video: `demo/qie-maintenance-log-demo.mp4`

See `docs/submission.md` for the exact text prepared for the submission form.

## Privacy note

Do not put private customer data, passwords, exact home addresses, or sensitive machine details in notes. Use short asset ids and plain maintenance summaries.
