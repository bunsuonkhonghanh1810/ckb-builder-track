# Week 5 Evidence Index

This directory contains the evidence referenced by the [Week 5 report](../../reports/week-05.md).

| Evidence | Activity | Result |
| --- | --- | --- |
| [xUDT docs](01-docs-xudt-script.png) | Read *How xUDT Works* | Reviewed xUDT structure & rules |
| [Existing sUDT tests](02-sudt-existing-tests.png) | Run built-in `sudt.test.ts` | `4/4 tests passed` |
| [Full burn test code](03-sudt-full-burn-code.png) | Add capacity-reclaim test case | `2 token cells -> 1 plain cell` |
| [Full burn test passed](04-sudt-full-burn-passed.png) | Re-run `sudt.test.ts` | `5/5 tests passed` |
| [Testnet issue xUDT](05-ccc-testnet-issue-xudt.png) | Issue 1,000 xUDT on Testnet | `148 CKB` locked in `Output 0` |
| [Testnet burn xUDT](06-ccc-testnet-burn-xudt.png) | Burn xUDT Cell in CCC Playground | Reclaimed into `147 CKB` Plain Cell |
| [Explorer confirmation](07-testnet-explorer-burn-xudt.png) | Check burn tx on Testnet Explorer | Block `23,564,877` (`95 Confirmations`) |

## Transaction identifiers

- Testnet Issue xUDT (`1,000` tokens): `0x2ba050918b87cd435ddca568418768c5e3c96c65cac5104327e0e844a4900cb8`
- Testnet Burn xUDT & Reclaim CKB: `0x3a3ecdf4d703219dfb6b7eea0ed7848b5cac7b2d414d505e2aa9d4884b1ebd96`
