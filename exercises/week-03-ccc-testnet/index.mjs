import { ccc } from "@ckb-ccc/ccc";

const ADDRESS =
  "ckt1qrejnmlar3r452tcg57gvq8patctcgy8acync0hxfnyka35ywafvkqgp7q7l2skp62uuwgltxnejax609sz56lhkqqhxk78f";
const TX_HASH =
  "0xe3cc20dcdd9bd0b87f8a7e8af5fc42a83ad8665fcca48ccf548f380059bd558e";

async function main() {
  const client = new ccc.ClientPublicTestnet();

  const tip = await client.getTip();
  console.log("Testnet tip block:", tip.toString());

  const { script: lock } = await ccc.Address.fromString(ADDRESS, client);
  const balance = await client.getBalance([lock]);
  console.log("Address:", ADDRESS);
  console.log("Balance:", ccc.fixedPointToString(balance), "CKB");

  let cellCount = 0;
  for await (const cell of client.findCellsByLock(lock, undefined, true)) {
    cellCount++;
    console.log(
      `  Cell #${cellCount}: ${ccc.fixedPointToString(cell.cellOutput.capacity)} CKB (${cell.outPoint.txHash}:${cell.outPoint.index})`
    );
  }

  const txInfo = await client.getTransaction(TX_HASH);
  console.log("Latest Testnet Tx:", TX_HASH);
  console.log("Tx status:", txInfo?.status ?? "not found");
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
