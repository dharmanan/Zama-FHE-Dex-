import type { EncryptedRequest, EncryptedResponse } from "./types.js";

// Relayer endpointini parametre olarak alır, istek atar.
export async function encryptValue(
  relayerUrl: string,
  req: EncryptedRequest
): Promise<EncryptedResponse> {
  const response = await fetch(relayerUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(req),
  });
  if (!response.ok) throw new Error(`Relayer error: ${response.status}`);
  return response.json();
}
