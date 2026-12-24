# CKBuilder Weekly Report - Week 4

**Author:** Do Duc Minh Quang<br>
**Reporting period:** 17 December - 24 December 2026<br>
**Status:** Completed<br>
**Scope:** Intro to Script, TypeScript scripting (`ckb-js-vm`), `ckb-testtool` unit tests, Windows environment fixes, Molecule serialization (`ccc-molecule`), and a custom Min-100-CKB Output Guard script

## Overview

In Week 4, I moved into writing and testing on-chain CKB Scripts. After checking what was needed to compile Rust contracts on Windows (installing the RISC-V target plus `clang`/LLVM), I decided to focus on the **TypeScript (`ckb-js-vm`)** scripting track instead, so it stays consistent with the CCC stack I used in Weeks 1-3.

I read the core Script and JS Quick Start docs, fixed a few Windows compatibility bugs to get the `simple-lock` and `ckb-ts-script` Jest test suites passing, practiced Molecule serialization with `ccc-molecule`, and wrote my own small `Min-100-CKB Output Guard` contract with both positive and negative unit tests.

## Script Basics & JS Quick Start

I started by reading *Intro to Script* and *JavaScript Script Quick Start* on Nervos Docs. The main takeaway was how CKB-VM validates scripts: returning `0` means the script passes, while any non-zero exit code rejects the transaction. Lock Scripts run on input Cells to check authorization, while Type Scripts run on both input and output Cells to validate state rules.

![Intro to Script on Nervos Docs](../evidence/week-04/01-docs-intro-to-script.png)

*Figure 1. Reading Intro to Script on Nervos Docs.*

![JavaScript Script Quick Start](../evidence/week-04/02-docs-js-quick-start.png)

*Figure 2. Reviewing the TypeScript contract structure and Jest setup in JS Quick Start.*

## Running `simple-lock` Unit Tests (Windows PATH Fix)

When I ran `pnpm test` in `docs.nervos.org/examples/dApp/simple-lock`, `frontend-transaction.test.ts` passed, but `hash-lock.mock.test.ts` failed with `ckb-debugger not found`.

Checking the system showed that `offckb` had placed `ckb-debugger.cmd` in the npm global folder, while the real `ckb-debugger.exe` lived in `AppData\Local\offckb-nodejs\Data\tools`, which wasn't in Windows `PATH` (and `ckb-testtool` spawns `.exe` directly). After adding that `tools` folder to my Windows User `PATH` permanently and opening a new terminal, all **12/12 tests** passed (`13,086,867` cycles).

![ckb-debugger not found error](../evidence/week-04/03-simple-lock-debugger-not-found.png)

*Figure 3. Initial `ckb-debugger not found` failure in `hash-lock.mock.test.ts`.*

![simple-lock tests passed](../evidence/week-04/04-simple-lock-tests-passed.png)

*Figure 4. All 12 tests in `simple-lock` passing after adding `ckb-debugger.exe` to Windows PATH.*

## Running `ckb-ts-script` Examples

Next, I installed and tested `docs.nervos.org/examples/ckb-ts-script`, which includes TypeScript contract examples like `sudt`, `check-type-id`, `call-syscalls`, `fib`, and `ipc`.

On Windows `cmd`, I hit three setup issues:
1. `ERR_PNPM_IGNORED_BUILDS` blocking `esbuild` and `secp256k1` build scripts (fixed by setting `esbuild: true` and `secp256k1: true` in `pnpm-workspace.yaml`).
2. `'NODE_OPTIONS' is not recognized` in `packages/on-chain-script-tests/package.json` (removed the inline Linux env prefix so Jest runs cleanly on `cmd`).
3. `'cp' is not recognized` in `contracts/call-syscalls/package.json` (replaced `mkdir -p` and `cp` with a cross-platform `node -e` `fs` script).

After fixing those, all 10 contracts built and all **4 test suites (12/12 tests)** passed in `4.96 s`.

![ckb-ts-script Windows errors](../evidence/week-04/05-ckb-ts-script-win-error.png)

*Figure 5. Initial Windows build and `NODE_OPTIONS` errors in `ckb-ts-script`.*

![ckb-ts-script tests passed](../evidence/week-04/06-ckb-ts-script-tests-passed.png)

*Figure 6. All 4 test suites (12 tests) in `ckb-ts-script` passing on Windows.*

## Molecule Serialization (`ccc-molecule`)

To see how CKB serializes structured data into bytes, I ran the `docs.nervos.org/examples/dApp/ccc-molecule` examples (`npx tsx src/basic.ts` and `npx tsx src/full-example.ts`). The basic script showed how structs, vectors, tables, and unions pack into byte arrays, while `full-example.ts` serialized an RPG `Hero` object (`69 bytes`) and deserialized it back cleanly.

![ccc-molecule basic example](../evidence/week-04/07-ccc-molecule-basic.png)

*Figure 7. Running `src/basic.ts` to inspect Molecule byte encodings.*

![ccc-molecule full example](../evidence/week-04/08-ccc-molecule-full-example.png)

*Figure 8. Serializing and deserializing the RPG `Hero` and `monster` structs in `src/full-example.ts`.*

## Custom Script - Min-100-CKB Output Guard

To write something beyond a basic `Hello World` log, I modified `contracts/hello-world/src/index.ts` into a Lock Script that checks the transaction's output capacity using `HighLevel.loadCellCapacity(0, bindings.SOURCE_OUTPUT)`. If `Output #0` has less than `100 CKB` (`100n * 100_000_000n` shannons), the script rejects the transaction with exit code `10`; otherwise it returns `0`.

I then updated `packages/on-chain-script-tests/src/index.test.ts` with two test cases:
- **Positive test (`verifySuccess`):** `Output #0 = 100 CKB` -> accepted (`exit code 0`).
- **Negative test (`verifyFailure(10, true)`):** `Output #0 = 61 CKB` -> rejected with exit code `10`.

![Custom output guard tests passing](../evidence/week-04/09-custom-output-guard-tests.png)

*Figure 9. Min-100-CKB Output Guard contract and Jest test suite passing (4/4 tests).*
