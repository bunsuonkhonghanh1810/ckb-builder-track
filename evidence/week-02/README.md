# Week 2 Evidence Index

This directory contains the evidence referenced by the [Week 2 report](../../reports/week-02.md). Private keys are not recorded in the report or this index.

| Evidence | Activity | Result |
| --- | --- | --- |
| [Create Token docs](01-docs-create-fungible-token.jpg) | Read xUDT guide | Tutorial reviewed |
| [Issue xUDT](02-xudt-issue-token.png) | Issue 1810 custom tokens | Token Cell created (`146 CKB`) |
| [View xUDT](03-xudt-view-token.png) | Query issued token | `Cell #0` (`1810` tokens) returned |
| [Transfer xUDT](04-xudt-transfer-token.png) | Transfer 69 tokens to account 19 | Transfer submitted |
| [Query after transfer](05-xudt-query-after-transfer.png) | Query token Cells again | Split into `69` + `1741` change |
| [Create DOB docs](06-docs-create-dob.png) | Read Create a DOB guide | Tutorial reviewed |
| [Create DOB result](07-create-dob-success.jpg) | Mint and render Spore DOB | Image rendered from Cell |
| [Simple Lock docs](08-docs-simple-lock.png) | Read Simple Lock guide | Tutorial reviewed |
| [Windows build error](09-simple-lock-win-build-error.png) | Run `pnpm build` on Windows | `esbuild` path error observed |
| [Fix build script](10-simple-lock-fix-build-script.png) | Patch `scripts/build-contract.js` | Switched to `path.join` |
| [Build success](11-simple-lock-build-success.png) | Re-run build | `hash-lock.bc` generated |
| [Deployment ready](12-simple-lock-deployment-ready.png) | Fix `deploy.js` & deploy to Devnet | Frontend `DEVNET READY` |
| [Fund Hash Lock](13-simple-lock-funded-300ckb.png) | Deposit 300 CKB to hash-lock address | `300 CKB` live capacity |
| [Wrong preimage](14-simple-lock-wrong-preimage-failed.png) | Unlock with `"I LOVE CKB"` | Rejected (`error 11`) |
| [Correct preimage](15-simple-lock-transfer-success.png) | Unlock 100 CKB with `"Hello World"` | `committed` |
| [L1 Scripting Basics](16-l1-course-using-scripts.jpg) | Read `Using Scripts` | Reviewed `hashType` & `Cell Deps` |
| [CKB Workshop](17-workshop-simple-udt-transfer.jpg) | Watch Lecture 1 | Reviewed UDT transfer flow |
| [RFC-0022 diagram](18-cryptape-tx-structure.png) | Skim Module 6 blog | Reviewed transaction structure |

## Transaction identifiers

- Issue xUDT (1810 tokens): `0x28c8c1bd29697270726a0476561fa4a16a0bd4c054484d980d24989e14ec0c22`
- Create Spore DOB: `0x545fcdb9f187e2586ccfe10478db7ba4785e61b286734b5802fbe99631018263`
- Deploy `hash-lock.bc`: `0x9e8febf7f9e5749380d54e4f4b7253ac4c1ac42f186f44522b1570bcf8bd493e`
- Deposit 300 CKB to hash-lock: `0xa497e3c60c953d4b6e2ec0e92086e73f52f6007f5f8286762bee87674f72ffdb`
- Unlock 100 CKB from hash-lock: `0xf25195b4c7d61118d96058ece57773493942f8e0504d25b15622d74cad9ac95a`
