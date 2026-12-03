"use server";

import { revalidatePath } from "next/cache";
import prisma from "../../../lib/prisma";

export async function crearJugador(formData: FormData) {
  const nombre = String(formData.get("nombre") || "").trim();
  const apellidos = String(formData.get("apellidos") || "").trim();
  const fechaNacimientoRaw = String(formData.get("fechaNacimiento") || "").trim();
  const categoriaIdRaw = String(formData.get("categoriaId") || "").trim();
  const posicion = String(formData.get("posicion") || "").trim();
  const numeroCamisetaRaw = String(formData.get("numeroCamiseta") || "").trim();
  const tutorNombre = String(formData.get("tutorNombre") || "").trim();
  const tutorTelefono = String(formData.get("tutorTelefono") || "").trim();
  const alergiasMedicas = String(formData.get("alergiasMedicas") || "").trim();

  if (!nombre || !apellidos || !fechaNacimientoRaw || !tutorNombre || !tutorTelefono) {
    return;
  }

  let academia = await prisma.academia.findFirst({
    orderBy: { id: "asc" },
  });

  if (!academia) {
    academia = await prisma.academia.create({
      data: {
        nombre: "Academia Filial Principal",
        slug: "academia-filial-principal",
        ciudad: "Veracruz",
        plan: "PRO",
      },
    });
  }

  const categoriaId = categoriaIdRaw ? Number(categoriaIdRaw) : null;
  const numeroCamiseta = numeroCamisetaRaw ? Number(numeroCamisetaRaw) : null;

  await prisma.jugador.create({
    data: {
      nombre,
      apellidos,
      fechaNacimiento: new Date(`${fechaNacimientoRaw}T12:00:00`),
      posicion: posicion || null,
      numeroCamiseta: Number.isNaN(numeroCamiseta) ? null : numeroCamiseta,
      tutorNombre,
      tutorTelefono,
      alergiasMedicas: alergiasMedicas || null,
      estatus: "ACTIVO",
      academiaId: academia.id,
      categoriaId: categoriaId && !Number.isNaN(categoriaId) ? categoriaId : null,
    },
  });

  revalidatePath("/dashboard/jugadores");
  revalidatePath("/dashboard/categorias");
  revalidatePath("/dashboard");
}

export async function editarJugador(formData: FormData) {
  const id = Number(formData.get("id"));
  const nombre = String(formData.get("nombre") || "").trim();
  const apellidos = String(formData.get("apellidos") || "").trim();
  const fechaNacimientoRaw = String(formData.get("fechaNacimiento") || "").trim();
  const categoriaIdRaw = String(formData.get("categoriaId") || "").trim();
  const posicion = String(formData.get("posicion") || "").trim();
  const numeroCamisetaRaw = String(formData.get("numeroCamiseta") || "").trim();
  const tutorNombre = String(formData.get("tutorNombre") || "").trim();
  const tutorTelefono = String(formData.get("tutorTelefono") || "").trim();
  const alergiasMedicas = String(formData.get("alergiasMedicas") || "").trim();
  const estatus = String(formData.get("estatus") || "ACTIVO").trim();

  if (!id || !nombre || !apellidos || !fechaNacimientoRaw || !tutorNombre || !tutorTelefono) {
    return;
  }

  const categoriaId = categoriaIdRaw ? Number(categoriaIdRaw) : null;
  const numeroCamiseta = numeroCamisetaRaw ? Number(numeroCamisetaRaw) : null;

  await prisma.jugador.update({
    where: { id },
    data: {
      nombre,
      apellidos,
      fechaNacimiento: new Date(`${fechaNacimientoRaw}T12:00:00`),
      posicion: posicion || null,
      numeroCamiseta: Number.isNaN(numeroCamiseta) ? null : numeroCamiseta,
      tutorNombre,
      tutorTelefono,
      alergiasMedicas: alergiasMedicas || null,
      estatus,
      categoriaId: categoriaId && !Number.isNaN(categoriaId) ? categoriaId : null,
    },
  });

  revalidatePath("/dashboard/jugadores");
  revalidatePath("/dashboard/categorias");
  revalidatePath("/dashboard");
}

export async function eliminarJugador(formData: FormData) {
  const id = Number(formData.get("id"));
  if (!id) return;

  await prisma.jugador.delete({
    where: { id },
  });

  revalidatePath("/dashboard/jugadores");
  revalidatePath("/dashboard/categorias");
  revalidatePath("/dashboard");
}
