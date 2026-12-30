export interface AdminUser {
  id: string;
  email: string;
  name: string;
  nip: string;
  role: "SUPER_ADMIN" | "OPERATOR_CC" | "ADMIN_OPD";
  roleLabel: string;
  unit: string;
}

export interface CitizenUser {
  id: string;
  email: string;
  name: string;
  nik: string;
  role: "WARGA";
  roleLabel: string;
}

export const ADMIN_COOKIE_NAME = "sigap_admin_session";
export const CITIZEN_COOKIE_NAME = "sigap_citizen_session";

const AUTH_SECRET =
  process.env.AUTH_SECRET || "sigap-kota-bandar-lampung-uti-secret-2026";

async function signPayload(payloadB64: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await globalThis.crypto.subtle.importKey(
    "raw",
    enc.encode(AUTH_SECRET),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await globalThis.crypto.subtle.sign("HMAC", key, enc.encode(payloadB64));
  return Buffer.from(sig).toString("base64url");
}

export async function encodeSession<T>(user: T): Promise<string> {
  const payloadB64 = Buffer.from(JSON.stringify(user), "utf-8").toString("base64url");
  const sig = await signPayload(payloadB64);
  return `${payloadB64}.${sig}`;
}

export async function decodeSession<T extends { id?: string; role?: string }>(
  token: string | undefined
): Promise<T | null> {
  if (!token || !token.includes(".")) return null;
  try {
    const [payloadB64, sig] = token.split(".");
    if (!payloadB64 || !sig) return null;
    const expectedSig = await signPayload(payloadB64);
    if (sig !== expectedSig) return null;

    const json = Buffer.from(payloadB64, "base64url").toString("utf-8");
    const parsed = JSON.parse(json) as T;
    if (parsed && parsed.id && parsed.role) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}
