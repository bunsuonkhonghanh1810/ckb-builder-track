# CKBuilder Weekly Report - Week 3

**Author:** Do Duc Minh Quang<br>
**Reporting period:** 10 December - 17 December 2026<br>
**Status:** Completed<br>
**Scope:** CKB Academy (Modules 7-8), CCC Playground on Testnet, MetaMask Omnilock transaction, and Node.js CCC Testnet script

## Overview

In Week 3, I finished the last two modules on CKB Academy (Modules 7 and 8), practiced building and inspecting transactions in the **CCC Playground** on CKB Testnet, sent a real Testnet transaction signed with MetaMask, and wrote a small Node.js script using `@ckb-ccc/ccc` to query my Testnet Cells from the terminal.

## Theory - CKB Academy (Modules 7-8)

I went through the remaining two modules on CKB Academy to complete all 8 modules:

- **Module 7 (CKB Script Programming Series):** Read through *Script Basics* on Xuejie's blog (`xuejie.space`) to see how scripts are compiled and stored inside a Cell's `data` field before being referenced by transactions.
- **Module 8 (Start Your CKB Development Journey):** Skimmed through *Digest #4* on the Cryptape blog covering node setup notes and community tools, since I already had OffCKB running locally.

![CKB Script Basics in Module 7](../evidence/week-03/01-academy-module7-script-basics.png)

*Figure 1. Reading Script Basics (Module 7) on compiling and deploying a script to CKB.*

![Start Your CKB Development Journey in Module 8](../evidence/week-03/02-academy-module8-dev-journey.png)

*Figure 2. Reviewing node setup details in Module 8.*

## Practical work - CCC Playground (Testnet)

Next, I switched to **CCC Playground** (`live.ckbccc.com`) on `TESTNET` to see how `@ckb-ccc/ccc` builds transactions step by step. Unlike Week 1 where I had to fill every JSON field by hand, CCC lets you define the desired outputs and automatically fills inputs (`completeInputsByCapacity`) and change/fees (`completeFeeBy`).

### Example 1 - Transfer CKB & Cell capacity inspection

I ran the default transfer example using the Playground's read-only example wallet (`183 CKB` across 3 inputs of `61 CKB` -> `100 CKB` output + `82.99999448 CKB` change, fee `0.00000552 CKB`). Opening **Inspect cell** on `Output 1` showed `61 CKB` occupied and `21.99999448 CKB` free capacity.

![CCC Playground Transfer CKB](../evidence/week-03/03-ccc-playground-transfer.png)

*Figure 3. Transaction flow in CCC Playground showing 3 inputs (183 CKB) and 2 outputs.*

![CCC Playground Cell Details](../evidence/week-03/04-ccc-playground-cell-details.png)

*Figure 4. Inspecting occupied vs. free capacity on Output 1.*

### Example 2 - Building a Spore DOB transaction

I ran the `ccc.spore.createSpore` example with `"I LOVE CKB SO MUCH"` (`text/plain`). In the `Output 0` inspector, the Cell required `178 CKB` of occupied capacity (`0 CKB` free), and the `Data` field showed the hex-encoded `"text/plain"` and `"I LOVE CKB SO MUCH"` payload (`49204c4f564520434b4220534f204d554348`).

![CCC Playground Spore DOB](../evidence/week-03/05-ccc-playground-spore.png)

*Figure 5. Building a Spore Cell with `"I LOVE CKB SO MUCH"` and inspecting its hex data.*

### Example 3 - Querying Testnet data & sending a real transaction

I ran a quick read query using `client.getTip()`, `signer.getRecommendedAddress()`, and `signer.getBalance()` (showing tip block `23413325` and `11444 CKB` on the example wallet).

![CCC Playground Query](../evidence/week-03/06-ccc-playground-query.png)

*Figure 6. Querying Testnet tip block, address, and balance in CCC Playground.*

Then I connected my MetaMask wallet (`0xf03...7ef6`) in CCC Playground, which mapped to the same Testnet Omnilock address (`ckt1qrejnmlar3r452tcg57gvq8patctcgy8acync0hxfnyka35ywafvkqg...`) that still had `999.99 CKB` left from Week 1. I built and signed a real **100 CKB** transfer on Testnet (`200 CKB` inputs -> `100 CKB` + `99.99999431 CKB` change, fee `0.00000569 CKB`):

- **Testnet tx hash:** `0xe3cc20dcdd9bd0b87f8a7e8af5fc42a83ad8665fcca48ccf548f380059bd558e`
- **Confirmed block:** `23,413,399` (`15 Confirmations`, `565 Bytes`, `1,460,918 Cycles`)

![Connecting MetaMask in CCC Playground](../evidence/week-03/07-ccc-connect-metamask.png)

*Figure 7. Connecting MetaMask in CCC Playground.*

![MetaMask Testnet balance](../evidence/week-03/08-ccc-metamask-balance.png)

*Figure 8. Connected MetaMask Omnilock address showing 999.99 CKB on Testnet.*

![Testnet transaction sent from CCC Playground](../evidence/week-03/09-ccc-testnet-tx-sent.png)

*Figure 9. Signing and broadcasting a 100 CKB transfer on Testnet (`0xe3cc20...558e`).*

![Testnet Explorer confirmation](../evidence/week-03/10-testnet-explorer-tx-confirmed.png)

*Figure 10. Transaction confirmed on CKB Testnet Explorer in Block 23,413,399.*

## Node.js CCC Testnet Script

To practice using `@ckb-ccc/ccc` outside the browser, I created a small Node.js script in `exercises/week-03-ccc-testnet/index.mjs` using `ccc.ClientPublicTestnet`. Running `npm start` connects to Testnet, prints the tip block (`23413532`), queries my Omnilock address balance (`799.99 CKB` across 8 Live Cells), and checks that the transaction `0xe3cc20...558e` is `committed`.

![Node.js CCC Testnet script output](../evidence/week-03/11-nodejs-ccc-testnet-script.png)

*Figure 11. Running the Node.js `@ckb-ccc/ccc` script against CKB Testnet.*
