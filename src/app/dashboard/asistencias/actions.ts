"use server";

import { revalidatePath } from "next/cache";
import prisma from "../../../lib/prisma";

function parseFechaUTC(fechaStr: string) {
  return new Date(`${fechaStr}T00:00:00.000Z`);
}

export async function registrarAsistenciaIndividual(formData: FormData) {
  const jugadorId = Number(formData.get("jugadorId"));
  const fechaStr = String(formData.get("fecha") || "").trim();
  const estado = String(formData.get("estado") || "PRESENTE").trim();
  const observacion = String(formData.get("observacion") || "").trim();

  if (!jugadorId || !fechaStr) return;

  const jugador = await prisma.jugador.findUnique({
    where: { id: jugadorId },
    select: { academiaId: true },
  });

  if (!jugador) return;

  const fecha = parseFechaUTC(fechaStr);

  await prisma.asistencia.upsert({
    where: {
      jugadorId_fecha: {
        jugadorId,
        fecha,
      },
    },
    update: {
      estado,
      observacion: observacion || null,
    },
    create: {
      jugadorId,
      academiaId: jugador.academiaId,
      fecha,
      estado,
      observacion: observacion || null,
    },
  });

  revalidatePath("/dashboard/asistencias");
}

export async function marcarTodosPresentes(formData: FormData) {
  const fechaStr = String(formData.get("fecha") || "").trim();
  const categoriaIdRaw = String(formData.get("categoriaId") || "").trim();

  if (!fechaStr) return;

  const fecha = parseFechaUTC(fechaStr);
  const categoriaId = categoriaIdRaw ? Number(categoriaIdRaw) : undefined;

  const jugadores = await prisma.jugador.findMany({
    where: {
      estatus: "ACTIVO",
      ...(categoriaId && !Number.isNaN(categoriaId) ? { categoriaId } : {}),
    },
    select: { id: true, academiaId: true },
  });

  await Promise.all(
    jugadores.map((j) =>
      prisma.asistencia.upsert({
        where: {
          jugadorId_fecha: {
            jugadorId: j.id,
            fecha,
          },
        },
        update: { estado: "PRESENTE" },
        create: {
          jugadorId: j.id,
          academiaId: j.academiaId,
          fecha,
          estado: "PRESENTE",
        },
      })
    )
  );

  revalidatePath("/dashboard/asistencias");
}
