import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/apiGuards";
import { assertCanAccessLead, ForbiddenError } from "@/lib/permissions";
import { mexicoTodayAsUTCDate, monthKeyUTC, monthRangeUTC } from "@/lib/dateOnly";
import { SUCURSAL_LABELS } from "@/lib/catalogs";
import { fraseVentaDelMes } from "@/lib/celebracion";

/**
 * «Qué número de venta del mes es esta», para la celebración de la casita. Solo lee. Cuenta igual que Reportes (ventas
 * por fecha de cierre): las del asesor del lead; si el lead no tiene asesor, las de su sucursal.
 */
export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const g = await requireSession();
  if (g.error) return g.error;

  const { id } = await params;
  const lead = await prisma.lead.findUnique({ where: { id }, select: { sucursal: true, asesor: true, estado: true, fechaCierre: true } });
  if (!lead) return NextResponse.json({ error: "Lead no encontrado" }, { status: 404 });
  try {
    assertCanAccessLead(g.session.user, lead);
  } catch (err) {
    if (err instanceof ForbiddenError) return NextResponse.json({ error: err.message }, { status: 403 });
    throw err;
  }

  const { start, end } = monthRangeUTC(monthKeyUTC(mexicoTodayAsUTCDate()));
  // Solo cuenta si la venta se cerró en el mes en curso (una venta capturada con fecha de otro mes no lleva número).
  if (lead.estado !== "VENTA" || !lead.fechaCierre || lead.fechaCierre < start || lead.fechaCierre >= end) {
    return NextResponse.json({ frase: null });
  }
  const n = await prisma.lead.count({
    where: { sucursal: lead.sucursal, estado: "VENTA", fechaCierre: { gte: start, lt: end }, ...(lead.asesor ? { asesor: lead.asesor } : {}) },
  });
  const frase = fraseVentaDelMes(n, { propia: g.session.user.role === "asesor", asesor: lead.asesor, sucursal: SUCURSAL_LABELS[lead.sucursal] });
  return NextResponse.json({ frase });
}
