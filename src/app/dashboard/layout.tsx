import React, { Suspense } from "react";
import { redirect } from "next/navigation";
import { obtenerSesion } from "../../lib/auth";
import DashboardShell from "./DashboardShell";

async function GuardiaSesion({ children }: { children: React.ReactNode }) {
  const sesion = await obtenerSesion();

  if (!sesion) {
    redirect("/login");
  }

  return <DashboardShell sesion={sesion}>{children}</DashboardShell>;
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#081220] text-slate-300 text-sm">
          Verificando sesión en FUTGEST...
        </div>
      }
    >
      <GuardiaSesion>{children}</GuardiaSesion>
    </Suspense>
  );
}
