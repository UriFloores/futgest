import { cookies } from "next/headers";
import crypto from "crypto";

const COOKIE_NAME = "futgest_session";
const SECRET = process.env.AUTH_SECRET || "futgest-secret-key-2026-veracruz";

export interface SesionUsuario {
  usuarioId: number;
  nombre: string;
  email: string;
  rol: string;
  academiaId: number;
  academiaNombre: string;
}

function firmar(payload: string): string {
  const firma = crypto
    .createHmac("sha256", SECRET)
    .update(payload)
    .digest("hex");
  return `${Buffer.from(payload).toString("base64url")}.${firma}`;
}

function verificar(token: string): SesionUsuario | null {
  const [encoded, firma] = token.split(".");
  if (!encoded || !firma) return null;

  const payload = Buffer.from(encoded, "base64url").toString("utf8");
  const esperada = crypto
    .createHmac("sha256", SECRET)
    .update(payload)
    .digest("hex");

  if (firma !== esperada) return null;

  try {
    return JSON.parse(payload) as SesionUsuario;
  } catch {
    return null;
  }
}

export async function crearSesion(datos: SesionUsuario) {
  const cookieStore = await cookies();
  const token = firmar(JSON.stringify(datos));

  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 días
  });
}

export async function obtenerSesion(): Promise<SesionUsuario | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verificar(token);
}

export async function cerrarSesionCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}
