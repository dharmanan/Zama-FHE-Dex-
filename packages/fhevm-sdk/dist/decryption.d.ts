import type { EncryptedResponse } from "./types";
export declare function userDecrypt(response: EncryptedResponse, userPrivateKey: string): number;
export declare function publicDecrypt(response: EncryptedResponse): number;
