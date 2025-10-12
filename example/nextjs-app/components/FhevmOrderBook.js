import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { useFhevmEncryption, useFhevmDecryption } from "../../../packages/fhevm-sdk/src/adapters/react";
const RELAYER_URL = process.env.NEXT_PUBLIC_RELAYER_URL || "https://relayer.testnet.zama.cloud";
const GATEWAY_URL = process.env.NEXT_PUBLIC_GATEWAY_URL || "https://gateway.sepolia.zama.ai/";
export default function FhevmOrderBook() {
    const [order, setOrder] = useState({
        contract: "",
        user: "",
        value: 0,
        type: "euint64",
    });
    const { encrypted, encrypt } = useFhevmEncryption(RELAYER_URL);
    const { decrypted, decrypt } = useFhevmDecryption(GATEWAY_URL);
    const handleEncrypt = async () => {
        await encrypt(order);
    };
    const handleDecrypt = async () => {
        if (!encrypted)
            return;
        const decReq = {
            contract: order.contract,
            user: order.user,
            handle: encrypted.handle,
            proof: encrypted.proof,
            type: order.type,
        };
        await decrypt(decReq, "user");
    };
    return (_jsxs("div", { children: [_jsx("h2", { children: "FHEVM Order Book" }), _jsx("input", { placeholder: "Contract", value: order.contract, onChange: (e) => setOrder({ ...order, contract: e.target.value }) }), _jsx("input", { placeholder: "User", value: order.user, onChange: (e) => setOrder({ ...order, user: e.target.value }) }), _jsx("input", { type: "number", placeholder: "Value", value: order.value, onChange: (e) => setOrder({ ...order, value: Number(e.target.value) }) }), _jsx("button", { onClick: handleEncrypt, children: "Encrypt Order" }), _jsx("button", { onClick: handleDecrypt, disabled: !encrypted, children: "Decrypt Order" }), _jsxs("div", { children: [_jsxs("pre", { children: ["Encrypted: ", JSON.stringify(encrypted, null, 2)] }), _jsxs("pre", { children: ["Decrypted: ", JSON.stringify(decrypted, null, 2)] })] })] }));
}
