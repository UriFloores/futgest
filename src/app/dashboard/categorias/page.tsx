import { Suspense } from "react";
import prisma from "../../../lib/prisma";
import { crearCategoria, eliminarCategoria } from "./actions";
import { Trophy, Clock, DollarSign, Users, Plus, Trash2 } from "lucide-react";

async function ListaCategorias() {
  const categorias = await prisma.categoria.findMany({
    include: {
      _count: {
        select: { jugadores: true },
      },
    },
    orderBy: { id: "desc" },
  });

  if (categorias.length === 0) {
    return (
      <div className="bg-white dark:bg-[#0F2138] border border-dashed border-slate-300 dark:border-[#1B3456] rounded-2xl p-12 text-center">
        <Trophy className="w-10 h-10 text-emerald-500 mx-auto mb-3 opacity-80" />
        <p className="text-base font-bold text-[#0B192C] dark:text-white">
          Aún no tienes categorías creadas
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-md mx-auto">
          Usa el formulario de arriba para registrar tu primera división (ej.
          Sub-10, Sub-12, Femenil) y empezar a inscribir jugadores.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {categorias.map((cat) => (
        <div
          key={cat.id}
          className="bg-white dark:bg-[#0F2138] border border-slate-200/80 dark:border-[#1B3456] rounded-2xl p-6 shadow-xs flex flex-col justify-between transition-colors"
        >
          <div>
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <Trophy className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-[#0B192C] dark:text-white">
                    {cat.nombre}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <Users className="w-3.5 h-3.5 text-emerald-500" />
                    {cat._count.jugadores}{" "}
                    {cat._count.jugadores === 1 ? "jugador" : "jugadores"}
                  </span>
                </div>
              </div>

              <form action={eliminarCategoria}>
                <input type="hidden" name="id" value={cat.id} />
                <button
                  type="submit"
                  title="Eliminar categoría"
                  className="p-2 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </form>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 dark:border-[#162B47] space-y-2 text-sm">
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{cat.horario || "Horario por definir"}</span>
              </div>

              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <DollarSign className="w-4 h-4 text-emerald-500 shrink-0" />
                <span className="font-semibold text-[#0B192C] dark:text-white">
                  ${Number(cat.costoMensual).toLocaleString("es-MX")} MXN
                </span>
                <span className="text-xs text-slate-400">/ mes</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function CategoriasPage() {
  return (
    <div className="space-y-8">
      {/* Formulario de Nueva Categoría */}
      <div className="bg-white dark:bg-[#0F2138] border border-slate-200/80 dark:border-[#1B3456] rounded-2xl p-6 shadow-xs transition-colors">
        <div className="mb-5">
          <h2 className="text-lg font-bold text-[#0B192C] dark:text-white">
            Nueva Categoría o Equipo
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Define las divisiones de entrenamiento y su cuota mensual.
          </p>
        </div>

        <form
          action={crearCategoria}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end"
        >
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Nombre *
            </label>
            <input
              type="text"
              name="nombre"
              required
              placeholder="Ej. Sub-12 Varonil"
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Días y Horario
            </label>
            <input
              type="text"
              name="horario"
              placeholder="Ej. Lun, Mié y Vie 4:30 PM"
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Mensualidad (MXN)
            </label>
            <input
              type="number"
              name="costoMensual"
              min="0"
              step="0.01"
              placeholder="450"
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold shadow-xs transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Crear Categoría</span>
          </button>
        </form>
      </div>

      {/* Listado en tiempo real desde MySQL */}
      <Suspense
        fallback={
          <div className="text-sm text-slate-500 dark:text-slate-400 py-8 text-center">
            Cargando categorías desde MySQL...
          </div>
        }
      >
        <ListaCategorias />
      </Suspense>
    </div>
  );
}
