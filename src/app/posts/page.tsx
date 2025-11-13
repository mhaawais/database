"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Toast from "@/components/Toast";
import Spinner from "@/components/Spinner";

type Post = { id: number; title: string; content: string; userId: number; user?: { name: string } };

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ title: "", content: "", userId: "" });
  const [toast, setToast] = useState<{show:boolean; msg:string; type:"success"|"error"}>({show:false,msg:"",type:"success"});

  async function load() {
    setLoading(true);
    const res = await fetch("/api/posts", { cache: "no-store" });
    const j = await res.json();
    setPosts(j);
    setLoading(false);
  }
  useEffect(() => { load(); }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    const payload = { ...form, userId: Number(form.userId) };
    const res = await fetch("/api/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const j = await res.json();
    setSubmitting(false);
    if (!res.ok) {
      setToast({show:true, msg:j.error ?? "Failed to create post", type:"error"});
      return;
    }
    setForm({ title: "", content: "", userId: "" });
    setPosts((p)=>[j, ...p]);
    setToast({show:true, msg:"Post created", type:"success"});
  }

  return (
    <main>
      <Header title="Posts" subtitle="Create posts and see the latest entries" />

      <div className="grid md:grid-cols-2 gap-6">
        {/* create */}
        <div className="card p-6">
          <h2 className="font-medium">Create Post</h2>
          <form onSubmit={onSubmit} className="mt-4 grid gap-3">
            <input className="input" placeholder="Title"
              value={form.title}
              onChange={(e)=>setForm(s=>({...s, title:e.target.value}))}
            />
            <textarea className="input min-h-28" placeholder="Content"
              value={form.content}
              onChange={(e)=>setForm(s=>({...s, content:e.target.value}))}
            />
            <input className="input" placeholder="User ID (author)"
              value={form.userId}
              onChange={(e)=>setForm(s=>({...s, userId:e.target.value}))}
            />
            <button className="btn btn-primary" disabled={submitting || !form.title || !form.content || !form.userId}>
              {submitting ? <><Spinner /><span className="ml-2">Saving…</span></> : "Create Post"}
            </button>
          </form>
        </div>

        {/* list */}
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-medium">All Posts</h2>
            <button className="btn btn-ghost" onClick={load} disabled={loading}>
              {loading ? <><Spinner /><span className="ml-2">Refreshing…</span></> : "Refresh"}
            </button>
          </div>

          <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {loading ? (
              <div className="col-span-full flex justify-center py-8"><Spinner /></div>
            ) : posts.length === 0 ? (
              <div className="col-span-full text-sm text-neutral-500">No posts yet.</div>
            ) : posts.map(p => (
              <div key={p.id} className="rounded-xl border border-neutral-200 p-4 bg-white">
                <div className="font-medium">{p.title}</div>
                <p className="text-sm text-neutral-600 mt-1 line-clamp-3">{p.content}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="badge">{p.user?.name ? `@${p.user.name}` : `User #${p.userId}`}</span>
                  <span className="text-xs text-neutral-400">ID: {p.id}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Toast show={toast.show} message={toast.msg} type={toast.type} onClose={()=>setToast(s=>({...s,show:false}))}/>
    </main>
  );
}
