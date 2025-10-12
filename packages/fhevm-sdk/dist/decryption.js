"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userDecrypt = userDecrypt;
exports.publicDecrypt = publicDecrypt;
// User decrypt (EIP-712 signing)
async function userDecrypt(gatewayUrl, req) {
    const response = await fetch(gatewayUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(req),
    });
    if (!response.ok)
        throw new Error(`Gateway error: ${response.status}`);
    return response.json();
}
// Public reveal
async function publicDecrypt(gatewayUrl, req) {
    const response = await fetch(gatewayUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(req),
    });
    if (!response.ok)
        throw new Error(`Gateway error: ${response.status}`);
    return response.json();
}
