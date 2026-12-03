"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cerrarSesionAction } from "../login/actions";
import type { SesionUsuario } from "../../lib/auth";
import {
  Home,
  Users,
  Trophy,
  CalendarCheck,
  Wallet,
  Settings,
  LogOut,
  Bell,
  Sun,
  Moon,
  Menu,
  X,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", href: "/dashboard", icon: Home },
  { name: "Jugadores", href: "/dashboard/jugadores", icon: Users },
  { name: "Categorías", href: "/dashboard/categorias", icon: Trophy },
  { name: "Asistencias", href: "/dashboard/asistencias", icon: CalendarCheck },
  { name: "Finanzas", href: "/dashboard/finanzas", icon: Wallet },
  { name: "Configuración", href: "/dashboard/configuracion", icon: Settings },
];

export default function DashboardShell({
  sesion,
  children,
}: {
  sesion: SesionUsuario;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("futgest-theme");
    if (savedTheme === "dark") {
      setDarkMode(true);
    }
  }, []);

  const toggleTheme = () => {
    const nextMode = !darkMode;
    setDarkMode(nextMode);
    localStorage.setItem("futgest-theme", nextMode ? "dark" : "light");
  };

  const currentTitle =
    menuItems.find((item) => item.href === pathname)?.name || "Dashboard";

  const iniciales = sesion.nombre
    .split(" ")
    .slice(0, 2)
    .map((p) => p.charAt(0).toUpperCase())
    .join("");

  return (
    <div
      className={
        darkMode
          ? "dark min-h-screen flex bg-[#081220] text-slate-100 transition-colors duration-200"
          : "min-h-screen flex bg-[#F4F7FA] text-[#0B192C] transition-colors duration-200"
      }
    >
      {/* Fondo oscuro móvil cuando se abre el menú */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
        />
      )}

      {/* Sidebar Azul Marino Mate */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-[#0B192C] text-white flex flex-col justify-between border-r border-[#162B47] transition-transform duration-200 ${
          mobileMenuOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div>
          {/* Logo FUTGEST */}
          <div className="h-20 px-6 flex items-center justify-between border-b border-[#162B47]/80">
            <Link href="/dashboard" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
                <svg
                  viewBox="0 0 24 24"
                  className="w-6 h-6 fill-none stroke-current stroke-2"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polygon points="12 7 16.5 10.3 14.8 15.5 9.2 15.5 7.5 10.3" />
                </svg>
              </div>
              <div>
                <span className="text-xl font-black tracking-wider text-white block leading-none">
                  FUT<span className="text-emerald-400">GEST</span>
                </span>
                <span className="text-[11px] text-slate-400 truncate block max-w-[140px] mt-1">
                  {sesion.academiaNombre}
                </span>
              </div>
            </Link>

            <button
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden text-slate-400 hover:text-white"
              aria-label="Cerrar menú"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navegación Principal */}
          <nav className="px-4 py-6 space-y-1.5">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? "bg-[#152A46] text-white shadow-sm border border-emerald-500/30"
                      : "text-slate-300 hover:bg-[#11233B] hover:text-white"
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 ${
                      isActive ? "text-emerald-400" : "text-slate-400"
                    }`}
                  />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Botón inferior Cerrar Sesión real */}
        <div className="p-4 border-t border-[#162B47]/80">
          <form action={cerrarSesionAction}>
            <button
              type="submit"
              className="w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-medium text-slate-300 hover:bg-rose-500/15 hover:text-rose-300 transition cursor-pointer"
            >
              <LogOut className="w-5 h-5 text-slate-400" />
              <span>Cerrar sesión</span>
            </button>
          </form>
        </div>
      </aside>

      {/* Contenedor Derecho (Header + Contenido) */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Barra Superior */}
        <header
          className={`h-20 px-6 lg:px-8 flex items-center justify-between border-b transition-colors ${
            darkMode
              ? "bg-[#0B192C]/80 border-[#162B47] backdrop-blur-md"
              : "bg-[#F4F7FA]/90 border-slate-200/80 backdrop-blur-md"
          }`}
        >
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className={`lg:hidden p-2 rounded-lg border ${
                darkMode
                  ? "border-[#1B3456] text-slate-200"
                  : "border-slate-300 text-[#0B192C]"
              }`}
              aria-label="Abrir menú"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-2xl font-extrabold tracking-tight">
              {currentTitle}
            </h1>
          </div>

          {/* Controles derechos: Tema Claro/Oscuro, Notificaciones y Perfil */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              onClick={toggleTheme}
              title={
                darkMode ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
              }
              className={`p-2.5 rounded-xl border transition cursor-pointer ${
                darkMode
                  ? "bg-[#0F2138] border-[#1D3759] text-emerald-400 hover:bg-[#152C4A]"
                  : "bg-white border-slate-200 text-[#0B192C] hover:bg-slate-100 shadow-xs"
              }`}
            >
              {darkMode ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>

            <button
              title="Notificaciones"
              className={`p-2.5 rounded-xl border transition relative ${
                darkMode
                  ? "bg-[#0F2138] border-[#1D3759] text-slate-300 hover:text-white"
                  : "bg-white border-slate-200 text-slate-600 hover:text-[#0B192C] shadow-xs"
              }`}
            >
              <Bell className="w-5 h-5" />
              <span className="w-2 h-2 rounded-full bg-emerald-500 absolute top-2.5 right-2.5" />
            </button>

            <div className="flex items-center gap-3 pl-2">
              <div className="hidden sm:block text-right">
                <p className="text-sm font-semibold leading-none">
                  {sesion.nombre}
                </p>
                <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium mt-1">
                  {sesion.rol}
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center text-sm shadow-sm">
                {iniciales || "DT"}
              </div>
            </div>
          </div>
        </header>

        {/* Área de Contenido de cada módulo */}
        <main className="flex-1 p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
