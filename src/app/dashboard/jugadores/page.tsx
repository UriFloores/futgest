import { Suspense } from "react";
import prisma from "../../../lib/prisma";
import { crearJugador, eliminarJugador } from "./actions";
import { UserPlus, Phone, ShieldAlert, Trash2, Users } from "lucide-react";
import BotonEditarJugador from "./BotonEditarJugador";

async function FormularioRegistroJugador() {
  const categorias = await prisma.categoria.findMany({
    orderBy: { nombre: "asc" },
  });

  return (
    <form action={crearJugador} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Nombre(s) *
          </label>
          <input
            type="text"
            name="nombre"
            required
            placeholder="Ej. Mateo"
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Apellidos *
          </label>
          <input
            type="text"
            name="apellidos"
            required
            placeholder="Ej. Hernández López"
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Fecha de Nacimiento *
          </label>
          <input
            type="date"
            name="fechaNacimiento"
            required
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-white focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Categoría / Equipo
          </label>
          <select
            name="categoriaId"
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-white focus:outline-none focus:border-emerald-500"
          >
            <option value="">Sin categoría asignada</option>
            {categorias.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.nombre}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Posición
          </label>
          <select
            name="posicion"
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-white focus:outline-none focus:border-emerald-500"
          >
            <option value="">Por definir</option>
            <option value="Portero">Portero</option>
            <option value="Defensa">Defensa</option>
            <option value="Mediocampista">Mediocampista</option>
            <option value="Delantero">Delantero</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Dorsal (#)
          </label>
          <input
            type="number"
            name="numeroCamiseta"
            min="1"
            max="99"
            placeholder="10"
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Nombre del Tutor *
          </label>
          <input
            type="text"
            name="tutorNombre"
            required
            placeholder="Ej. Carlos Hernández"
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Teléfono / WhatsApp *
          </label>
          <input
            type="tel"
            name="tutorTelefono"
            required
            placeholder="Ej. 921 123 4567"
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Alergias / Notas Médicas
          </label>
          <input
            type="text"
            name="alergiasMedicas"
            placeholder="Ninguna / Asma leve"
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-500"
          />
        </div>
      </div>

      <div className="flex justify-end pt-1">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold shadow-xs transition cursor-pointer"
        >
          <UserPlus className="w-4 h-4" />
          <span>Inscribir Jugador</span>
        </button>
      </div>
    </form>
  );
}

async function TablaJugadores() {
  const [jugadores, categorias] = await Promise.all([
    prisma.jugador.findMany({
      include: { categoria: true },
      orderBy: { creadoEn: "desc" },
    }),
    prisma.categoria.findMany({
      select: { id: true, nombre: true },
      orderBy: { nombre: "asc" },
    }),
  ]);

  if (jugadores.length === 0) {
    return (
      <div className="bg-white dark:bg-[#0F2138] border border-dashed border-slate-300 dark:border-[#1B3456] rounded-2xl p-12 text-center">
        <Users className="w-10 h-10 text-emerald-500 mx-auto mb-3 opacity-80" />
        <p className="text-base font-bold text-[#0B192C] dark:text-white">
          Aún no hay jugadores inscritos
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-md mx-auto">
          Llena el formulario de arriba para registrar a tu primer alumno con su
          categoría y datos de contacto del tutor.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-[#0F2138] border border-slate-200/80 dark:border-[#1B3456] rounded-2xl p-6 shadow-xs transition-colors">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-bold text-[#0B192C] dark:text-white">
          Plantilla de Jugadores ({jugadores.length})
        </h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 dark:border-[#1B3456] text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <th className="py-3.5 px-4">Jugador</th>
              <th className="py-3.5 px-4">Categoría</th>
              <th className="py-3.5 px-4">Posición / Dorsal</th>
              <th className="py-3.5 px-4">Tutor y Contacto</th>
              <th className="py-3.5 px-4">Ficha Médica</th>
              <th className="py-3.5 px-4">Estado</th>
              <th className="py-3.5 px-4 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-[#162B47] text-sm">
            {jugadores.map((jugador) => (
              <tr
                key={jugador.id}
                className="hover:bg-slate-50/80 dark:hover:bg-[#132844]/60 transition"
              >
                <td className="py-3.5 px-4 font-semibold text-[#0B192C] dark:text-white">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#0B192C] dark:bg-emerald-500/20 text-white dark:text-emerald-400 font-bold text-xs flex items-center justify-center shrink-0">
                      {jugador.nombre.charAt(0)}
                      {jugador.apellidos.charAt(0)}
                    </div>
                    <div>
                      <p>
                        {jugador.nombre} {jugador.apellidos}
                      </p>
                      <p className="text-xs font-normal text-slate-400">
                        Nac:{" "}
                        {new Date(jugador.fechaNacimiento).toLocaleDateString(
                          "es-MX"
                        )}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300 font-medium">
                  {jugador.categoria?.nombre || "Sin categoría"}
                </td>

                <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">
                  <span>{jugador.posicion || "Por definir"}</span>
                  {jugador.numeroCamiseta && (
                    <span className="ml-2 px-2 py-0.5 text-xs font-bold rounded-md bg-slate-100 dark:bg-[#081220] text-[#0B192C] dark:text-emerald-400 border border-slate-200 dark:border-[#1B3456]">
                      #{jugador.numeroCamiseta}
                    </span>
                  )}
                </td>

                <td className="py-3.5 px-4">
                  <p className="font-medium text-[#0B192C] dark:text-slate-200">
                    {jugador.tutorNombre}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                    <Phone className="w-3 h-3 text-emerald-500" />
                    {jugador.tutorTelefono}
                  </p>
                </td>

                <td className="py-3.5 px-4">
                  {jugador.alergiasMedicas ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-600 dark:text-amber-400">
                      <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                      {jugador.alergiasMedicas}
                    </span>
                  ) : (
                    <span className="text-xs text-slate-400">Sin observaciones</span>
                  )}
                </td>

                <td className="py-3.5 px-4">
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${
                      jugador.estatus === "ACTIVO"
                        ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30"
                        : jugador.estatus === "LESIONADO"
                        ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30"
                        : "bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/30"
                    }`}
                  >
                    {jugador.estatus === "ACTIVO"
                      ? "Activo"
                      : jugador.estatus === "LESIONADO"
                      ? "Lesionado"
                      : "Inactivo"}
                  </span>
                </td>

                <td className="py-3.5 px-4 text-right">
                  <div className="inline-flex items-center gap-1">
                    <BotonEditarJugador
                      jugador={{
                        id: jugador.id,
                        nombre: jugador.nombre,
                        apellidos: jugador.apellidos,
                        fechaNacimiento: jugador.fechaNacimiento.toISOString().split("T")[0],
                        posicion: jugador.posicion,
                        numeroCamiseta: jugador.numeroCamiseta,
                        tutorNombre: jugador.tutorNombre,
                        tutorTelefono: jugador.tutorTelefono,
                        alergiasMedicas: jugador.alergiasMedicas,
                        estatus: jugador.estatus,
                        categoriaId: jugador.categoriaId,
                      }}
                      categorias={categorias}
                    />

                    <form action={eliminarJugador} className="inline">
                      <input type="hidden" name="id" value={jugador.id} />
                      <button
                        type="submit"
                        title="Dar de baja jugador"
                        className="p-2 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function JugadoresPage() {
  return (
    <div className="space-y-8">
      <div className="bg-white dark:bg-[#0F2138] border border-slate-200/80 dark:border-[#1B3456] rounded-2xl p-6 shadow-xs transition-colors">
        <div className="mb-5">
          <h2 className="text-lg font-bold text-[#0B192C] dark:text-white">
            Inscribir Nuevo Jugador
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Registra la ficha deportiva, datos del tutor y observaciones médicas
            del alumno.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="text-sm text-slate-500 dark:text-slate-400 py-4">
              Cargando formulario...
            </div>
          }
        >
          <FormularioRegistroJugador />
        </Suspense>
      </div>

      <Suspense
        fallback={
          <div className="text-sm text-slate-500 dark:text-slate-400 py-8 text-center">
            Cargando plantilla de jugadores desde MySQL...
          </div>
        }
      >
        <TablaJugadores />
      </Suspense>
    </div>
  );
}
