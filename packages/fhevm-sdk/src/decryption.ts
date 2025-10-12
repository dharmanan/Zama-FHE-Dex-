import type { DecryptionRequest, DecryptionResponse } from "./types.js";

// User decrypt (EIP-712 signing)
export async function userDecrypt(
  gatewayUrl: string,
  req: DecryptionRequest
): Promise<DecryptionResponse> {
  const response = await fetch(gatewayUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(req),
  });
  if (!response.ok) throw new Error(`Gateway error: ${response.status}`);
  return response.json();
}

// Public reveal
export async function publicDecrypt(
  gatewayUrl: string,
  req: DecryptionRequest
): Promise<DecryptionResponse> {
  const response = await fetch(gatewayUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(req),
  });
  if (!response.ok) throw new Error(`Gateway error: ${response.status}`);
  return response.json();
}

