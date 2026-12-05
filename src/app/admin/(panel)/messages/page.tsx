import { desc } from "drizzle-orm";
import { schema } from "@/db";
import { adminDb } from "@/lib/admin";
import { formatDate } from "@/lib/format";
import { deleteMessage, toggleRead } from "./actions";

const typeLabels: Record<string, string> = { general: "Question", quote: "Quote request", partnership: "Partnership" };

export default async function AdminMessagesPage() {
  const db = await adminDb();
  if (!db) return null;
  const messages = await db.select().from(schema.messages).orderBy(desc(schema.messages.createdAt)).limit(200);

  return (
    <div>
      <h1 className="text-3xl font-bold">Messages</h1>
      <div className="mt-6 grid gap-4">
        {messages.length === 0 && <p className="text-mute">No messages yet.</p>}
        {messages.map((m) => (
          <article key={m.id} className={`rounded-2xl border p-5 ${m.read ? "border-white/10" : "border-pink/50 bg-pink/5"}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <strong>{m.name}</strong>{" "}
                <span className="text-sm text-mute">· {m.email}{m.phone ? ` · ${m.phone}` : ""}</span>
              </div>
              <span className="text-xs text-mute">{typeLabels[m.type] ?? m.type} · {formatDate(m.createdAt)}</span>
            </div>
            <p className="mt-3 whitespace-pre-line text-sm text-white/90">{m.message}</p>
            <div className="mt-4 flex gap-4 text-sm">
              <form action={toggleRead}>
                <input type="hidden" name="id" value={m.id} />
                <input type="hidden" name="read" value={String(!m.read)} />
                <button className="text-mute hover:text-white">{m.read ? "Mark unread" : "Mark read"}</button>
              </form>
              <a href={`mailto:${m.email}`} className="text-mute hover:text-white">Reply by email</a>
              <form action={deleteMessage}>
                <input type="hidden" name="id" value={m.id} />
                <button className="text-mute hover:text-pink">Delete</button>
              </form>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
