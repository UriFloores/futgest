"use client";

import { useActionState, useState } from "react";
import {
  iniciarSesionAction,
  registrarAcademiaAction,
  EstadoAuth,
} from "./actions";
import {
  Shield,
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  Building2,
  MapPin,
  ArrowRight,
  CheckCircle2,
  Trophy,
  Users,
  Wallet,
} from "lucide-react";

const estadoInicial: EstadoAuth = {};

export default function LoginPage() {
  const [modo, setModo] = useState<"login" | "registro">("login");
  const [verPassword, setVerPassword] = useState(false);

  const [stateLogin, formLoginAction, pendingLogin] = useActionState(
    iniciarSesionAction,
    estadoInicial
  );
  const [stateReg, formRegAction, pendingReg] = useActionState(
    registrarAcademiaAction,
    estadoInicial
  );

  const errorActual = modo === "login" ? stateLogin.error : stateReg.error;

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-white transition-colors">
      {/* Columna Izquierda: Formulario */}
      <div className="lg:col-span-6 xl:col-span-5 flex flex-col justify-between px-6 sm:px-12 lg:px-14 py-8 bg-white dark:bg-[#0B192C] border-r border-slate-200/80 dark:border-[#162B47]">
        {/* Marca */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-500">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xl font-extrabold tracking-wide text-[#0B192C] dark:text-white">
              FUT<span className="text-emerald-500">GEST</span>
            </span>
            <p className="text-[11px] text-slate-400 -mt-1">
              Plataforma de Gestión Deportiva
            </p>
          </div>
        </div>

        {/* Contenedor Central */}
        <div className="w-full max-w-md mx-auto my-8">
          {/* Switcher Login / Registro */}
          <div className="grid grid-cols-2 p-1 rounded-xl bg-slate-100 dark:bg-[#081220] border border-slate-200 dark:border-[#1B3456] mb-7">
            <button
              type="button"
              onClick={() => setModo("login")}
              className={`py-2 text-xs font-bold rounded-lg transition cursor-pointer ${
                modo === "login"
                  ? "bg-white dark:bg-[#0F2138] text-[#0B192C] dark:text-emerald-400 shadow-xs"
                  : "text-slate-500 dark:text-slate-400 hover:text-[#0B192C] dark:hover:text-white"
              }`}
            >
              Iniciar Sesión
            </button>
            <button
              type="button"
              onClick={() => setModo("registro")}
              className={`py-2 text-xs font-bold rounded-lg transition cursor-pointer ${
                modo === "registro"
                  ? "bg-white dark:bg-[#0F2138] text-[#0B192C] dark:text-emerald-400 shadow-xs"
                  : "text-slate-500 dark:text-slate-400 hover:text-[#0B192C] dark:hover:text-white"
              }`}
            >
              Registrar Academia
            </button>
          </div>

          <div className="mb-6">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {modo === "login"
                ? "Bienvenido al banquillo"
                : "Crea tu Academia"}
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5">
              {modo === "login"
                ? "Ingresa tus credenciales de Director o Entrenador para administrar tu escuela."
                : "Digitaliza tus categorías, jugadores, asistencias y mensualidades en minutos."}
            </p>
          </div>

          {errorActual && (
            <div className="mb-5 px-4 py-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs font-semibold">
              {errorActual}
            </div>
          )}

          {modo === "login" ? (
            <form action={formLoginAction} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Correo Electrónico
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="dt@tuacademia.com"
                    className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Contraseña
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={verPassword ? "text" : "password"}
                    name="password"
                    required
                    placeholder="••••••••"
                    className="w-full pl-10 pr-11 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-500"
                  />
                  <button
                    type="button"
                    onClick={() => setVerPassword(!verPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
                  >
                    {verPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={pendingLogin}
                className="w-full mt-2 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white text-sm font-bold shadow-xs transition cursor-pointer"
              >
                <span>
                  {pendingLogin ? "Verificando acceso..." : "Entrar al Panel"}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <form action={formRegAction} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Tu Nombre Completo (Director / DT) *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    name="nombreDirector"
                    required
                    placeholder="Ej. Ulises Vasconcelos"
                    className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                    Nombre de la Academia *
                  </label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      name="nombreAcademia"
                      required
                      placeholder="Ej. Club Tuzos Sur"
                      className="w-full pl-10 pr-3 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                    Ciudad / Sede
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      name="ciudad"
                      placeholder="Ej. Ixhuatlán, Ver."
                      className="w-full pl-10 pr-3 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Correo Electrónico *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="director@tuacademia.com"
                    className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Contraseña (mín. 6 caracteres) *
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={verPassword ? "text" : "password"}
                    name="password"
                    required
                    minLength={6}
                    placeholder="Crea una contraseña segura"
                    className="w-full pl-10 pr-11 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-[#1B3456] bg-slate-50 dark:bg-[#081220] text-[#0B192C] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-500"
                  />
                  <button
                    type="button"
                    onClick={() => setVerPassword(!verPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
                  >
                    {verPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={pendingReg}
                className="w-full mt-2 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white text-sm font-bold shadow-xs transition cursor-pointer"
              >
                <span>
                  {pendingReg
                    ? "Creando tu academia..."
                    : "Crear Academia y Entrar"}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>

        {/* Pie */}
        <p className="text-xs text-slate-400 text-center lg:text-left">
          © 2026 FUTGEST • Gestión Multi-Academia de
          Fútbol Formativo
        </p>
      </div>

      {/* Columna Derecha: Showcase Deportivo / Cancha */}
      <div className="hidden lg:flex lg:col-span-6 xl:col-span-7 relative overflow-hidden bg-[#0B192C] p-12 flex-col justify-between text-white">
        {/* Patrón sutil de cancha + brillo esmeralda */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(16,185,129,0.22),_transparent_55%)]" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full border border-emerald-500/15" />
        <div className="absolute -bottom-12 -left-12 w-72 h-72 rounded-full border border-emerald-500/10" />

        <div className="relative z-10 inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Adiós a las libretas y hojas de cálculo sueltas</span>
        </div>

        <div className="relative z-10 max-w-xl space-y-6">
          <h2 className="text-3xl xl:text-4xl font-extrabold leading-tight">
            Control total de tu filial, desde la cancha hasta la{" "}
            <span className="text-emerald-400">tesorería</span>.
          </h2>
          <p className="text-slate-300 text-sm leading-relaxed">
            Centraliza expedientes médicos, contactos de tutores, pases de
            lista por categoría y cobros de mensualidades en un entorno diseñado
            para directores técnicos y escuelas de fútbol.
          </p>

          <div className="grid grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-[#0F2138]/90 border border-[#1B3456]">
              <Trophy className="w-5 h-5 text-emerald-400 mb-2" />
              <p className="text-sm font-bold">Categorías</p>
              <p className="text-xs text-slate-400 mt-0.5">
                Horarios y cuotas por división
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#0F2138]/90 border border-[#1B3456]">
              <Users className="w-5 h-5 text-emerald-400 mb-2" />
              <p className="text-sm font-bold">Asistencia 1-Toque</p>
              <p className="text-xs text-slate-400 mt-0.5">
                Pase de lista rápido en entrenamiento
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#0F2138]/90 border border-[#1B3456]">
              <Wallet className="w-5 h-5 text-emerald-400 mb-2" />
              <p className="text-sm font-bold">Finanzas Claras</p>
              <p className="text-xs text-slate-400 mt-0.5">
                Mensualidades y saldos al día
              </p>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between text-xs text-slate-400 border-t border-[#1B3456] pt-5">
          <span>Arquitectura Multi-Tenant Segura</span>
          <span className="text-emerald-400 font-semibold">
            Next.js + Prisma + MySQL
          </span>
        </div>
      </div>
    </div>
  );
}