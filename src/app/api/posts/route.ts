import { NextResponse } from "next/server";
import { getDataSource } from "@/lib/typeorm";
import { Post, User } from "@/db/entities/models";

export async function GET() {
  try {
    const ds = await getDataSource();
    const repo = ds.getRepository(Post);
    const posts = await repo.find({ relations: ["user"] });
    return NextResponse.json(posts, { status: 200 });
  } catch (err: any) {
    console.error("GET /api/posts error:", err);
    return NextResponse.json({ error: err?.message ?? "Internal error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const { title, content, userId } = body as { title?: string; content?: string; userId?: number };
    if (!title || !content || !userId) {
      return NextResponse.json({ error: "title, content, userId are required" }, { status: 400 });
    }
    const ds = await getDataSource();
    const posts = ds.getRepository(Post);
    const users = ds.getRepository(User);

    const user = await users.findOneBy({ id: Number(userId) });
    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

    const created = await posts.save({ title, content, userId: user.id });
    return NextResponse.json(created, { status: 201 });
  } catch (err: any) {
    console.error("POST /api/posts error:", err);
    return NextResponse.json({ error: err?.message ?? "Internal error" }, { status: 500 });
  }
}
