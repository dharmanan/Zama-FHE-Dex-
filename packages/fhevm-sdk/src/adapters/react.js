import { useState } from "react";
import { encryptValue } from "../encryption.js";
import { userDecrypt, publicDecrypt } from "../decryption.js";
export function useFhevmEncryption(relayerUrl) {
    const [encrypted, setEncrypted] = useState(null);
    const encrypt = async (req) => {
        const result = await encryptValue(relayerUrl, req);
        setEncrypted(result);
        return result;
    };
    return { encrypted, encrypt };
}
export function useFhevmDecryption(gatewayUrl) {
    const [decrypted, setDecrypted] = useState(null);
    const decrypt = async (req, type = "user") => {
        const result = type === "user"
            ? await userDecrypt(gatewayUrl, req)
            : await publicDecrypt(gatewayUrl, req);
        setDecrypted(result);
        return result;
    };
    return { decrypted, decrypt };
}
