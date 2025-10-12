export type EncryptedRequest = {
    contract: string;
    user: string;
    value: number;
    type: "euint64";
};
export type DecryptionRequest = {
    contract: string;
    user: string;
    handle: string;
    proof: string;
    type: "euint64";
};
export type DecryptionResponse = {
    value: number;
    revealed: boolean;
};
export type EncryptedResponse = {
    handle: string;
    proof: string;
};
