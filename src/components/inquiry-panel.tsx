"use client";

import { Check, Copy, Mail } from "lucide-react";
import { useMemo, useState } from "react";
import T from "@/i18n/T";
import { site } from "@/lib/site";

const topics = [
  { id: "project", label: "A new project", subject: "New project", body: "I would like to start a project with NextGen FNT Tech." },
  { id: "web", label: "A website or app", subject: "Website or app", body: "I need a website or an app." },
  { id: "ai", label: "AI or machine learning", subject: "AI solution", body: "I am interested in an AI or machine learning solution." },
  { id: "robotics", label: "Robotics or automation", subject: "Robotics", body: "I am interested in robotics or automation." },
  { id: "join", label: "Joining the team", subject: "Joining the team", body: "I would like to know about opportunities to join NextGen FNT Tech." },
  { id: "other", label: "Something else", subject: "Question", body: "I have a question." },
];

/** ASD-style inquiry: pick topics, add your name, and get a ready email draft to open or copy. */
export function InquiryPanel() {
  const [picked, setPicked] = useState<string[]>(["project"]);
  const [name, setName] = useState("");
  const [copied, setCopied] = useState(false);

  const draft = useMemo(() => {
    const chosen = topics.filter((t) => picked.includes(t.id));
    const subject = chosen.length === 1 ? `${chosen[0].subject} – NextGen FNT Tech` : "Enquiry – NextGen FNT Tech";
    const body = ["Dear NextGen FNT Tech team,", "", ...chosen.map((t) => t.body), "", "Kind regards,", name.trim() || "[Your name]"].join("\n");
    return { subject, body };
  }, [picked, name]);

  const mailto = `mailto:${site.contact.email}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(`To: ${site.contact.email}\nSubject: ${draft.subject}\n\n${draft.body}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the visitor can select the text instead */
    }
  }

  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.2fr]">
      <div className="panel p-5 sm:p-6" data-tilt="0">
        <h3 className="text-lg font-semibold">
          <T>I would like to talk about</T>
        </h3>
        <div role="group" aria-label="Topics" className="mt-4 flex flex-wrap gap-2">
          {topics.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={picked.includes(t.id)}
              onClick={() => toggle(t.id)}
              className={`focus-ring rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
                picked.includes(t.id) ? "border-accent bg-accent text-on-accent" : "border-line text-muted hover:border-accent hover:text-fg"
              }`}
            >
              <T>{t.label}</T>
            </button>
          ))}
        </div>
        <label htmlFor="inq-name" className="eyebrow mt-6 block">
          <T>Your name (optional)</T>
        </label>
        <input
          id="inq-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="name"
          placeholder="Your name"
          className="field mt-2"
        />
        <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
          <dt className="eyebrow pt-0.5">
            <T>To</T>
          </dt>
          <dd className="break-all">{site.contact.email}</dd>
        </dl>
      </div>

      <div className="panel flex flex-col p-5 sm:p-6" data-tilt="0">
        <p className="eyebrow">
          <T>Draft email</T>
        </p>
        <p className="mt-2 text-sm font-semibold">{draft.subject}</p>
        <pre
          aria-live="polite"
          className="mt-3 flex-1 overflow-x-auto rounded-xl border border-line bg-bg p-4 font-sans text-sm leading-relaxed whitespace-pre-wrap"
        >
          {draft.body}
        </pre>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <a href={mailto} className="btn btn-primary focus-ring">
            <Mail size={15} aria-hidden /> <T>Open in email app</T>
          </a>
          <button type="button" onClick={copy} className="btn focus-ring !px-4 !py-2.5">
            {copied ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}
            {copied ? <T>Draft copied</T> : <T>Copy draft</T>}
          </button>
        </div>
        <p className="mt-3 text-xs text-muted">
          <T>If your device does not open an email app, copy the draft instead.</T>
        </p>
      </div>
    </div>
  );
}
