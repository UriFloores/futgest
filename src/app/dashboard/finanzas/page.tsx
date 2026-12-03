import { Suspense } from "react";
import prisma from "../../../lib/prisma";
import {
  registrarPago,
  marcarPagoComoPagado,
  eliminarPago,
} from "./actions";
import {
  Wallet,
  TrendingUp,
  Clock,
  PlusCircle,
  CheckCircle2,
  Trash2,
  Receipt,
} from "lucide-react";

async function ContenidoFinanzas() {
  const [jugadores, pagos] = await Promise.all([
    prisma.jugador.findMany({
      where: { estatus: "ACTIVO" },
      include: {
        categoria: {
          select: { nombre: true, costoMensual: true },
        },
      },
      orderBy: [{ apellidos: "asc" }, { nombre: "asc" }],
    }),
    prisma.pago.findMany({
      include: {
        jugador: {
          include: {
            categoria: { select: { nombre: true } },
          },
        },
      },
      orderBy: { creadoEn: "desc" },
    }),
  ]);

  let totalCobrado = 0;
  let totalPendiente = 0;

  pagos.forEach((p) => {
    const valor = Number(p.monto);
    if (p.estado === "PAGADO") totalCobrado += valor;
    else totalPendiente += valor;
  });

  return (
    <div className="space-y-8">
      {/* KPIs Financieros */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-[#0F2138] border border-slate-200/80 dark:border-[#1B3456] rounded-2xl p-6 shadow-xs flex items-center justify-between transition-colors">
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Ingresos Cobrados
            </p>
            <p className="text-3xl font-extrabold tracking-tight mt-1 text-emerald-600 dark:text-emerald-400">
              ${totalCobrado.toLocaleString("es-MX")} MXN
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
              Pagos liquidados en caja/banco
            </p>
          </div>
          <div className="w-12 h-12 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white dark:bg-[#0F2138] border border-slate-200/80 dark:border-[#1B3456] rounded-2xl p-6 shadow-xs flex items-center justify-between transition-colors">
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Por Cobrar / Pendiente
            </p>
            <p className="text-3xl font-extrabold tracking-tight mt-1 text-amber-600 dark:text-amber-400">
              ${totalPendiente.toLocaleString("es-MX")} MXN
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
              Mensualidades o cargos abiertos
            </p>
          </div>
          <div className="w-12 h-12 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white dark:bg-[#0F2138] border border-slate-200/80 dark:border-[#1B3456] rounded-2xl p-6 shadow-xs flex items-center justify-between transition-colors">
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Total Movimientos
            </p>
            <p className="text-3xl font-extrabold tracking-tight mt-1 text-[#0B192C] dark:text-white">
              {pagos.length}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
              Recibos registrados en MySQL
            </p>
          </div>
          <div className="w-12 h-12 rounded-full bg-[#0B192C]/10 dark:bg-sky-500/15 text-[#0B192C] dark:text-sky-400 flex items-center justify-center shrink-0">
            <Wallet className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Formulario de Nuevo Cobro / Cargo */}
      <div className="bg-white dark:bg-[#0F2138] border border-slate-200/80 dark:border-[#1B3456] rounded-2xl p-6 shadow-xs transition-colors">
        <div className="mb-5">
          <h2 className="text-lg font-bold text-[#0B192C] dark:text-white">
            Registrar Pago o Cargo
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Asienta mensualidades, inscripciones o uniformes de tus alumnos.
          </p>
        </div>

        <form
          action={registrarPago}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 items-end"
        >
          <div className="lg:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Jugador *
            </label>
            <select
              name="jugadorId"
              required
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-white focus:outline-none focus:border-emerald-500"
            >
              <option value="">Selecciona un jugador...</option>
              {jugadores.map((j) => (
                <option key={j.id} value={j.id}>
                  {j.nombre} {j.apellidos}
                  {j.categoria
                    ? ` (${j.categoria.nombre} - $${Number(
                        j.categoria.costoMensual
                      )})`
                    : ""}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Concepto *
            </label>
            <input
              type="text"
              name="concepto"
              required
              placeholder="Ej. Mensualidad Diciembre"
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Monto (MXN) *
            </label>
            <input
              type="number"
              name="monto"
              required
              min="1"
              step="0.01"
              placeholder="200"
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Estado y Método
            </label>
            <div className="grid grid-cols-2 gap-2">
              <select
                name="estado"
                defaultValue="PAGADO"
                className="w-full px-2.5 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-white focus:outline-none focus:border-emerald-500"
              >
                <option value="PAGADO">Pagado</option>
                <option value="PENDIENTE">Pendiente</option>
              </select>

              <select
                name="metodoPago"
                defaultValue="EFECTIVO"
                className="w-full px-2.5 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-white focus:outline-none focus:border-emerald-500"
              >
                <option value="EFECTIVO">Efectivo</option>
                <option value="TRANSFERENCIA">Transferencia</option>
                <option value="TARJETA">Tarjeta</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold shadow-xs transition cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Registrar</span>
          </button>
        </form>
      </div>

      {/* Tabla de Historial de Pagos */}
      {pagos.length === 0 ? (
        <div className="bg-white dark:bg-[#0F2138] border border-dashed border-slate-300 dark:border-[#1B3456] rounded-2xl p-12 text-center">
          <Receipt className="w-10 h-10 text-emerald-500 mx-auto mb-3 opacity-80" />
          <p className="text-base font-bold text-[#0B192C] dark:text-white">
            Aún no hay movimientos financieros registrados
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-md mx-auto">
            Registra el primer pago o mensualidad arriba para empezar a llevar
            el control de ingresos de tu academia.
          </p>
        </div>
      ) : (
        <div className="bg-white dark:bg-[#0F2138] border border-slate-200/80 dark:border-[#1B3456] rounded-2xl p-6 shadow-xs transition-colors">
          <h2 className="text-lg font-bold text-[#0B192C] dark:text-white mb-5">
            Historial de Pagos ({pagos.length})
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-[#1B3456] text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <th className="py-3.5 px-4">Jugador</th>
                  <th className="py-3.5 px-4">Concepto</th>
                  <th className="py-3.5 px-4">Monto</th>
                  <th className="py-3.5 px-4">Método</th>
                  <th className="py-3.5 px-4">Estado</th>
                  <th className="py-3.5 px-4">Fecha</th>
                  <th className="py-3.5 px-4 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-[#162B47] text-sm">
                {pagos.map((pago) => {
                  const estaPagado = pago.estado === "PAGADO";

                  return (
                    <tr
                      key={pago.id}
                      className="hover:bg-slate-50/80 dark:hover:bg-[#132844]/60 transition"
                    >
                      <td className="py-3.5 px-4 font-semibold text-[#0B192C] dark:text-white">
                        <div>
                          <p>
                            {pago.jugador.nombre} {pago.jugador.apellidos}
                          </p>
                          <p className="text-xs font-normal text-slate-400">
                            {pago.jugador.categoria?.nombre || "Sin categoría"}
                          </p>
                        </div>
                      </td>

                      <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300 font-medium">
                        {pago.concepto}
                      </td>

                      <td className="py-3.5 px-4 font-bold text-[#0B192C] dark:text-white">
                        ${Number(pago.monto).toLocaleString("es-MX")} MXN
                      </td>

                      <td className="py-3.5 px-4 text-xs font-semibold text-slate-500 dark:text-slate-400">
                        {pago.metodoPago || "—"}
                      </td>

                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${
                            estaPagado
                              ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30"
                              : "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30"
                          }`}
                        >
                          {estaPagado ? "Pagado" : "Pendiente"}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-slate-500 dark:text-slate-400 text-xs">
                        {new Date(
                          pago.fechaPago || pago.creadoEn
                        ).toLocaleDateString("es-MX")}
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          {!estaPagado && (
                            <form action={marcarPagoComoPagado} className="inline">
                              <input type="hidden" name="id" value={pago.id} />
                              <input
                                type="hidden"
                                name="metodoPago"
                                value="EFECTIVO"
                              />
                              <button
                                type="submit"
                                title="Marcar como pagado"
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-600 hover:text-white text-xs font-bold transition cursor-pointer"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Cobrar</span>
                              </button>
                            </form>
                          )}

                          <form action={eliminarPago} className="inline">
                            <input type="hidden" name="id" value={pago.id} />
                            <button
                              type="submit"
                              title="Eliminar registro"
                              className="p-2 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </form>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default function FinanzasPage() {
  return (
    <Suspense
      fallback={
        <div className="text-sm text-slate-500 dark:text-slate-400 py-12 text-center">
          Cargando módulo financiero...
        </div>
      }
    >
      <ContenidoFinanzas />
    </Suspense>
  );
}
