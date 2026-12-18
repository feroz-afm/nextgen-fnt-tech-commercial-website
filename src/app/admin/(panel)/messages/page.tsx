import { desc } from "drizzle-orm";
import { schema } from "@/db";
import { adminDb } from "@/lib/admin";
import { formatDate } from "@/lib/format";
import { deleteMessage, toggleRead } from "./actions";

const typeLabels: Record<string, string> = {
  general: "Question",
  quote: "Quote request",
  partnership: "Partnership",
  demo: "Demo request",
  course: "Course enrolment",
  lab: "Lab / workshop",
};

export default async function AdminMessagesPage() {
  const db = await adminDb();
  if (!db) return null;
  const [messages, subscribers] = await Promise.all([
    db.select().from(schema.messages).orderBy(desc(schema.messages.createdAt)).limit(200),
    db.select().from(schema.subscribers).orderBy(desc(schema.subscribers.createdAt)).limit(1000),
  ]);

  return (
    <div>
      <h1 className="text-3xl font-bold">Messages</h1>
      <details className="glass mt-6 p-5">
        <summary className="cursor-pointer text-sm font-semibold">Newsletter subscribers ({subscribers.length})</summary>
        {subscribers.length === 0 ? (
          <p className="mt-3 text-sm text-mute">No subscribers yet.</p>
        ) : (
          <>
            <p className="mt-3 text-xs text-mute">Select and copy the list into your email tool.</p>
            <textarea readOnly rows={4} className="mt-2 font-mono text-xs" value={subscribers.map((s) => s.email).join(", ")} />
          </>
        )}
      </details>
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
            {m.subject && <p className="mt-3 font-semibold">{m.subject}</p>}
            <p className="mt-2 whitespace-pre-line text-sm text-white/90">{m.message}</p>
            <div className="mt-4 flex gap-4 text-sm">
              <form action={toggleRead}>
                <input type="hidden" name="id" value={m.id} />
                <input type="hidden" name="read" value={String(!m.read)} />
                <button className="text-mute hover:text-white">{m.read ? "Mark unread" : "Mark read"}</button>
              </form>
              <a href={`mailto:${m.email}${m.subject ? `?subject=${encodeURIComponent(`Re: ${m.subject}`)}` : ""}`} className="text-mute hover:text-white">Reply by email</a>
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
