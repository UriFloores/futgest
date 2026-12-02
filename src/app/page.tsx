import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col">
      {/* Barra de navegación superior */}
      <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center font-black text-slate-950 text-lg shadow-lg shadow-emerald-500/20">
              FG
            </div>
            <span className="text-xl font-extrabold tracking-tight">
              FUT<span className="text-emerald-400">GEST</span>
            </span>
          </div>

          <nav className="flex items-center gap-4">
            <Link
              href="/dashboard"
              className="text-sm font-medium text-slate-300 hover:text-white transition"
            >
              Panel de Academia
            </Link>
            <Link
              href="/dashboard"
              className="text-sm font-semibold bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-4 py-2 rounded-lg transition shadow-md shadow-emerald-500/20"
            >
              Ingresar al Sistema
            </Link>
          </nav>
        </div>
      </header>

      {/* Sección Hero Principal */}
      <main className="flex-1 flex flex-col justify-center max-w-6xl mx-auto px-6 py-16">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-6">
            ● Plataforma SaaS Multi-Academia v1.0
          </span>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight mb-6">
            Gestiona tu escuela de fútbol con{" "}
            <span className="text-emerald-400">precisión profesional.</span>
          </h1>

          <p className="text-lg text-slate-400 leading-relaxed mb-8 max-w-2xl">
            Olvídate de las hojas sueltas y el desorden en Excel. Centraliza
            fichas técnicas de jugadores, categorías, pase de lista diario y
            control de mensualidades en un solo lugar.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/dashboard"
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-6 py-3.5 rounded-xl transition shadow-lg shadow-emerald-500/25"
            >
              Abrir Panel de Control →
            </Link>
            <a
              href="#modulos"
              className="bg-slate-900 hover:bg-slate-800 text-slate-200 font-semibold px-6 py-3.5 rounded-xl border border-slate-800 transition"
            >
              Ver Módulos
            </a>
          </div>
        </div>

        {/* Tarjetas de Módulos Principales */}
        <section
          id="modulos"
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20"
        >
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 hover:border-emerald-500/40 transition">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold text-lg mb-4">
              ⚽
            </div>
            <h3 className="text-lg font-bold mb-2">Expediente de Jugadores</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Registro completo por categoría, posición, número de camiseta,
              datos del tutor y alertas médicas.
            </p>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 hover:border-emerald-500/40 transition">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold text-lg mb-4">
              📋
            </div>
            <h3 className="text-lg font-bold mb-2">Asistencia en Cancha</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Pase de lista rápido desde el celular o laptop con historial por
              fecha, retardos y faltas justificadas.
            </p>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 hover:border-emerald-500/40 transition">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold text-lg mb-4">
              💳
            </div>
            <h3 className="text-lg font-bold mb-2">Control de Mensualidades</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Seguimiento claro de colegiaturas, inscripciones, métodos de pago
              y adeudos pendientes por alumno.
            </p>
          </div>
        </section>
      </main>

      {/* Pie de página */}
      <footer className="border-t border-slate-800/80 py-6 text-center text-xs text-slate-500">
        FUTGEST © 2026 — Sistema Integral de Gestión
        Deportiva Multi-Tenant
      </footer>
    </div>
  );
}
