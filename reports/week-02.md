# CKBuilder Weekly Report - Week 2

**Author:** Do Duc Minh Quang<br>
**Reporting period:** 3 December - 10 December 2026<br>
**Status:** Completed<br>
**Scope:** Beginner dApp exercises (xUDT, Create DOB, Simple Hash Lock), Windows build/deploy fixes, and CKB Academy (Modules 4-6)

## Overview

In Week 2, I finished the last three Beginner dApp exercises from Nervos Docs on my local OffCKB Devnet: issuing and sending a custom **xUDT** token, minting and viewing a **Spore DOB**, and building/deploying a **Simple Hash Lock** contract. I also went through **Modules 4-6** on CKB Academy.

The Simple Lock exercise took extra time to debug because the build and deploy scripts in the example had path bugs on Windows, so I had to fix them before deploying and testing the contract.

## Practical exercise 3 - Create a Fungible Token (xUDT)

I ran the `xudt` dApp example (`docs.nervos.org/examples/dApp/xudt`) on my local Devnet.

![Create a Fungible Token documentation](../evidence/week-02/01-docs-create-fungible-token.jpg)

*Figure 1. Reading the Create a Fungible Token guide on Nervos Docs.*

First, I issued **1810** custom tokens (`Capacity: 146 CKB`) using the default Devnet issuer account:

- **Issue tx hash:** `0x28c8c1bd29697270726a0476561fa4a16a0bd4c054484d980d24989e14ec0c22`
- **Token xUDT args:** `0x7de82d61a7eb2ec82b0dc653e558ba120efcbfbb44dac87c12972d05bf25065300000000`

![Issuing custom xUDT token](../evidence/week-02/02-xudt-issue-token.png)

*Figure 2. Issuing 1810 xUDT tokens on local Devnet.*

Then I queried the token using its `xUDT args` to check that `Cell #0` held all 1810 tokens.

![Viewing issued xUDT token](../evidence/week-02/03-xudt-view-token.png)

*Figure 3. Querying the issued xUDT Cell.*

After that, I sent **69** tokens to Devnet account 19 (`lock_arg: 0x4118c8c16749bf126b22468d030bf9de7da3717b`) and queried again. The balance split into two Cells: `Cell #0` with `69` tokens for account 19, and `Cell #1` with `1741` change tokens going back to the issuer (`0x8e42b1999f265a0078503c4acec4d5e134534297`).

![Transferring xUDT token](../evidence/week-02/04-xudt-transfer-token.png)

*Figure 4. Sending 69 xUDT tokens to account 19.*

![Querying xUDT Cells after transfer](../evidence/week-02/05-xudt-query-after-transfer.png)

*Figure 5. Token Cells after transfer showing 69 tokens for account 19 and 1741 change.*

## Practical exercise 4 - Create a DOB (Spore Protocol)

I ran `docs.nervos.org/examples/dApp/create-dob` on local Devnet, uploaded a small JPEG image (`WhGcRVI2.jpg`, `12302 bytes`) to mint an on-chain Spore digital object, and then read it back to render the image in the browser.

- **Create DOB tx hash:** `0x545fcdb9f187e2586ccfe10478db7ba4785e61b286734b5802fbe99631018263`

![Create a DOB documentation](../evidence/week-02/06-docs-create-dob.png)

*Figure 6. Create a DOB guide on Nervos Docs.*

![Created Spore DOB rendered in browser](../evidence/week-02/07-create-dob-success.jpg)

*Figure 7. Spore DOB transaction hash and image rendered from the Cell.*

## Practical exercise 5 - Build a Simple Lock

Next, I worked on `docs.nervos.org/examples/dApp/simple-lock`, which compiles a TypeScript `hash-lock` contract into `ckb-js-vm` bytecode and lets you unlock Cells by revealing the matching preimage.

![Build a Simple Lock documentation](../evidence/week-02/08-docs-simple-lock.png)

*Figure 8. Build a Simple Lock guide on Nervos Docs.*

### Debugging Windows build and deploy scripts

When I ran `pnpm build` on Windows `cmd`, it failed because `scripts/build-contract.js` called `./node_modules/.bin/esbuild` with forward slashes. I changed it to `path.join("node_modules", ".bin", "esbuild")` and built `dist/hash-lock.bc` cleanly.

![Windows build error in simple-lock](../evidence/week-02/09-simple-lock-win-build-error.png)

*Figure 9. Windows `esbuild` path error when running `pnpm build`.*

![Fixing build-contract.js](../evidence/week-02/10-simple-lock-fix-build-script.png)

*Figure 10. Updating `scripts/build-contract.js` to use `path.join`.*

![Successful hash-lock build](../evidence/week-02/11-simple-lock-build-success.png)

*Figure 11. Successful build of `hash-lock.js` and `hash-lock.bc`.*

After starting the frontend, it still showed `DEVNET ERROR` because `scripts/deploy.js` also had a Windows path bug (`import.meta.url === file://${process.argv[1]}` did not match backslashes, so it exited without deploying). I fixed `scripts/deploy.js` with `pathToFileURL` and deployed `hash-lock.bc` to Devnet:

- **Deploy tx hash:** `0x9e8febf7f9e5749380d54e4f4b7253ac4c1ac42f186f44522b1570bcf8bd493e`
- **Contract OutPoint:** `0x9e8febf7f9e5749380d54e4f4b7253ac4c1ac42f186f44522b1570bcf8bd493e:0`
- **ckb-js-vm OutPoint:** `0x1bb87da347a776a927ab6593e1e10304ca195f8e24279f039008d5e3115b1bf7:15`

![Simple Lock deployment ready](../evidence/week-02/12-simple-lock-deployment-ready.png)

*Figure 12. Frontend showing `DEVNET READY` after deploying and syncing `scripts.json`.*

### Funding and testing the Hash Lock

I generated a hash-lock address for the preimage `"Hello World"` (`ckt1qzkymvxscq5t5rtnmmy7uhn28sxf3lxle2y4gq4r9pwksr5kfh95vqgqqrxjvt9nnk0g8a372s26263rnqhmdtnehxf78nehrsf044ca6g63jpqsdyg7f7p70y8pavhnn00ly0qaksldttujr8mk8et38zd0yyjeegwmczc8`) and deposited **300 CKB** into it. (`offckb deposit` gave an error when passing `--network devnet` before the address, so I left out that flag to use the default `devnet`).

- **Deposit tx hash:** `0xa497e3c60c953d4b6e2ec0e92086e73f52f6007f5f8286762bee87674f72ffdb`

![Hash-lock address funded with 300 CKB](../evidence/week-02/13-simple-lock-funded-300ckb.png)

*Figure 13. Hash-lock address funded with 300 CKB live capacity.*

First, I tried unlocking **100 CKB** with a wrong preimage (`"I LOVE CKB"`). The transaction failed with `error 11` and left the Cells untouched. Then I entered the right preimage (`"Hello World"`), and the transfer went through to `committed`:

- **Unlock transfer tx hash:** `0xf25195b4c7d61118d96058ece57773493942f8e0504d25b15622d74cad9ac95a`

![Wrong preimage rejected](../evidence/week-02/14-simple-lock-wrong-preimage-failed.png)

*Figure 14. Wrong preimage rejected with error 11.*

![Correct preimage committed](../evidence/week-02/15-simple-lock-transfer-success.png)

*Figure 15. 100 CKB unlocked and committed with `"Hello World"`.*

## Theory - CKB Academy (Modules 4-6)

While reading Modules 4-6 on CKB Academy, I noticed a lot of repeated content from Modules 1-2 and the OffCKB exercises I already did:

- **Module 4 (L1 Developer Training Course):** Most of the transaction chapters cover the same Cell Model and transfer basics I already practiced, and the labs use older tools like Lumos and Capsule. So I skipped the old labs and read the `Scripting Basics` section instead to understand `hashType` (`data` / `data1` vs `type`) and `Cell Deps` better.
- **Module 5 (Dapps with CKB Workshop):** I watched the first video (*Introduction*) for the basic dApp patterns and simple UDT transfer diagrams. I skipped the second and third videos since they are about Capsule and Lumos, which overlap with the newer OffCKB/CCC flow.
- **Module 6 (Construct and Send Your First CKB Transaction):** This post repeats the same transaction-building steps from Week 1 (just using Java on Replit instead of TypeScript/CCC). I skimmed through it to review the `RFC-0022` transaction structure diagram (`version`, `cell_deps`, `header_deps`, `inputs`, `witnesses`, `outputs`, `outputs_data`).

![L1 Course Using Scripts](../evidence/week-02/16-l1-course-using-scripts.jpg)

*Figure 16. Reading Hash Type and Cell Deps in the L1 Developer Training Course.*

![Dapps with CKB Workshop slide](../evidence/week-02/17-workshop-simple-udt-transfer.jpg)

*Figure 17. Simple UDT transfer slide from Lecture 1 of Dapps with CKB Workshop.*

![RFC-0022 Transaction Structure](../evidence/week-02/18-cryptape-tx-structure.png)

*Figure 18. Reviewing the RFC-0022 transaction structure in Module 6.*
