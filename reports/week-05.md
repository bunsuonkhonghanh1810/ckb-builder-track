# CKBuilder Weekly Report - Week 5

**Author:** Do Duc Minh Quang<br>
**Reporting period:** 24 December - 31 December 2026<br>
**Status:** Completed<br>
**Scope:** xUDT token standard, TypeScript `sUDT` contract & `ckb-testtool` tests, and burning xUDT Cells on Testnet to reclaim locked CKB

## Overview

In Week 5, I focused on how fungible tokens (`sUDT` and `xUDT`) enforce their rules on-chain, and specifically what happens when you want to get rid of tokens completely and take back the CKB locked inside them (just practicing how to clean up unwanted token Cells... definitely not a small hint about any future project idea :D).

I read the xUDT documentation, ran the TypeScript `sUDT` test suite in `ckb-ts-script`, added my own unit test for burning token Cells back into a Plain CKB Cell, and then tried the exact same Issue -> Burn flow on **CKB Testnet** using CCC Playground and MetaMask.

## Token Standard Theory (xUDT & sUDT)

I started by reading the *xUDT Script* docs on Nervos Docs and inspecting `docs.nervos.org/examples/ckb-ts-script/contracts/sudt/src/index.ts`.

From the code, two rules make sUDT/xUDT work:
- If any input Cell's `Lock Hash` matches the token's `args` (Owner Mode), the script returns `0` right away so the issuer can mint new supply.
- For anyone else, total output token amount can't go over the total input amount (`input_amount < output_amount` returns `-52`). Having fewer or zero output tokens is totally fine though, which means anyone holding unwanted tokens can burn them on their own and take back the CKB locked in those Cells.

![xUDT Script documentation](../evidence/week-05/01-docs-xudt-script.png)

*Figure 1. Reading How xUDT Works on Nervos Docs.*

## Unit Testing `sUDT` in `ckb-ts-script`

First, I ran the existing `sudt.test.ts` suite (`pnpm --filter ckb-ts-scripts2 test -- src/sudt.test.ts`), and all 4 built-in tests (`sudt-simple success`, `sudt multi success`, `sudt multi failed`, and `sudt owner`) passed.

![Existing sUDT tests passing](../evidence/week-05/02-sudt-existing-tests.png)

*Figure 2. Running the built-in `sudt.test.ts` suite (4/4 passed).*

Then I added a fifth test case at the bottom of `packages/on-chain-script-tests/src/sudt.test.ts` called `sudt full burn to plain cell reclaims capacity`. In this test, two token Cells (`100` tokens + `50` tokens, each holding `142 CKB`) are consumed as inputs and turned into a single Plain CKB Cell (`284 CKB`, no Type Script, `0x` data). CKB-VM logged `verifying amount: 150 and 0` and passed (`5/5 tests` in `2.961 s`).

![Custom sUDT full burn test code](../evidence/week-05/03-sudt-full-burn-code.png)

*Figure 3. Adding the `sudt full burn to plain cell reclaims capacity` test in `sudt.test.ts`.*

![All 5 sUDT tests passing](../evidence/week-05/04-sudt-full-burn-passed.png)

*Figure 4. All 5 tests in `sudt.test.ts` passing, including the full-burn capacity reclaim test.*

## Live Practice on Testnet - Issue & Burn xUDT

To see this work outside the mock VM, I ran an Issue -> Burn experiment on **CKB Testnet** in CCC Playground (`live.ckbccc.com`) with my MetaMask Omnilock wallet.

First, I issued **1,000** custom xUDT tokens, which locked **148 CKB** inside `Output 0` (`Typed cell · 16 bytes`):

- **Issue tx hash:** `0x2ba050918b87cd435ddca568418768c5e3c96c65cac5104327e0e844a4900cb8`
- **xUDT args:** `0x6e1b371ae85712824e95b9f45125fd3dda035a07fa55f6ebcfe7f6b9cf32986700000000`

![Issuing xUDT on Testnet in CCC Playground](../evidence/week-05/05-ccc-testnet-issue-xudt.png)

*Figure 5. Issuing 1,000 xUDT tokens on Testnet (`148 CKB` locked in Output 0).*

Next, I built a burn transaction referencing that exact `148 CKB` xUDT Cell (`0x2ba050...900cb8:0`) as `Input 0` and outputting a `147 CKB` Plain Cell (`0x` data, no Type Script) back to my address. (I hit a small hiccup on my first try when `completeInputsByUdt` hadn't picked up the newly indexed Cell yet, so pointing directly to the OutPoint worked cleanly).

- **Burn & reclaim tx hash:** `0x3a3ecdf4d703219dfb6b7eea0ed7848b5cac7b2d414d505e2aa9d4884b1ebd96`
- **Confirmed block:** `23,564,877` (`95 Confirmations`, `602 Bytes`, `1,492,659 Cycles`)

![Burning xUDT on Testnet in CCC Playground](../evidence/week-05/06-ccc-testnet-burn-xudt.png)

*Figure 6. Burning the `148 CKB` xUDT Cell into a `147 CKB` Plain Cell on Testnet.*

![Testnet Explorer burn confirmation](../evidence/week-05/07-testnet-explorer-burn-xudt.png)

*Figure 7. Testnet Explorer confirming the xUDT burn and CKB capacity reclaim in Block 23,564,877.*
