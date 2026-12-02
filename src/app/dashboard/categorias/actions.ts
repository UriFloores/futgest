"use server";

import { revalidatePath } from "next/cache";
import prisma from "../../../lib/prisma";

export async function crearCategoria(formData: FormData) {
  const nombre = String(formData.get("nombre") || "").trim();
  const horario = String(formData.get("horario") || "").trim();
  const costoRaw = String(formData.get("costoMensual") || "0").trim();
  const costoMensual = Number.isNaN(parseFloat(costoRaw))
    ? 0
    : parseFloat(costoRaw);

  if (!nombre) return;

  // Garantizamos una academia base mientras conectamos el flujo de Login/Registro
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

  await prisma.categoria.create({
    data: {
      nombre,
      horario: horario || null,
      costoMensual,
      academiaId: academia.id,
    },
  });

  revalidatePath("/dashboard/categorias");
  revalidatePath("/dashboard");
}

export async function eliminarCategoria(formData: FormData) {
  const id = Number(formData.get("id"));
  if (!id) return;

  await prisma.categoria.delete({
    where: { id },
  });

  revalidatePath("/dashboard/categorias");
  revalidatePath("/dashboard");
}
