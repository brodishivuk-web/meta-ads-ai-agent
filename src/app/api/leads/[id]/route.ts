import { NextResponse } from "next/server";
import { getStore } from "@/lib/store";
import type { LeadStatus } from "@/lib/types";

export async function PATCH(request: Request, ctx: RouteContext<"/api/leads/[id]">) {
  const { id } = await ctx.params;
  const body = (await request.json()) as { status: LeadStatus };
  const { leads } = getStore();
  const lead = leads.find((l) => l.id === id);
  if (!lead) return NextResponse.json({ error: "ליד לא נמצא" }, { status: 404 });
  lead.status = body.status;
  return NextResponse.json({ lead });
}
