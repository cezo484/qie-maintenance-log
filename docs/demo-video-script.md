# Demo video script

Target length: 60 to 90 seconds.

## 0-10s: Problem

"Maintenance notes often live in notebooks, chats, and spreadsheets. They are easy to lose and hard to trust later."

Show a machine, pump, or workshop photo. Keep it simple.

## 10-25s: Product

"QIE Maintenance Log is a small public log for maintenance work. Each entry has an asset id, a short note, a timestamp, and the recorder address."

Show the demo page and the sample entries.

## 25-45s: Contract

"The Solidity contract stores the note hash on QIE mainnet. The readable note is emitted in an event, so the app can show it while anyone can check the hash."

Show `MaintenanceLog.sol`, then the interface section of the demo.

## 45-65s: Live read

"The deployed page reads the entry count and entries from QIE mainnet through the public RPC."

Show contract `0x1e6c1611e4adedca52347e192580ce18df01499f`, refresh the page, and show the live mainnet read. The entry count was 0 when the final assets were prepared.

## 65-85s: Close

"The goal is simple: a maintenance record that a small team can trust, without a private database."

Show the explorer page for the contract.
