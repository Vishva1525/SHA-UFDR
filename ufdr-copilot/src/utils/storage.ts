import CryptoJS from "crypto-js";

const key = process.env.NEXT_PUBLIC_ENCRYPT_KEY || "UFDR_KEY";

export function secureStore(keyName: string, data: unknown) {
  try {
    const cipher = CryptoJS.AES.encrypt(JSON.stringify(data), key).toString();
    localStorage.setItem(keyName, cipher);
  } catch (e) {
    console.error("Encryption error:", e);
  }
}

export function secureRetrieve(keyName: string) {
  try {
    const cipher = localStorage.getItem(keyName);
    if (!cipher) return null;
    const bytes = CryptoJS.AES.decrypt(cipher, key);
    return JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
  } catch {
    return null;
  }
}

export function secureRemove(keyName: string) {
  localStorage.removeItem(keyName);
}
