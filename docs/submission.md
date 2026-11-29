# QIE Hackathon 3.0 submission fields

## Project name

QIE Maintenance Log

## Track

Commerce & Real World

## Deployed contract address

0x1e6c1611e4adedca52347e192580ce18df01499f

## GitHub repository

Pending public repository publication.

## Live demo URL

Pending static demo publication.

## Demo video

Local file prepared for upload: `demo/qie-maintenance-log-demo.mp4`

## Short description

QIE Maintenance Log is a public, append-only maintenance record for machines and site equipment. Technicians record an asset id and a short maintenance note; the QIE mainnet contract stores the note hash, timestamp, and recorder address, while the readable note is emitted in an event for the web app to display.

## Longer description

Maintenance records are often scattered across notebooks, chats, and spreadsheets, where they can be lost or changed. QIE Maintenance Log gives a small maintenance team one public record of what was checked, when it was checked, and who recorded it.

The Solidity contract accepts an asset id and a short note through `addEntry`. It stores the asset id, the Keccak-256 hash of the note, the block timestamp, and the recorder address. The readable note is emitted in the `EntryAdded` event, so the static web app can show useful text while anyone can verify the stored hash. The app reads `entryCount()` and `getEntry(uint256)` directly from QIE mainnet through the public RPC.

The contract is deployed on QIE mainnet at `0x1e6c1611e4adedca52347e192580ce18df01499f`. The deployment transaction is `0xa8203d3b77deb7f5c6446a7de9b2634a60fca07ca52d331d91c2be23c58e3569` in block `12259318`.

## Evidence list

- QIE mainnet contract: https://mainnet.qie.digital/address/0x1e6c1611e4adedca52347e192580ce18df01499f
- Deployment transaction: https://mainnet.qie.digital/tx/0xa8203d3b77deb7f5c6446a7de9b2634a60fca07ca52d331d91c2be23c58e3569
- Contract source: `contracts/MaintenanceLog.sol`
- Contract tests: `test/MaintenanceLog.t.sol`
- Static web demo source: `web/index.html`, `web/app.js`, `web/config.js`, `web/styles.css`
- Deployment record: `docs/deployment.md`
- Demo video file: `demo/qie-maintenance-log-demo.mp4`
- Team presentation: `docs/team-presentation.md`
- RPC verification: chain id `1990`, deployed bytecode present, `entryCount()` returned `0` at finalization time

## Team presentation text

QIE Maintenance Log solves a practical maintenance problem: service notes are scattered across notebooks, chats, and spreadsheets. The project puts a simple append-only record on QIE mainnet. Each entry identifies the asset, hashes the maintenance note, and records the time and recorder. A static web app reads the log directly from QIE mainnet, giving small teams a shared record they can check without running a private database.
