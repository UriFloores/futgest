import { Suspense } from "react";
import { connection } from "next/server";
import prisma from "../../../lib/prisma";
import {
  registrarAsistenciaIndividual,
  marcarTodosPresentes,
} from "./actions";
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  XCircle,
  FileCheck2,
  Users,
  CheckCheck,
} from "lucide-react";

function obtenerFechaHoyMX() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Mexico_City",
  }).format(new Date());
}

async function ContenidoAsistencias({
  searchParams,
}: {
  searchParams: Promise<{ fecha?: string; categoria?: string }>;
}) {
  await connection();
  const params = await searchParams;
  const fechaSeleccionada = params.fecha || obtenerFechaHoyMX();
  const categoriaSeleccionada = params.categoria || "";
  const categoriaIdNum = categoriaSeleccionada
    ? Number(categoriaSeleccionada)
    : undefined;

  const fechaUTC = new Date(`${fechaSeleccionada}T00:00:00.000Z`);

  const [categorias, jugadores, asistenciasDelDia] = await Promise.all([
    prisma.categoria.findMany({
      select: { id: true, nombre: true },
      orderBy: { nombre: "asc" },
    }),
    prisma.jugador.findMany({
      where: {
        estatus: "ACTIVO",
        ...(categoriaIdNum && !Number.isNaN(categoriaIdNum)
          ? { categoriaId: categoriaIdNum }
          : {}),
      },
      include: { categoria: true },
      orderBy: [{ apellidos: "asc" }, { nombre: "asc" }],
    }),
    prisma.asistencia.findMany({
      where: { fecha: fechaUTC },
    }),
  ]);

  const mapaAsistencias = new Map(
    asistenciasDelDia.map((a) => [a.jugadorId, a])
  );

  let presentes = 0;
  let retardos = 0;
  let faltas = 0;

  jugadores.forEach((j) => {
    const reg = mapaAsistencias.get(j.id);
    if (reg?.estado === "PRESENTE") presentes++;
    else if (reg?.estado === "RETARDO") retardos++;
    else if (reg?.estado === "FALTA") faltas++;
  });

  return (
    <div className="space-y-8">
      {/* Barra superior: Selector de Fecha, Categoría y Acción Rápida */}
      <div className="bg-white dark:bg-[#0F2138] border border-slate-200/80 dark:border-[#1B3456] rounded-2xl p-6 shadow-xs transition-colors">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <form
            method="GET"
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1 items-end"
          >
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Fecha de Entrenamiento
              </label>
              <input
                type="date"
                name="fecha"
                defaultValue={fechaSeleccionada}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Filtrar Categoría
              </label>
              <select
                name="categoria"
                defaultValue={categoriaSeleccionada}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-white focus:outline-none focus:border-emerald-500"
              >
                <option value="">Todas las categorías</option>
                {categorias.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.nombre}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B192C] dark:bg-[#163052] hover:opacity-90 text-white text-sm font-bold transition cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4 text-emerald-400" />
              <span>Cargar Lista</span>
            </button>
          </form>

          {jugadores.length > 0 && (
            <form action={marcarTodosPresentes}>
              <input type="hidden" name="fecha" value={fechaSeleccionada} />
              <input
                type="hidden"
                name="categoriaId"
                value={categoriaSeleccionada}
              />
              <button
                type="submit"
                className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold shadow-xs transition cursor-pointer"
              >
                <CheckCheck className="w-4 h-4" />
                <span>Marcar Todos Presentes</span>
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Mini KPIs del Paseo de Lista */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-[#0F2138] border border-slate-200/80 dark:border-[#1B3456] rounded-2xl p-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Presentes
            </p>
            <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-0.5">
              {presentes}
            </p>
          </div>
          <CheckCircle2 className="w-7 h-7 text-emerald-500 opacity-80" />
        </div>

        <div className="bg-white dark:bg-[#0F2138] border border-slate-200/80 dark:border-[#1B3456] rounded-2xl p-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Retardos
            </p>
            <p className="text-2xl font-extrabold text-amber-600 dark:text-amber-400 mt-0.5">
              {retardos}
            </p>
          </div>
          <Clock className="w-7 h-7 text-amber-500 opacity-80" />
        </div>

        <div className="bg-white dark:bg-[#0F2138] border border-slate-200/80 dark:border-[#1B3456] rounded-2xl p-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Faltas
            </p>
            <p className="text-2xl font-extrabold text-rose-600 dark:text-rose-400 mt-0.5">
              {faltas}
            </p>
          </div>
          <XCircle className="w-7 h-7 text-rose-500 opacity-80" />
        </div>
      </div>

      {/* Lista de Jugadores para pasar asistencia */}
      {jugadores.length === 0 ? (
        <div className="bg-white dark:bg-[#0F2138] border border-dashed border-slate-300 dark:border-[#1B3456] rounded-2xl p-12 text-center">
          <Users className="w-10 h-10 text-emerald-500 mx-auto mb-3 opacity-80" />
          <p className="text-base font-bold text-[#0B192C] dark:text-white">
            No hay jugadores activos en esta vista
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Verifica que tengas jugadores en estado Activo o selecciona otra
            categoría.
          </p>
        </div>
      ) : (
        <div className="bg-white dark:bg-[#0F2138] border border-slate-200/80 dark:border-[#1B3456] rounded-2xl p-6 shadow-xs transition-colors">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold text-[#0B192C] dark:text-white">
              Lista de Asistencia — {fechaSeleccionada}
            </h2>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {jugadores.length} jugadores activos
            </span>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-[#162B47]">
            {jugadores.map((jugador) => {
              const registro = mapaAsistencias.get(jugador.id);
              const estadoActual = registro?.estado || "";

              return (
                <div
                  key={jugador.id}
                  className="py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  {/* Info del Jugador */}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#0B192C] dark:bg-emerald-500/20 text-white dark:text-emerald-400 font-bold text-xs flex items-center justify-center shrink-0">
                      {jugador.nombre.charAt(0)}
                      {jugador.apellidos.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-sm text-[#0B192C] dark:text-white">
                        {jugador.nombre} {jugador.apellidos}
                        {jugador.numeroCamiseta && (
                          <span className="ml-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                            #{jugador.numeroCamiseta}
                          </span>
                        )}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {jugador.categoria?.nombre || "Sin categoría"} •{" "}
                        {jugador.posicion || "Por definir"}
                      </p>
                    </div>
                  </div>

                  {/* Botones de 1 toque + Observación */}
                  <div className="flex flex-wrap items-center gap-2">
                    <form
                      action={registrarAsistenciaIndividual}
                      className="flex flex-wrap items-center gap-2"
                    >
                      <input type="hidden" name="jugadorId" value={jugador.id} />
                      <input
                        type="hidden"
                        name="fecha"
                        value={fechaSeleccionada}
                      />

                      <button
                        type="submit"
                        name="estado"
                        value="PRESENTE"
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                          estadoActual === "PRESENTE"
                            ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
                            : "bg-slate-50 dark:bg-[#081220] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1B3456] hover:border-emerald-500"
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Presente</span>
                      </button>

                      <button
                        type="submit"
                        name="estado"
                        value="RETARDO"
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                          estadoActual === "RETARDO"
                            ? "bg-amber-500 text-white border-amber-500 shadow-xs"
                            : "bg-slate-50 dark:bg-[#081220] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1B3456] hover:border-amber-500"
                        }`}
                      >
                        <Clock className="w-3.5 h-3.5" />
                        <span>Retardo</span>
                      </button>

                      <button
                        type="submit"
                        name="estado"
                        value="FALTA"
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                          estadoActual === "FALTA"
                            ? "bg-rose-600 text-white border-rose-600 shadow-xs"
                            : "bg-slate-50 dark:bg-[#081220] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1B3456] hover:border-rose-500"
                        }`}
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Falta</span>
                      </button>

                      <button
                        type="submit"
                        name="estado"
                        value="JUSTIFICADO"
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                          estadoActual === "JUSTIFICADO"
                            ? "bg-sky-600 text-white border-sky-600 shadow-xs"
                            : "bg-slate-50 dark:bg-[#081220] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#1B3456] hover:border-sky-500"
                        }`}
                      >
                        <FileCheck2 className="w-3.5 h-3.5" />
                        <span>Justificado</span>
                      </button>
                    </form>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default function AsistenciasPage({
  searchParams,
}: {
  searchParams: Promise<{ fecha?: string; categoria?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="text-sm text-slate-500 dark:text-slate-400 py-12 text-center">
          Cargando pase de lista...
        </div>
      }
    >
      <ContenidoAsistencias searchParams={searchParams} />
    </Suspense>
  );
}
