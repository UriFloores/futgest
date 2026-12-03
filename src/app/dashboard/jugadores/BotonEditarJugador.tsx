"use client";

import { useState } from "react";
import { Pencil, X, Save } from "lucide-react";
import { editarJugador } from "./actions";

interface CategoriaOption {
  id: number;
  nombre: string;
}

interface JugadorEditable {
  id: number;
  nombre: string;
  apellidos: string;
  fechaNacimiento: string; // formato YYYY-MM-DD
  posicion: string | null;
  numeroCamiseta: number | null;
  tutorNombre: string;
  tutorTelefono: string;
  alergiasMedicas: string | null;
  estatus: string;
  categoriaId: number | null;
}

export default function BotonEditarJugador({
  jugador,
  categorias,
}: {
  jugador: JugadorEditable;
  categorias: CategoriaOption[];
}) {
  const [abierto, setAbierto] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setAbierto(true)}
        title="Editar jugador"
        className="p-2 rounded-lg text-slate-400 hover:text-emerald-500 hover:bg-emerald-500/10 transition cursor-pointer"
      >
        <Pencil className="w-4 h-4" />
      </button>

      {abierto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 text-left">
          <div className="bg-white dark:bg-[#0F2138] border border-slate-200 dark:border-[#1B3456] rounded-2xl w-full max-w-2xl p-6 shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-[#162B47]">
              <div>
                <h3 className="text-lg font-bold text-[#0B192C] dark:text-white">
                  Editar Ficha del Jugador
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Actualiza los datos deportivos, estado o contacto del tutor.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAbierto(false)}
                className="p-2 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              action={async (formData) => {
                await editarJugador(formData);
                setAbierto(false);
              }}
              className="mt-5 space-y-4"
            >
              <input type="hidden" name="id" value={jugador.id} />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                    Nombre(s) *
                  </label>
                  <input
                    type="text"
                    name="nombre"
                    required
                    defaultValue={jugador.nombre}
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                    Apellidos *
                  </label>
                  <input
                    type="text"
                    name="apellidos"
                    required
                    defaultValue={jugador.apellidos}
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                    Fecha de Nacimiento *
                  </label>
                  <input
                    type="date"
                    name="fechaNacimiento"
                    required
                    defaultValue={jugador.fechaNacimiento}
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                    Categoría
                  </label>
                  <select
                    name="categoriaId"
                    defaultValue={jugador.categoriaId ?? ""}
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="">Sin categoría asignada</option>
                    {categorias.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.nombre}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                    Estado
                  </label>
                  <select
                    name="estatus"
                    defaultValue={jugador.estatus}
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="ACTIVO">Activo</option>
                    <option value="LESIONADO">Lesionado</option>
                    <option value="INACTIVO">Inactivo</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                    Posición
                  </label>
                  <select
                    name="posicion"
                    defaultValue={jugador.posicion ?? ""}
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="">Por definir</option>
                    <option value="Portero">Portero</option>
                    <option value="Defensa">Defensa</option>
                    <option value="Mediocampista">Mediocampista</option>
                    <option value="Delantero">Delantero</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                    Dorsal (#)
                  </label>
                  <input
                    type="number"
                    name="numeroCamiseta"
                    min="1"
                    max="99"
                    defaultValue={jugador.numeroCamiseta ?? ""}
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                    Nombre del Tutor *
                  </label>
                  <input
                    type="text"
                    name="tutorNombre"
                    required
                    defaultValue={jugador.tutorNombre}
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                    Teléfono / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    name="tutorTelefono"
                    required
                    defaultValue={jugador.tutorTelefono}
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                    Alergias / Notas Médicas
                  </label>
                  <input
                    type="text"
                    name="alergiasMedicas"
                    defaultValue={jugador.alergiasMedicas ?? ""}
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-[#162B47]">
                <button
                  type="button"
                  onClick={() => setAbierto(false)}
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#152A46] transition cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold shadow-xs transition cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>Guardar Cambios</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
