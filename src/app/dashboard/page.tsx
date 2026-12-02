import { Suspense } from "react";
import Link from "next/link";
import prisma from "../../lib/prisma";
import type { Academia } from "@prisma/client";

async function ResumenDatosMySQL() {
  const [totalAcademias, totalCategorias, totalJugadores, pagosPendientes] =
    await Promise.all([
      prisma.academia.count(),
      prisma.categoria.count(),
      prisma.jugador.count({ where: { estatus: "ACTIVO" } }),
      prisma.pago.count({ where: { estado: "PENDIENTE" } }),
    ]);

  const academias = await prisma.academia.findMany({
    orderBy: { creadoEn: "desc" },
    take: 5,
  });

  return (
    <>
      {/* Tarjetas de métricas reales desde MySQL */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Academias Activas
          </p>
          <p className="text-3xl font-black text-white mt-2">
            {totalAcademias}
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Categorías
          </p>
          <p className="text-3xl font-black text-emerald-400 mt-2">
            {totalCategorias}
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Jugadores Activos
          </p>
          <p className="text-3xl font-black text-white mt-2">
            {totalJugadores}
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Pagos Pendientes
          </p>
          <p className="text-3xl font-black text-amber-400 mt-2">
            {pagosPendientes}
          </p>
        </div>
      </div>

      {/* Estado de Academias registradas */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <h2 className="text-lg font-bold mb-4">Academias Registradas</h2>

        {academias.length === 0 ? (
          <div className="text-center py-10 border border-dashed border-slate-800 rounded-xl">
            <p className="text-slate-300 font-medium">
              Aún no hay ninguna academia registrada en MySQL.
            </p>
            <p className="text-xs text-slate-500 mt-1">
              ¡Pero la conexión a la base de datos ya está funcionando al 100%!
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-slate-800">
            {academias.map((academia: Academia) => (
              <li
                key={academia.id}
                className="py-3 flex items-center justify-between"
              >
                <div>
                  <p className="font-semibold text-white">{academia.nombre}</p>
                  <p className="text-xs text-slate-400">
                    {academia.ciudad || "Sin ciudad"} • Plan {academia.plan}
                  </p>
                </div>
                <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Activa
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Barra superior del Dashboard */}
      <header className="border-b border-slate-800 bg-slate-900/70 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center font-black text-slate-950 text-sm">
                FG
              </div>
              <span className="text-lg font-extrabold tracking-tight">
                FUT<span className="text-emerald-400">GEST</span>
              </span>
            </Link>
            <span className="text-slate-600">/</span>
            <span className="text-sm font-medium text-slate-300">
              Panel de Control
            </span>
          </div>

          <Link
            href="/"
            className="text-xs font-medium text-slate-400 hover:text-white transition"
          >
            ← Volver al inicio
          </Link>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Resumen General
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Conectado en tiempo real a MySQL (
              <code className="text-emerald-400">futgest_db</code>)
            </p>
          </div>
        </div>

        <Suspense
          fallback={
            <div className="text-sm text-slate-400 py-10 text-center">
              Cargando datos desde MySQL...
            </div>
          }
        >
          <ResumenDatosMySQL />
        </Suspense>
      </main>
    </div>
  );
}
