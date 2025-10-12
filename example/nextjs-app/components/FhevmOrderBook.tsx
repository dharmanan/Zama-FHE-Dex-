import React, { useState } from "react";
import { useFhevmEncryption, useFhevmDecryption } from "./adapters/react";
import type { EncryptedRequest, DecryptionRequest } from "../../../packages/fhevm-sdk/src/types";

const RELAYER_URL = process.env.NEXT_PUBLIC_RELAYER_URL || "https://relayer.testnet.zama.cloud";
const GATEWAY_URL = process.env.NEXT_PUBLIC_GATEWAY_URL || "https://gateway.sepolia.zama.ai/";

export default function FhevmOrderBook() {
  const [order, setOrder] = useState<EncryptedRequest>({
    contract: "",
    user: "",
    value: 0,
    type: "euint64",
  });
  const { encrypted, encrypt } = useFhevmEncryption(RELAYER_URL);
  const { decrypted, decrypt } = useFhevmDecryption(GATEWAY_URL);

  const handleEncrypt = async () => {
    await encrypt(order);
  };

  const handleDecrypt = async () => {
    if (!encrypted) return;
    const decReq: DecryptionRequest = {
      contract: order.contract,
      user: order.user,
      handle: encrypted.handle,
      proof: encrypted.proof,
      type: order.type,
    };
    await decrypt(decReq, "user");
  };

  return (
    <div>
      <h2>FHEVM Order Book</h2>
      <input
        placeholder="Contract"
        value={order.contract}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setOrder({ ...order, contract: e.target.value })}
      />
      <input
        placeholder="User"
        value={order.user}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setOrder({ ...order, user: e.target.value })}
      />
      <input
        type="number"
        placeholder="Value"
        value={order.value}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setOrder({ ...order, value: Number(e.target.value) })}
      />
      <button onClick={handleEncrypt}>Encrypt Order</button>
      <button onClick={handleDecrypt} disabled={!encrypted}>Decrypt Order</button>
      <div>
        <pre>Encrypted: {encrypted ? JSON.stringify(encrypted, null, 2) : "Henüz şifrelenmedi"}</pre>
        <pre>Decrypted: {decrypted ? JSON.stringify(decrypted, null, 2) : "Henüz çözülmedi"}</pre>
      </div>
    </div>
  );
}
