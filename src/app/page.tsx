export default function Home() {
  return (
    <main className="grid gap-6">
      <div className="card p-6">
        <h1 className="text-xl font-semibold">Dashboard</h1>
        <p className="text-sm text-neutral-500 mt-1">
          Manage users & posts for the TypeORM demo.
        </p>
        <div className="mt-6 flex gap-3">
          <a className="btn btn-primary" href="/users">Users</a>
          <a className="btn btn-ghost" href="/posts">Posts</a>
        </div>
      </div>
    </main>
  );
}
