"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.encryptValue = encryptValue;
// Relayer endpointini parametre olarak alır, istek atar.
async function encryptValue(relayerUrl, req) {
    const response = await fetch(relayerUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(req),
    });
    if (!response.ok)
        throw new Error(`Relayer error: ${response.status}`);
    return response.json();
}
