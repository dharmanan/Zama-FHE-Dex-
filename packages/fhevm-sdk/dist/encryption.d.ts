import type { EncryptedRequest, EncryptedResponse } from "./types";
export declare function encryptValue(relayerUrl: string, req: EncryptedRequest): Promise<EncryptedResponse>;
