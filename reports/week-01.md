# CKBuilder Weekly Report - Week 1

**Author:** Do Duc Minh Quang<br>
**Reporting period:** 26 November - 3 December 2026<br>
**Status:** Completed<br>
**Scope:** CKB basics, Cell Model, CKB Academy (Modules 1-3), OffCKB local Devnet, Transfer CKB, and Store Data on Cell

## Overview

This is my first week in the CKBuilder programme. I spent most of the time learning how Nervos CKB works and trying out my first transactions on Testnet and local Devnet. I read the *How CKB Works* guide, finished the first three modules on CKB Academy, set up a local Devnet with OffCKB, and ran the first two beginner dApp exercises (Transfer CKB and Store Data on Cell).

Doing the exercises helped me get the Cell Model much faster than just reading docs. Unlike Ethereum, where an account balance updates in place, CKB spends existing Cells and creates new ones. Each Cell carries its own capacity, lock script, optional type script, and data, so the same model works for both sending CKB and storing data on-chain.

## Learning completed

### CKB fundamentals and the Cell Model

A Cell is the basic unit of state on CKB. It has four fields: `capacity`, `lock`, `type` (optional), and `data`. A Cell that has not been spent yet is a live Cell and can be used as an input in a transaction. Once it is spent, it becomes dead and cannot be used again.

While going through *How CKB Works* and Module 1 on CKB Academy (**CKB basic theoretical knowledge**), one rule stood out to me: `1 CKB` equals `10^8 Shannons`, and it also gives `1 Byte` of on-chain storage. If the data inside a Cell takes up more bytes than its capacity, the transaction fails.

![How CKB Works documentation](../evidence/week-01/01-intro-how-ckb-works.jpg)

*Figure 1. Reading the How CKB Works guide on Nervos Docs.*

![Completed CKB Academy theory exercises](../evidence/week-01/02-academy-basic-theory.png)

*Figure 2. Capacity and occupancy exercise in CKB basic theoretical knowledge.*

### Transactions and Cell lifecycle (CKB Testnet)

In Module 2 on CKB Academy (**CKB basic practical operation**), I practiced building a Testnet transaction by hand. The course page connected to an Omnilock address (`ckt1qrejnmlar3r452tcg57gvq8patctcgy8acync0hxfnyka35ywafvkqgp7q7l2skp62uuwgltxnejax609sz56lhkqqhxk78f`) and funded it with 10 Live Cells of `100 CKB` each.

At first, I was confused because I could not see any CKB balance inside MetaMask. After checking the Testnet Explorer and the chain config, I realized MetaMask is only used here to sign via Omnilock, while the actual CKB Cells live on CKB and show up on the course page and Explorer.

To send the transaction, I filled in `cellDeps` (`SECP256K1_BLAKE160` and `OMNILOCK`), picked one `100 CKB` input Cell, and set the output capacity to `99.99 CKB` (`0x253fca1c0`) to leave enough for the miner fee.

- **Faucet funding tx (Testnet):** `0x3c9501f2d9633c797ed55368c4ee4a398db20e1f900d5bf83d2e23bae0becd49` (Block `23257445`)
- **Manual transfer tx (Testnet):** `0xd2f10d52f2badaae3cec131c2499e3a0fbdd7a9dde9dc1ff8392a03b1cc0164d` (Block `23257597`)

![Faucet funding transaction on CKB Testnet Explorer](../evidence/week-01/03-testnet-explorer-faucet-tx.png)

*Figure 3. Faucet transaction on CKB Testnet Explorer showing the 10 funded 100-CKB Cells.*

![Interactive transaction builder in CKB Academy](../evidence/week-01/04-academy-what-is-transaction.png)

*Figure 4. Checking inputs, outputs, and fees in the CKB Academy transaction builder.*

![Submitted Testnet transaction in CKB Academy](../evidence/week-01/05-academy-send-tx-success.png)

*Figure 5. Manual Testnet transaction confirmed in Block 23257597.*

### Lock Scripts, Type Scripts, and NFT standards

A Lock Script decides who owns a Cell and can spend it, while a Type Script checks rules for how the Cell's data can be created or updated.

I also read through Module 3 on CKB Academy (**Getting Started With NFTs**) to get an overview of NFT standards on CKB like CoTA and Spore Protocol before moving on to local Devnet coding.

![Completed Getting Started With NFTs module](../evidence/week-01/06-academy-nft-getting-started.png)

*Figure 6. Finished the Getting Started With NFTs module on CKB Academy.*

The local Devnet accounts I used next rely on CKB's default `SECP256K1_BLAKE160` lock script:

```json
{
  "codeHash": "0x9bd7e06f3ecf4be0f2fcd2188b23f1b9fcc88e5d4b65a8637b17723bbda3cce8",
  "hashType": "type"
}
```

## Local development environment

I ran the local chain with `offckb node` (OffCKB `0.4.13`), which started the Devnet node at `http://127.0.0.1:8114` and the RPC proxy at `http://127.0.0.1:28114`.

![OffCKB Devnet running locally](../evidence/week-01/07-offckb-devnet-running.png)

*Figure 7. OffCKB 0.4.13 and local Devnet node running.*

I checked the pre-funded Devnet accounts with `offckb accounts`. Private keys are left out of this repo on purpose.

![OffCKB development account list](../evidence/week-01/08-offckb-accounts.png)

*Figure 8. Pre-funded Devnet accounts from `offckb accounts`.*

Accounts used for the local exercises:

| Role | Account | Devnet address | Lock args |
| --- | ---: | --- | --- |
| Sender & data owner | 16 | `ckt1qzda0cr08m85hc8jlnfp3zer7xulejywt49kt2rr0vthywaa50xwsq2wc22ey0w7rdfzsdgq07fxp6968xxu0jcuc7xwl` | `0x4ec295923dde1b522835007f9260e8ba398dc7cb` |
| Recipient | 7 | `ckt1qzda0cr08m85hc8jlnfp3zer7xulejywt49kt2rr0vthywaa50xwsq2n90aegmjtzzx3gavv5w8xuw6276qpn9s4x74d7` | `0x532bfb946e4b108d14758ca38e6e3b4af6801996` |

## Practical exercise 1 - Transfer CKB

I cloned `docs.nervos.org` and ran the `simple-transfer` dApp (`npm install` and `npm start`) against my local Devnet. Using account 16, I sent **100 CKB** to account 7 with a **0.001 CKB** transaction fee.

- **Transaction hash:** `0xd84e5ae9bb8f3f8ebf54a000253b57c40856070e5deea54944b1229b44402d6b`

![CKB transfer submitted through the example dApp](../evidence/week-01/09-transfer-ckb-success.png)

*Figure 9. Sending 100 CKB from account 16 to account 7 on local Devnet.*

## Practical exercise 2 - Store Data on Cell

Next, I ran the `store-data-on-cell` example on the local Devnet with account 16 (`Tx fee: 0.001 CKB`). I wrote the message `"I LOVE CKB SO MUCH"` into a Cell and then read it back from the UI.

- **Transaction hash:** `0x884333dc066df8a341a296269034ee9d18777e696ac24ee8ca1b53633dcad06e5`

![Store Data on Cell write and read](../evidence/week-01/10-store-data-on-cell.png)

*Figure 10. Writing `"I LOVE CKB SO MUCH"` to a Cell and reading it back.*