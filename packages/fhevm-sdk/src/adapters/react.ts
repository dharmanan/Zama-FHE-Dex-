import { useState } from "react";
import type { EncryptedRequest, EncryptedResponse, DecryptionRequest, DecryptionResponse } from "../types.js";
import { encryptValue } from "../encryption.js";
import { userDecrypt, publicDecrypt } from "../decryption.js";

export function useFhevmEncryption(relayerUrl: string) {
  const [encrypted, setEncrypted] = useState<EncryptedResponse | null>(null);
  const encrypt = async (req: EncryptedRequest) => {
    const result = await encryptValue(relayerUrl, req);
    setEncrypted(result);
    return result;
  };
  return { encrypted, encrypt };
}

export function useFhevmDecryption(gatewayUrl: string) {
  const [decrypted, setDecrypted] = useState<DecryptionResponse | null>(null);
  const decrypt = async (req: DecryptionRequest, type: "user" | "public" = "user") => {
    const result = type === "user"
      ? await userDecrypt(gatewayUrl, req)
      : await publicDecrypt(gatewayUrl, req);
    setDecrypted(result);
    return result;
  };
  return { decrypted, decrypt };
}
