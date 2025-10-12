import type { DecryptionRequest, DecryptionResponse } from "./types.js";
export declare function userDecrypt(gatewayUrl: string, req: DecryptionRequest): Promise<DecryptionResponse>;
export declare function publicDecrypt(gatewayUrl: string, req: DecryptionRequest): Promise<DecryptionResponse>;
