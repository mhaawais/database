"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Toast from "@/components/Toast";
import Spinner from "@/components/Spinner";

type User = { id: number; name: string; email: string; posts: { id: number }[] };

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: "", email: "" });
  const [toast, setToast] = useState<{show:boolean; msg:string; type:"success"|"error"}>({show:false,msg:"",type:"success"});

  async function load() {
  setLoading(true);
  try {
    const res = await fetch("/api/users", { cache: "no-store" });
    if (!res.ok) {
      // read text safely for debugging
      const txt = await res.text();
      console.error("GET /api/users failed:", res.status, txt);
      setUsers([]); // don’t crash UI
      return;
    }
    // handle possible empty body
    const text = await res.text();
    const data = text ? JSON.parse(text) : [];
    setUsers(data);
  } catch (e) {
    console.error("load users error", e);
    setUsers([]);
  } finally {
    setLoading(false);
  }
}

  // load users on mount
  useEffect(() => {
    load();
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const txt = await res.text();
        console.error("POST /api/users failed:", res.status, txt);
        setToast({ show: true, msg: "Failed to create user", type: "error" });
        return;
      }
      // handle possible empty body
      const text = await res.text();
      const created = text ? JSON.parse(text) : null;
      setToast({ show: true, msg: "User created", type: "success" });
      setForm({ name: "", email: "" });
      // refresh list
      await load();
    } catch (err) {
      console.error("create user error", err);
      setToast({ show: true, msg: "Error creating user", type: "error" });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main>
      <Header title="Users" subtitle="Create users and view their posts" />

      <div className="grid md:grid-cols-2 gap-6">
        {/* create form */}
        <div className="card p-6">
          <h2 className="font-medium">Create User</h2>
          <form onSubmit={onSubmit} className="mt-4 grid gap-3">
            <input className="input" placeholder="Name"
              value={form.name}
              onChange={(e)=>setForm(s=>({...s, name:e.target.value}))}
            />
            <input className="input" placeholder="Email"
              value={form.email}
              onChange={(e)=>setForm(s=>({...s, email:e.target.value}))}
            />
            <button className="btn btn-primary" disabled={submitting || !form.name || !form.email}>
              {submitting ? <><Spinner /> <span className="ml-2">Saving…</span></> : "Create User"}
            </button>
          </form>
        </div>

        {/* list */}
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-medium">All Users</h2>
            <button className="btn btn-ghost" onClick={load} disabled={loading}>
              {loading ? <><Spinner /><span className="ml-2">Refreshing…</span></> : "Refresh"}
            </button>
          </div>

          <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {loading ? (
              <div className="col-span-full flex justify-center py-8"><Spinner /></div>
            ) : users.length === 0 ? (
              <div className="col-span-full text-sm text-neutral-500">No users yet.</div>
            ) : users.map(u => (
              <div key={u.id} className="rounded-xl border border-neutral-200 p-4 bg-white">
                <div className="font-medium">{u.name}</div>
                <div className="text-sm text-neutral-500">{u.email}</div>
                <div className="mt-3">
                  <span className="badge">Posts: {u.posts.length}</span>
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
