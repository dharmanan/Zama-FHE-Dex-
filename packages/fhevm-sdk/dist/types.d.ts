export type EncryptedRequest = {
    contract: string;
    user: string;
    value: number;
    type: "euint64";
};
export type EncryptedResponse = {
    handle: string;
    proof: string;
};
