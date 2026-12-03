"use server";

import { revalidatePath } from "next/cache";
import prisma from "../../../lib/prisma";

export async function registrarPago(formData: FormData) {
  const jugadorId = Number(formData.get("jugadorId"));
  const concepto = String(formData.get("concepto") || "").trim();
  const montoRaw = String(formData.get("monto") || "0").trim();
  const estado = String(formData.get("estado") || "PAGADO").trim();
  const metodoPago = String(formData.get("metodoPago") || "").trim();

  const monto = Number.isNaN(parseFloat(montoRaw)) ? 0 : parseFloat(montoRaw);

  if (!jugadorId || !concepto || monto <= 0) return;

  const jugador = await prisma.jugador.findUnique({
    where: { id: jugadorId },
    select: { academiaId: true },
  });

  if (!jugador) return;

  await prisma.pago.create({
    data: {
      jugadorId,
      academiaId: jugador.academiaId,
      concepto,
      monto,
      estado,
      metodoPago: estado === "PAGADO" ? metodoPago || "EFECTIVO" : null,
      fechaPago: estado === "PAGADO" ? new Date() : null,
    },
  });

  revalidatePath("/dashboard/finanzas");
  revalidatePath("/dashboard");
}

export async function marcarPagoComoPagado(formData: FormData) {
  const id = Number(formData.get("id"));
  const metodoPago = String(formData.get("metodoPago") || "EFECTIVO").trim();

  if (!id) return;

  await prisma.pago.update({
    where: { id },
    data: {
      estado: "PAGADO",
      metodoPago,
      fechaPago: new Date(),
    },
  });

  revalidatePath("/dashboard/finanzas");
  revalidatePath("/dashboard");
}

export async function eliminarPago(formData: FormData) {
  const id = Number(formData.get("id"));
  if (!id) return;

  await prisma.pago.delete({
    where: { id },
  });

  revalidatePath("/dashboard/finanzas");
  revalidatePath("/dashboard");
}
