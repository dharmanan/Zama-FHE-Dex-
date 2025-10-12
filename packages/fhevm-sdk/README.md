# Universal FHEVM SDK

A framework-agnostic SDK for confidential dApps on Zama FHEVM.

## Quickstart

Install:
```bash
npm install @zama/fhevm-sdk
```

Usage:
```ts
import { encryptValue } from "@zama/fhevm-sdk";

const encrypted = await encryptValue(relayerUrl, {
  contract,
  user,
  value,
  type: "euint64",
});
```

## Next.js/React Integration Example

```tsx
import { useFhevmEncryption, useFhevmDecryption } from "@zama/fhevm-sdk/adapters/react";

const RELAYER_URL = process.env.NEXT_PUBLIC_RELAYER_URL;
const GATEWAY_URL = process.env.NEXT_PUBLIC_GATEWAY_URL;

export default function FhevmOrderBook() {
  const [order, setOrder] = useState({ contract: "", user: "", value: 0, type: "euint64" });
  const { encrypted, encrypt } = useFhevmEncryption(RELAYER_URL);
  const { decrypted, decrypt } = useFhevmDecryption(GATEWAY_URL);

  // ... UI code ...
}
```

## Buy/Sell/Reveal Dummy Flow

1. Order bilgilerini girin
2. "Encrypt Order" ile relayer üzerinden handle/proof alın
3. "Decrypt Order" ile gateway üzerinden reveal işlemini test edin

Gerçek handle/proof için relayer whitelist bekleniyorsa dummy ile test edebilirsiniz.

## Quickstart: Next.js/React

```typescript
import { useFhevmEncryption, useFhevmDecryption } from "@zama/fhevm-sdk/adapters/react";

const { encrypted, encrypt } = useFhevmEncryption(relayerUrl);
const { decrypted, decrypt } = useFhevmDecryption(gatewayUrl);

// Encrypt
const encrypted = await encrypt({ contract, user, value, type: "euint64" });

// Decrypt
const decrypted = await decrypt({ contract, user, handle, proof, type: "euint64" }, "user");
```
