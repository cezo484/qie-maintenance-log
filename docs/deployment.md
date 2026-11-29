# Deployment and submission checklist

Deadline: 1 Dec 2026 01:59 Europe/Istanbul.

## Verified QIE parameters

- QIE mainnet chain id: `1990` (`0x7c6`)
- QIE mainnet RPC: `https://rpc1mainnet.qie.digital`
- QIE mainnet explorer: `https://mainnet.qie.digital`
- QIE testnet chain id: `1983` (`0x7bf`)
- QIE testnet RPC on the Developers page: `https://rpc4testnet.qie.digital`
- QIE testnet explorer: `https://testnet.qie.digital`

Sources checked on 29 Nov 2026:

- https://www.qie.digital/developers
- https://www.qie.digital/faq

The FAQ also lists a testnet RPC as `https://rpc1testnet.qie.digital`; the Developers page lists `https://rpc4testnet.qie.digital`. Mainnet deployment should use the mainnet RPC above.

## Before mainnet

1. Compile `contracts/MaintenanceLog.sol` with Solidity `^0.8.24`.
2. Run `test/MaintenanceLog.t.sol` with Foundry, or run equivalent Hardhat tests.
3. Deploy to QIE testnet first if time allows.
4. Add one test entry on testnet and read it back with `entryCount()` and `getEntry(0)`.
5. Prepare a mainnet deploy preview.

## Mainnet deploy preview must show

- Deployer address
- Chain id `1990`
- RPC endpoint `https://rpc1mainnet.qie.digital`
- Contract name and source file
- Bytecode hash
- Estimated gas
- Gas price or fee data returned by the RPC at preview time
- Maximum QIE cost
- Current deployer QIE balance
- Exact approval wording requested from the user

Do not deploy until the user approves that fresh preview.

## Deployment record

- Status: deployed successfully on QIE mainnet
- Contract address: `0x1e6c1611e4adedca52347e192580ce18df01499f`
- Deployment transaction: `0xa8203d3b77deb7f5c6446a7de9b2634a60fca07ca52d331d91c2be23c58e3569`
- Block: `12259318`
- Deployer: `0x30d8809021ce89a03526b3D7A0d215e9625c857D`
- Receipt status: `0x1`
- Gas used: `699114`
- Effective gas price: `1125000000` wei
- Deployment cost: `0.00078650325` QIE
- Contract explorer page: https://mainnet.qie.digital/address/0x1e6c1611e4adedca52347e192580ce18df01499f
- Transaction explorer page: https://mainnet.qie.digital/tx/0xa8203d3b77deb7f5c6446a7de9b2634a60fca07ca52d331d91c2be23c58e3569

Post-deployment checks completed through `https://rpc1mainnet.qie.digital`:

1. `eth_chainId` returned `0x7c6` (1990).
2. `eth_getCode` returned deployed bytecode for the contract address.
3. `eth_call` for `entryCount()` returned `0`.
4. `web/config.js` now contains the deployed contract address.

## Remaining publication steps

1. Publish the static demo and record its live URL.
2. Create or select the public GitHub repository and push this project.
3. Enter the prepared fields from `docs/submission.md` in the hackathon form.
4. Attach or link `demo/qie-maintenance-log-demo.mp4` where the form requests the demo video.

## Chosen track

Commerce & Real World. The project applies QIE mainnet to a real-world maintenance workflow for machines, pumps, motors, and site equipment.
