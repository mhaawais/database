import { NextResponse } from "next/server";
import { getDataSource } from "@/lib/typeorm";
import { User } from "@/db/entities/models";

export async function GET() {
  try {
    const ds = await getDataSource();
    const repo = ds.getRepository(User);
    const users = await repo.find({ relations: ["posts"] });
    return NextResponse.json(users, { status: 200 });
  } catch (err: any) {
    console.error("GET /api/users error:", err);
    return NextResponse.json({ error: err?.message ?? "Internal error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const { name, email } = body as { name?: string; email?: string };
    if (!name || !email) {
      return NextResponse.json({ error: "name and email are required" }, { status: 400 });
    }
    const ds = await getDataSource();
    const repo = ds.getRepository(User);
    const created = await repo.save({ name, email });
    return NextResponse.json(created, { status: 201 });
  } catch (err: any) {
    console.error("POST /api/users error:", err);
    return NextResponse.json({ error: err?.message ?? "Internal error" }, { status: 500 });
  }
}
