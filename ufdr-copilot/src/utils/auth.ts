import CryptoJS from "crypto-js";
import { SignJWT, jwtVerify } from "jose";

const SECRET = new TextEncoder().encode(process.env.NEXT_PUBLIC_JWT_SECRET || "UFDR_SUPER_SECRET");

export async function createToken(payload: Record<string, unknown>) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("8h")
    .sign(SECRET);
}

export async function verifyToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, SECRET);
    return payload;
  } catch { return null; }
}

export function encryptData(data: Record<string, unknown>) {
  const key = process.env.NEXT_PUBLIC_ENCRYPT_KEY || "UFDR_KEY";
  return CryptoJS.AES.encrypt(JSON.stringify(data), key).toString();
}

export function decryptData(cipher: string) {
  const key = process.env.NEXT_PUBLIC_ENCRYPT_KEY || "UFDR_KEY";
  try {
    const bytes = CryptoJS.AES.decrypt(cipher, key);
    return JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
  } catch { return null; }
}

export function saveSession(token: string) {
  localStorage.setItem("ufdr_token", token);
}
export function loadSession() {
  return localStorage.getItem("ufdr_token");
}
export function clearSession() {
  localStorage.removeItem("ufdr_token");
}
