"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userDecrypt = userDecrypt;
exports.publicDecrypt = publicDecrypt;
// Kullanıcıya özel decryption örneği
function userDecrypt(response, userPrivateKey) {
    // Gerçek FHEVM decryption logic burada entegre edilmeli
    // Şimdilik mock: sadece handle/proof stringlerini logla
    console.log("Decrypting for user:", userPrivateKey, response);
    // Dummy return
    return 0;
}
// Public reveal için örnek
function publicDecrypt(response) {
    // Gerçek FHEVM public decryption logic burada entegre edilmeli
    console.log("Public decrypt:", response);
    // Dummy return
    return 0;
}
