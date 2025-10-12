import type { EncryptedRequest, EncryptedResponse } from "./types.js";
export declare function encryptValue(relayerUrl: string, req: EncryptedRequest): Promise<EncryptedResponse>;
