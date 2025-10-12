import fetch from "node-fetch";
import fs from "fs";

const relayerUrl = "https://relayer.testnet.zama.cloud/encrypt";
const contract = "0xF8E053692CEc3381B6b4D1CC356729Aff9c66A00";
const user = "0x20cDAd07152eF163CAd9Be2cDe1766298B883d71"; // Senin wallet adresin

async function getEncrypted(value: number, type: string) {
  const body = { contract, user, value, type };
  const resp = await fetch(relayerUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  return await resp.json();
}

(async () => {
  const price = await getEncrypted(101, "euint64") as any;
  const qty = await getEncrypted(5, "euint64") as any;
  console.log("Relayer price response:", price);
  console.log("Relayer qty response:", qty);
  if (price.handle && price.proof && qty.handle && qty.proof) {
    fs.writeFileSync("scripts/encryptedOrder.json", JSON.stringify({
      priceHandle: price.handle,
      priceProof: price.proof,
      qtyHandle: qty.handle,
      qtyProof: qty.proof
    }, null, 2));
    console.log("Encrypted order params saved to scripts/encryptedOrder.json");
  } else {
    console.error("Relayer response missing handle/proof. Response:", { price, qty });
  }
})();
