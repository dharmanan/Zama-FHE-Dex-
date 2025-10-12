import type { EncryptedRequest, EncryptedResponse, DecryptionRequest, DecryptionResponse } from "../types.js";
export declare function useFhevmEncryption(relayerUrl: string): {
    encrypted: EncryptedResponse | null;
    encrypt: (req: EncryptedRequest) => Promise<EncryptedResponse>;
};
export declare function useFhevmDecryption(gatewayUrl: string): {
    decrypted: DecryptionResponse | null;
    decrypt: (req: DecryptionRequest, type?: "user" | "public") => Promise<DecryptionResponse>;
};
