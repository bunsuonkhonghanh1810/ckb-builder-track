import * as bindings from "@ckb-js-std/bindings";
import { HighLevel } from "@ckb-js-std/core";

const MIN_OUTPUT_CAPACITY = 100n * 100_000_000n;
const ERROR_CAPACITY_TOO_LOW = 10;

function main(): number {
  const capacity = HighLevel.loadCellCapacity(0, bindings.SOURCE_OUTPUT);
  console.log(`Output #0 capacity (shannons): ${capacity}`);

  if (capacity < MIN_OUTPUT_CAPACITY) {
    console.log("Rejected: Output #0 must be at least 100 CKB");
    return ERROR_CAPACITY_TOO_LOW;
  }

  console.log("Accepted: Output #0 meets minimum 100 CKB requirement");
  return 0;
}

bindings.exit(main());
