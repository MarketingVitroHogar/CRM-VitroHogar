import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireCoord } from "@/lib/apiGuards";
import { mexicoTodayAsUTCDate } from "@/lib/dateOnly";

/**
 * Cuántos leads van cargados hoy, justo después de capturar uno (solo Coordinación). Solo lee. Es el mismo número que
 * «Leads cargados · Hoy» de Inicio. Si el lead recién capturado tiene otra fecha de ingreso, no devuelve número.
 */
export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const g = await requireCoord();
  if (g.error) return g.error;

  const { id } = await params;
  const lead = await prisma.lead.findUnique({ where: { id }, select: { fecha: true } });
  if (!lead) return NextResponse.json({ error: "Lead no encontrado" }, { status: 404 });

  const hoy = mexicoTodayAsUTCDate();
  const manana = new Date(hoy.getTime() + 86_400_000);
  if (lead.fecha < hoy || lead.fecha >= manana) return NextResponse.json({ n: null });

  const n = await prisma.lead.count({ where: { fecha: { gte: hoy, lt: manana } } });
  return NextResponse.json({ n });
}
