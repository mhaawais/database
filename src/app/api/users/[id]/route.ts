// src/app/api/users/[id]/route.ts
import { NextResponse } from "next/server";
// import { getDataSource } from "@/lib/typeorm";
// import { User } from "@/db/entities/user.entity";
import { getDataSource } from "../../../../lib/typeorm";
import { User, Post } from "@/db/entities/models";

type Ctx = { params: { id: string } };

export async function GET(_req: Request, { params }: Ctx) {
  const ds = await getDataSource();
  const repo = ds.getRepository(User);
  const user = await repo.findOne({ where: { id: Number(params.id) }, relations: ["posts"] });
  if (!user) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(user);
}

export async function PATCH(req: Request, { params }: Ctx) {
  const ds = await getDataSource();
  const repo = ds.getRepository(User);
  const body = await req.json();
  const existing = await repo.findOne({ where: { id: Number(params.id) } });
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const updated = await repo.save({ ...existing, ...body });
  return NextResponse.json(updated);
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const ds = await getDataSource();
  const repo = ds.getRepository(User);
  await repo.delete(Number(params.id));
  return NextResponse.json({ success: true });
}
