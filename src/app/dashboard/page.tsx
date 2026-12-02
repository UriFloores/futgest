import { Suspense } from "react";
import prisma from "../../lib/prisma";
import { Users, TrendingUp, Search, Filter } from "lucide-react";

async function ContenidoDashboard() {
  const [totalJugadores, totalCategorias, pagosPagados, jugadoresRecientes] =
    await Promise.all([
      prisma.jugador.count({ where: { estatus: "ACTIVO" } }),
      prisma.categoria.count(),
      prisma.pago.aggregate({
        where: { estado: "PAGADO" },
        _sum: { monto: true },
      }),
      prisma.jugador.findMany({
        include: {
          categoria: true,
          pagos: {
            orderBy: { creadoEn: "desc" },
            take: 1,
          },
        },
        orderBy: { creadoEn: "desc" },
        take: 6,
      }),
    ]);

  const ingresosTotales = Number(pagosPagados._sum.monto || 0);

  return (
    <div className="space-y-8">
      {/* 3 Tarjetas KPI estilo mockup con soporte Claro / Oscuro */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* KPI 1: Total Jugadores */}
        <div className="bg-white dark:bg-[#0F2138] border border-slate-200/80 dark:border-[#1B3456] rounded-2xl p-6 shadow-xs flex items-center justify-between transition-colors">
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Total Jugadores
            </p>
            <p className="text-3xl font-extrabold tracking-tight mt-1 text-[#0B192C] dark:text-white">
              {totalJugadores}
            </p>
            <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mt-2">
              ▲ Activos en plantilla
            </p>
          </div>
          <div className="w-12 h-12 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
            <Users className="w-6 h-6" />
          </div>
        </div>

        {/* KPI 2: Categorías / Equipos Activos */}
        <div className="bg-white dark:bg-[#0F2138] border border-slate-200/80 dark:border-[#1B3456] rounded-2xl p-6 shadow-xs flex items-center justify-between transition-colors">
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Equipos / Categorías
            </p>
            <p className="text-3xl font-extrabold tracking-tight mt-1 text-[#0B192C] dark:text-white">
              {totalCategorias}
            </p>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-2">
              Divisiones registradas
            </p>
          </div>
          <div className="w-12 h-12 rounded-full bg-[#0B192C]/10 dark:bg-sky-500/15 text-[#0B192C] dark:text-sky-400 flex items-center justify-center shrink-0">
            <Users className="w-6 h-6" />
          </div>
        </div>

        {/* KPI 3: Ingresos Mensuales */}
        <div className="bg-white dark:bg-[#0F2138] border border-slate-200/80 dark:border-[#1B3456] rounded-2xl p-6 shadow-xs flex items-center justify-between transition-colors">
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Ingresos Registrados
            </p>
            <p className="text-3xl font-extrabold tracking-tight mt-1 text-[#0B192C] dark:text-white">
              ${ingresosTotales.toLocaleString("es-MX")} MXN
            </p>
            <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mt-2">
              Pagos confirmados en MySQL
            </p>
          </div>
          <div className="w-12 h-12 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Tabla: Jugadores Recientes */}
      <div className="bg-white dark:bg-[#0F2138] border border-slate-200/80 dark:border-[#1B3456] rounded-2xl p-6 shadow-xs transition-colors">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h2 className="text-lg font-bold text-[#0B192C] dark:text-white">
            Jugadores Recientes
          </h2>

          {/* Barra de búsqueda y filtro estilo mockup */}
          <div className="flex items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Buscar jugador..."
                className="w-full pl-9 pr-4 py-2 text-sm rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <button
              type="button"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-slate-600 dark:text-slate-300 hover:border-emerald-500/50 transition"
            >
              <Filter className="w-4 h-4" />
              <span>Filtrar</span>
            </button>
          </div>
        </div>

        {/* Contenido de la Tabla */}
        {jugadoresRecientes.length === 0 ? (
          <div className="text-center py-12 border border-dashed border-slate-200 dark:border-[#1B3456] rounded-xl">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              Aún no hay jugadores registrados en tu academia.
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Cuando des de alta tus categorías y alumnos, aparecerán listados
              aquí mismo.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-[#1B3456] text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <th className="py-3.5 px-4">Nombre</th>
                  <th className="py-3.5 px-4">Categoría</th>
                  <th className="py-3.5 px-4">Posición</th>
                  <th className="py-3.5 px-4">Estado</th>
                  <th className="py-3.5 px-4">Último Pago</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-[#162B47] text-sm">
                {jugadoresRecientes.map((jugador) => {
                  const ultimoPago = jugador.pagos[0];
                  const esActivo = jugador.estatus === "ACTIVO";

                  return (
                    <tr
                      key={jugador.id}
                      className="hover:bg-slate-50/80 dark:hover:bg-[#132844]/60 transition"
                    >
                      <td className="py-3.5 px-4 font-semibold text-[#0B192C] dark:text-white flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#0B192C] dark:bg-emerald-500/20 text-white dark:text-emerald-400 font-bold text-xs flex items-center justify-center shrink-0">
                          {jugador.nombre.charAt(0)}
                          {jugador.apellidos.charAt(0)}
                        </div>
                        <span>
                          {jugador.nombre} {jugador.apellidos}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">
                        {jugador.categoria?.nombre || "Sin categoría"}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">
                        {jugador.posicion || "Por definir"}
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${
                            esActivo
                              ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30"
                              : "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30"
                          }`}
                        >
                          {esActivo ? "Activo" : jugador.estatus}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-500 dark:text-slate-400">
                        {ultimoPago
                          ? new Date(ultimoPago.creadoEn).toLocaleDateString(
                              "es-MX"
                            )
                          : "Sin registros"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="text-sm text-slate-500 dark:text-slate-400 py-12 text-center">
          Cargando panel de la academia...
        </div>
      }
    >
      <ContenidoDashboard />
    </Suspense>
  );
}
