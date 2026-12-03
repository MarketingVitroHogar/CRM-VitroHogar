import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { SUCURSAL_LABELS } from "@/lib/catalogs";
import { NavBar } from "@/components/ui/NavBar";
import { AccountSecurity } from "@/components/account/AccountSecurity";
import { AsesoresProvider } from "@/components/AsesoresProvider";
import { Nieve } from "@/components/navidad/Navidad";
import { CelebracionVenta } from "@/components/gimmick/CelebracionVenta";
import { CompaneraCaptura } from "@/components/gimmick/CompaneraCaptura";
import { getRoster } from "@/lib/asesores";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  const { role, sucursal, asesor, username, passwordChanged } = session.user;
  const roster = await getRoster();
  const subtitle =
    role === "coord"
      ? "Coordinador / Community Manager"
      : role === "asesor"
        ? `Asesor — ${SUCURSAL_LABELS[sucursal!]}`
        : `Gerente — ${SUCURSAL_LABELS[sucursal!]}`;

  return (
    <AsesoresProvider roster={roster}>
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Nieve suave />
      <CelebracionVenta />
      {role === "coord" && <CompaneraCaptura />}
      <NavBar role={role} username={username} nombre={role === "asesor" && asesor ? asesor : undefined} subtitle={subtitle} passwordChanged={passwordChanged} />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">{children}</main>
      <AccountSecurity passwordChanged={passwordChanged} role={role} username={username} sucursal={sucursal} />
    </div>
    </AsesoresProvider>
  );
}
