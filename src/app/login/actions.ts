"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import prisma from "../../lib/prisma";
import { crearSesion, cerrarSesionCookie } from "../../lib/auth";

export interface EstadoAuth {
  error?: string;
}

function generarSlug(nombre: string): string {
  const base = nombre
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  const sufijo = Math.floor(100 + Math.random() * 900);
  return `${base || "academia"}-${sufijo}`;
}

export async function iniciarSesionAction(
  _prevState: EstadoAuth,
  formData: FormData
): Promise<EstadoAuth> {
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");

  if (!email || !password) {
    return { error: "Por favor ingresa tu correo y contraseña." };
  }

  const usuario = await prisma.usuario.findUnique({
    where: { email },
    include: { academia: true },
  });

  if (!usuario || !usuario.activo || !usuario.academia) {
    return { error: "Credenciales incorrectas o cuenta inactiva." };
  }

  const valida = await bcrypt.compare(password, usuario.password);
  if (!valida) {
    return { error: "Credenciales incorrectas o cuenta inactiva." };
  }

  await crearSesion({
    usuarioId: usuario.id,
    nombre: usuario.nombre,
    email: usuario.email,
    rol: usuario.rol,
    academiaId: usuario.academia.id,
    academiaNombre: usuario.academia.nombre,
  });

  redirect("/dashboard");
}

export async function registrarAcademiaAction(
  _prevState: EstadoAuth,
  formData: FormData
): Promise<EstadoAuth> {
  const nombreDirector = String(formData.get("nombreDirector") || "").trim();
  const nombreAcademia = String(formData.get("nombreAcademia") || "").trim();
  const ciudad = String(formData.get("ciudad") || "").trim();
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");

  if (!nombreDirector || !nombreAcademia || !email || password.length < 6) {
    return {
      error:
        "Completa todos los campos obligatorios (contraseña mínimo de 6 caracteres).",
    };
  }

  const existente = await prisma.usuario.findUnique({
    where: { email },
  });

  if (existente) {
    return { error: "Ese correo ya está registrado. Inicia sesión." };
  }

  const passwordHash = await bcrypt.hash(password, 10);

  // Si es la primera academia del sistema y ya creaste datos de prueba antes,
  // los vinculamos o creamos una academia nueva limpia según corresponda:
  const primeraAcademiaExistente = await prisma.academia.findFirst({
    where: { usuarios: { none: {} } },
    orderBy: { id: "asc" },
  });

  const academia = primeraAcademiaExistente
    ? await prisma.academia.update({
        where: { id: primeraAcademiaExistente.id },
        data: {
          nombre: nombreAcademia,
          slug: generarSlug(nombreAcademia),
          ciudad: ciudad || null,
        },
      })
    : await prisma.academia.create({
        data: {
          nombre: nombreAcademia,
          slug: generarSlug(nombreAcademia),
          ciudad: ciudad || null,
          plan: "PRO",
        },
      });

  const usuario = await prisma.usuario.create({
    data: {
      nombre: nombreDirector,
      email,
      password: passwordHash,
      rol: "DIRECTOR",
      academiaId: academia.id,
    },
  });

  await crearSesion({
    usuarioId: usuario.id,
    nombre: usuario.nombre,
    email: usuario.email,
    rol: usuario.rol,
    academiaId: academia.id,
    academiaNombre: academia.nombre,
  });

  redirect("/dashboard");
}

export async function cerrarSesionAction() {
  await cerrarSesionCookie();
  redirect("/login");
}
