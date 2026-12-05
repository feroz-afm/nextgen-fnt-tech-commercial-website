import { desc } from "drizzle-orm";
import { schema } from "@/db";
import { adminDb } from "@/lib/admin";
import { createProject, deleteProject } from "./actions";

export default async function AdminProjectsPage() {
  const db = await adminDb();
  if (!db) return null;
  const projects = await db.select().from(schema.projects).orderBy(desc(schema.projects.createdAt));

  return (
    <div>
      <h1 className="text-3xl font-bold">Projects</h1>
      <form action={createProject} className="mt-6 grid gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
        <h2 className="font-semibold">Add a project</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <label>Title *<input name="title" required /></label>
          <label>Category<input name="category" placeholder="Robotics" /></label>
        </div>
        <label>Video URL (YouTube links are embedded)<input name="videoUrl" type="url" placeholder="https://youtube.com/watch?v=…" /></label>
        <label>Image URL<input name="image" type="url" /></label>
        <label>Description<textarea name="description" rows={3} /></label>
        <button className="btn btn-primary justify-self-start">Add project</button>
      </form>

      <ul className="mt-6 grid gap-3">
        {projects.map((p) => (
          <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 p-4">
            <div>
              <strong>{p.title}</strong> <span className="text-sm text-mute">· {p.category}</span>
              {p.videoUrl && <p className="text-xs text-mute">{p.videoUrl}</p>}
            </div>
            <form action={deleteProject}>
              <input type="hidden" name="id" value={p.id} />
              <button className="text-sm text-mute hover:text-pink">Delete</button>
            </form>
          </li>
        ))}
      </ul>
    </div>
  );
}
