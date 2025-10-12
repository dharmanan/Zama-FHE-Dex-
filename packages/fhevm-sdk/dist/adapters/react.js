"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useFhevmEncryption = useFhevmEncryption;
exports.useFhevmDecryption = useFhevmDecryption;
const react_1 = require("react");
const encryption_js_1 = require("../encryption.js");
const decryption_js_1 = require("../decryption.js");
function useFhevmEncryption(relayerUrl) {
    const [encrypted, setEncrypted] = (0, react_1.useState)(null);
    const encrypt = async (req) => {
        const result = await (0, encryption_js_1.encryptValue)(relayerUrl, req);
        setEncrypted(result);
        return result;
    };
    return { encrypted, encrypt };
}
function useFhevmDecryption(gatewayUrl) {
    const [decrypted, setDecrypted] = (0, react_1.useState)(null);
    const decrypt = async (req, type = "user") => {
        const result = type === "user"
            ? await (0, decryption_js_1.userDecrypt)(gatewayUrl, req)
            : await (0, decryption_js_1.publicDecrypt)(gatewayUrl, req);
        setDecrypted(result);
        return result;
    };
    return { decrypted, decrypt };
}
