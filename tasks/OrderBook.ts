import { task } from "hardhat/config";
import { formatBytes32String } from "@ethersproject/strings";
task("order:place", "Place encrypted order")
  .addParam("side", "buy|sell")
  .addParam("pricehandle", "Encrypted price handle")
  .addParam("priceproof", "Encrypted price proof")
  .addParam("qtyhandle", "Encrypted qty handle")
  .addParam("qtyproof", "Encrypted qty proof")
  .setAction(async (args, hre) => {
  const deployments = await hre.deployments.get("ConfidentialOrderBook");
  const contract = await hre.ethers.getContractAt("ConfidentialOrderBook", deployments.address);
    const tx = await contract.placeOrder(
  formatBytes32String(args.side),
      args.pricehandle,
      args.priceproof,
      args.qtyhandle,
      args.qtyproof
    );
    console.log(`Order placed. Tx hash: ${tx.hash}`);
  });
// Task içeriği buraya gelecek
