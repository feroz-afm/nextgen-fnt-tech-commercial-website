import { desc } from "drizzle-orm";
import { schema } from "@/db";
import { adminDb } from "@/lib/admin";
import { formatDate } from "@/lib/format";
import { createPost, deletePost, togglePublished } from "./actions";

export default async function AdminBlogPage() {
  const db = await adminDb();
  if (!db) return null;
  const posts = await db.select().from(schema.posts).orderBy(desc(schema.posts.createdAt));

  return (
    <div>
      <h1 className="text-3xl font-bold">Blog</h1>
      <form action={createPost} className="mt-6 grid gap-4 glass p-5">
        <h2 className="font-semibold">New post</h2>
        <label>Title *<input name="title" required /></label>
        <label>
          Category
          <select name="category" defaultValue="Announcement">
            {["Announcement", "Research Update", "New Project", "Technology Insight", "Upcoming Initiative"].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label>Excerpt<input name="excerpt" /></label>
        <label>Body (blank lines separate paragraphs)<textarea name="body" rows={8} /></label>
        <label className="flex items-center gap-2">
          <input type="checkbox" name="published" defaultChecked className="w-auto" /> Publish now
        </label>
        <button className="btn btn-primary justify-self-start">Save post</button>
      </form>

      <ul className="mt-6 grid gap-3">
        {posts.map((p) => (
          <li key={p.id} className="glass flex flex-wrap items-center justify-between gap-3 p-4">
            <div>
              <strong>{p.title}</strong>{" "}
              <span className="text-sm text-mute">· {p.category} · {formatDate(p.createdAt)} · {p.published ? "Published" : "Draft"}{p.isSample ? " · Sample" : ""}</span>
            </div>
            <div className="flex gap-4 text-sm">
              <form action={togglePublished}>
                <input type="hidden" name="id" value={p.id} />
                <input type="hidden" name="published" value={String(!p.published)} />
                <button className="text-mute hover:text-white">{p.published ? "Unpublish" : "Publish"}</button>
              </form>
              <form action={deletePost}>
                <input type="hidden" name="id" value={p.id} />
                <button className="text-mute hover:text-pink">Delete</button>
              </form>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
